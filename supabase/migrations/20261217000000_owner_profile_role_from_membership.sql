--  THE PERSON WHO CREATES A WORKSPACE IS ITS OWNER, AND THE PROFILE
--  SHOULD SAY SO.
--
--  ALREADY APPLIED TO PRODUCTION, under a different version. The live
--  ledger records it as 20261213203421_owner_profile_role_from_membership
--  — Supabase stamps its own timestamp on apply — while this file is
--  numbered 20261217000000. The NAME matches, which is what the ledger is
--  compared on, and the content is the same. Do not re-apply it expecting
--  a no-op on the UPDATE at the foot of this file: it is written to be
--  safe to run twice (nothing is 'content_creator' and an owner any
--  more), but it is a data statement and worth reading before you do.
--
--  WHAT WAS WRONG. provision_profile wrote `profiles.role` as
--  'content_creator' for every new account. That was a deliberate choice
--  and a good one as far as it went: the role is server-assigned with no
--  parameter, so a client cannot ask for a privilege at signup. But the
--  value it pinned is the least privileged one, and it was pinned for
--  EVERYBODY — including the person who had, moments earlier, created the
--  company and been made its owner by create_company().
--
--  The consequence was not cosmetic. Of the 51 row-level security policies
--  on this database that test `profiles.role`, the value 'content_creator'
--  satisfies exactly NONE. A workspace owner was refused by every one of
--  them, and the interface, which resolved its permission grid from the
--  same column, showed them an empty menu under the label "Content
--  Creator". Eight accounts are in that state.
--
--  WHAT THIS CHANGES. The role is still server-assigned and still has no
--  parameter — a caller still cannot ask for anything. It is now DERIVED
--  from a fact the function has already established for itself: the
--  company_members row for the company being named. That row is written by
--  create_company() and by the invite flow, both SECURITY DEFINER, so it
--  is not something a client can forge either.
--
--  WHAT THIS DOES NOT FIX, said plainly. 'admin' is the single allowed
--  value that satisfies the most of those 51 policies, and it satisfies 26
--  of them. There is no value that satisfies all 51, because they do not
--  share a vocabulary — some test 'admin', some 'Admin', some 'executive',
--  some 'Executive', some 'Legal / Compliance'. An owner will reach more
--  than they do today and still not reach everything. Making "the owner
--  can reach all of it" true at the data layer means changing those
--  policies to test membership rather than a string, which is a larger
--  change and belongs in its own migration with its own review.
--
--  THE PERMISSION GRID IN THE INTERFACE is a separate matter and is fixed
--  in the same change as this, in src/lib/permissions.ts: it now resolves
--  from company_members.role and treats `profiles.role` as the fallback it
--  always was. Hiding or showing a menu item was never a security control;
--  row-level security is, and that is what this migration moves.

-- ── the mapping, as its own function so it can be read and tested ──────
--
--  company_role is the enum (owner, admin, legal, marketing, viewer).
--  profiles.role is the legacy single-tenant column, whose CHECK admits a
--  fixed list that does NOT include 'owner' — hence a mapping rather than
--  a copy. A viewer maps to the least privileged value deliberately: it
--  satisfies none of the 51, which is the correct reach for a viewer.
CREATE OR REPLACE FUNCTION public.app_profile_role_for_company_role(p_role text)
RETURNS text
LANGUAGE sql IMMUTABLE
AS $$
  SELECT CASE lower(btrim(coalesce(p_role, '')))
           WHEN 'owner'     THEN 'admin'
           WHEN 'admin'     THEN 'admin'
           WHEN 'legal'     THEN 'legal'
           WHEN 'marketing' THEN 'marketing'
           WHEN 'viewer'    THEN 'content_creator'
           ELSE 'content_creator'
         END;
$$;

COMMENT ON FUNCTION public.app_profile_role_for_company_role(text) IS
  'Maps a company_members.role to the legacy profiles.role value. owner and admin become ''admin'' — the allowed value that the most role-gated policies accept. Unknown and viewer become ''content_creator'', the least privileged value.';

REVOKE ALL ON FUNCTION public.app_profile_role_for_company_role(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.app_profile_role_for_company_role(text) TO authenticated, service_role;

-- ── provision_profile, with the role derived ──────────────────────────
CREATE OR REPLACE FUNCTION public.provision_profile(
  p_email               text    DEFAULT NULL,
  p_full_name           text    DEFAULT NULL,
  p_organization        text    DEFAULT NULL,
  p_company_id          uuid    DEFAULT NULL,
  p_onboarding_completed boolean DEFAULT false,
  p_industry_type       text    DEFAULT NULL,
  p_default_jurisdiction text   DEFAULT NULL,
  p_primary_markets     text[]  DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid           uuid := auth.uid();
  v_email         text;
  v_id            uuid;
  v_row           public.profiles%ROWTYPE;
  v_company_role  text;
  v_profile_role  text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'PROFILE_NOT_AUTHENTICATED: provision_profile requires a signed-in caller'
      USING ERRCODE = 'P0001';
  END IF;

  SELECT u.email INTO v_email FROM auth.users u WHERE u.id = v_uid;
  v_email := coalesce(nullif(btrim(v_email), ''), nullif(btrim(p_email), ''));
  IF v_email IS NULL THEN
    RAISE EXCEPTION 'PROFILE_EMAIL_REQUIRED: an email address is required'
      USING ERRCODE = 'P0001';
  END IF;

  --  THE ALLOWLIST GUARD, RESTATED HERE ON PURPOSE.
  --
  --  20261017000000_signin_allowlist adds this by rewriting the function's
  --  body rather than restating it, precisely so there is only one copy.
  --  A CREATE OR REPLACE here therefore DROPS it — which is not a
  --  hypothetical: the first version of this migration did exactly that,
  --  and signin_allowlist_test and invite_is_approval_test caught it with
  --  four failures reading "IT SUCCEEDED" and "BYPASSED: the
  --  client-supplied address was trusted". That migration's own deploy
  --  assertion warns about this and cannot fire, because it runs earlier
  --  than this file.
  --
  --  It checks v_email, the address Supabase Auth holds, and never
  --  p_email, which is client input — a guard on the argument is no gate
  --  at all, since anyone could pass an allowed address while signed in
  --  as somebody else. It sits after the identity checks so an anonymous
  --  caller is told they are unauthenticated rather than being told about
  --  the allowlist. Both of those are asserted by the suites.
  IF NOT public.app_signin_is_allowed(v_email) THEN
    RAISE EXCEPTION 'SIGNIN_NOT_ALLOWED: this address is not permitted to use Criateur yet'
      USING ERRCODE = 'P0001';
  END IF;

  --  Tenancy, unchanged: a caller may name a company only if they are
  --  already an active member of it.
  IF p_company_id IS NOT NULL
     AND NOT EXISTS (
       SELECT 1 FROM public.company_members m
        WHERE m.company_id = p_company_id
          AND m.user_id    = v_uid
          AND m.status     = 'active') THEN
    RAISE EXCEPTION 'PROFILE_COMPANY_FORBIDDEN: caller is not an active member of the named company'
      USING ERRCODE = 'P0001';
  END IF;

  --  THE ROLE, DERIVED. Read from the membership just verified above, not
  --  from a parameter — there is still no way to ask for one. With no
  --  company named there is no membership to read, and the least
  --  privileged value stands, exactly as before.
  SELECT m.role::text INTO v_company_role
    FROM public.company_members m
   WHERE m.company_id = p_company_id
     AND m.user_id    = v_uid
     AND m.status     = 'active'
   LIMIT 1;

  v_profile_role := public.app_profile_role_for_company_role(v_company_role);

  INSERT INTO public.profiles (
    id, email, full_name, organization, company_id,
    onboarding_completed, industry_type, default_jurisdiction, primary_markets,
    role, custom_role_id
  ) VALUES (
    v_uid,
    v_email,
    nullif(btrim(coalesce(p_full_name, '')), ''),
    nullif(btrim(coalesce(p_organization, '')), ''),
    p_company_id,
    coalesce(p_onboarding_completed, false),
    nullif(btrim(coalesce(p_industry_type, '')), ''),
    nullif(btrim(coalesce(p_default_jurisdiction, '')), ''),
    coalesce(p_primary_markets, '{}'::text[]),
    v_profile_role,
    NULL
  )
  ON CONFLICT (id) DO NOTHING
  RETURNING id INTO v_id;

  SELECT * INTO v_row FROM public.profiles WHERE id = v_uid;

  RETURN jsonb_build_object(
    'id',         v_row.id,
    'company_id', v_row.company_id,
    'role',       v_row.role,
    'created',    v_id IS NOT NULL
  );
END
$$;

COMMENT ON FUNCTION public.provision_profile(text,text,text,uuid,boolean,text,text,text[]) IS
  'Creates the caller''s own profile. id comes from auth.uid(). role is server-assigned with no parameter and is DERIVED from the caller''s active company_members row for p_company_id, so an owner is provisioned as ''admin'' rather than ''content_creator''; with no company it stays the least privileged value. company_id is accepted only if the caller already holds an active membership. Idempotent: a second call leaves the existing row untouched.';

-- ── deploy-time assertions ────────────────────────────────────────────
--
--  The same two checks 20261017000000 makes, repeated here so that THIS
--  file cannot be the one that quietly drops the guard. Its copy runs
--  earlier in filename order and so can never catch a later redefinition;
--  a migration that replaces provision_profile has to carry its own.
DO $$
DECLARE v_src text;
BEGIN
  SELECT pg_get_functiondef(p.oid) INTO v_src
    FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
   WHERE n.nspname = 'public' AND p.proname = 'provision_profile'
   LIMIT 1;

  IF v_src NOT LIKE '%app_signin_is_allowed%' THEN
    RAISE EXCEPTION
      'DEPLOY GUARD: provision_profile lost its allowlist check in this migration.';
  END IF;

  --  It must read the resolved address, not the argument.
  IF v_src LIKE '%app_signin_is_allowed(p_email)%' THEN
    RAISE EXCEPTION
      'DEPLOY GUARD: the allowlist check reads p_email, which is client input, instead of the resolved v_email.';
  END IF;

  --  And the role must come from the membership, not be pinned.
  IF v_src NOT LIKE '%app_profile_role_for_company_role%' THEN
    RAISE EXCEPTION
      'DEPLOY GUARD: provision_profile is not deriving the role from the membership.';
  END IF;
END $$;

-- ── the accounts already in the wrong state ───────────────────────────
--
--  ON CONFLICT DO NOTHING above means the fix above reaches new signups
--  only; it will never rewrite a profile that exists. These eight were
--  provisioned before it and are owners of their workspaces with a role
--  that satisfies none of the 51 policies.
--
--  Deliberately narrow. It touches a row ONLY where the person holds an
--  active OWNER membership and the profile still carries the pinned
--  default. An owner who was given some other role on purpose, and every
--  non-owner, is left alone.
--
--  ANY OWNED WORKSPACE, not the one profiles.company_id happens to name.
--  An earlier version of this correlated the membership to the profile's
--  own company_id, which read as the careful choice and was not: two of
--  the eight accounts own a workspace OTHER than the one their profile
--  points at, and would have been left refused by all 51 policies for no
--  reason anyone could have explained. profiles.role is a single
--  profile-level column and is not scoped to a workspace, so the question
--  it answers is "is this person an owner", not "an owner of this one".
--  Where they may exercise it is still decided per workspace, by policies
--  that test membership as well as role.
UPDATE public.profiles p
   SET role = 'admin'
 WHERE p.role = 'content_creator'
   AND EXISTS (
     SELECT 1 FROM public.company_members m
      WHERE m.user_id    = p.id
        AND m.status     = 'active'
        AND m.role::text = 'owner');
