--  AN AUDIT TRAIL THAT CAN BE READ ACROSS TENANTS IS NOT AN AUDIT TRAIL.
--
--  WHAT WAS WRONG. The live database carried a SELECT policy on
--  audit_logs called "Legal and Executive can view audit logs" whose
--  whole condition was:
--
--      EXISTS (SELECT 1 FROM profiles p
--               WHERE p.id = auth.uid()
--                 AND p.role = ANY (ARRAY['Legal / Compliance','Executive']))
--
--  No company. No membership. Row-level security policies are OR-ed, so
--  the two correctly scoped SELECT policies beside it did not constrain
--  it: holding that role was sufficient to read EVERY row in the table.
--  At the time this was written that was 207 entries spanning 10
--  companies, readable by the 14 accounts holding 'Executive'.
--
--  In a GRC product the audit trail is the evidence. One customer's
--  evidence being legible to another customer's executive is the single
--  worst read this schema can offer.
--
--  WHY DROPPING IT LOSES NOBODY ANYTHING. Two SELECT policies remain:
--
--    "Company members can view company audit logs"
--        app_is_company_member(company_id)
--        OR company_id IN (SELECT company_id FROM profiles WHERE id = auth.uid())
--
--    "Admins and compliance officers can view company audit logs"
--        the same scope, AND a role test
--
--  The first grants every member of a company its audit trail with NO
--  role requirement, and its second branch also covers someone whose
--  profile names a company they hold no membership row for. Anybody who
--  could legitimately read a row through the dropped policy can still
--  read it through that one. What goes is the cross-tenant reach and
--  nothing else.
--
--  A SCOPED REPLACEMENT WAS CONSIDERED AND NOT WRITTEN. Adding the
--  missing tenant test to this policy would have made it exactly
--  redundant with the first one above, while still reading as though it
--  granted something of its own. A policy that looks like a grant and is
--  not is how the next person gets this wrong.
--
--  IT IS NOT IN THIS REPOSITORY. No migration creates it; it exists only
--  on the live database, which is why this file drops it conditionally
--  and why the assertion below is the part that carries the intent. On a
--  database built from these migrations the DROP matches nothing and the
--  assertion still holds.
--
--  WHAT THIS DOES COST, stated rather than discovered later. 57 of the
--  207 audit rows have company_id NULL, and both remaining policies test
--  the company, so after this those rows are served to nobody through
--  the API. They are February 2026 entries from the content-marketing
--  era — upload, sent_for_legal, legal_approve, publish — and every one
--  of them has user_id NULL as well, so they are attributable to neither
--  a company nor a person.
--
--  That is the right outcome and not a regression: a row whose tenant is
--  unknown cannot be shown to a tenant without guessing whose it is, and
--  until now the only people who could see them were the 14 holders of
--  'Executive', across every company. NOTHING IS DELETED — the rows stay
--  in the table, the chain over them is untouched, and service-role
--  tooling still reads them. If they are ever wanted in the product
--  again the fix is to attribute them, not to widen the policy.

DROP POLICY IF EXISTS "Legal and Executive can view audit logs" ON public.audit_logs;

-- ── the invariant, asserted rather than described ─────────────────────
--
--  Every SELECT policy on audit_logs must mention the company, one way or
--  another: the column itself, or one of the membership helpers. This is
--  a deliberately crude text test — it cannot prove a policy is correctly
--  scoped, only that it says something about tenancy at all. That is
--  enough to catch the failure that actually happened, which was a policy
--  with no tenant condition whatsoever, added outside this repository.
DO $$
DECLARE
  v_bad text;
BEGIN
  SELECT string_agg(policyname, ', ')
    INTO v_bad
    FROM pg_policies
   WHERE schemaname = 'public'
     AND tablename  = 'audit_logs'
     AND cmd        = 'SELECT'
     AND permissive = 'PERMISSIVE'
     AND coalesce(qual, '') NOT LIKE '%company_id%'
     AND coalesce(qual, '') NOT LIKE '%is_company_member%'
     AND coalesce(qual, '') NOT LIKE '%app_has_company_role%';

  IF v_bad IS NOT NULL THEN
    RAISE EXCEPTION
      'TENANT SCOPE: audit_logs has SELECT policies with no tenant condition (%). A permissive policy without one is OR-ed with the others and reads every company''s audit trail.',
      v_bad;
  END IF;
END $$;
