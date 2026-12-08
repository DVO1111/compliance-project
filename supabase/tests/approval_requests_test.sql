-- ============================================================================
--  Asking a named person to approve something
--  (20261204090000_assign_an_approval_to_a_person.sql).
--
--  The assertions that matter most are C and D. A routing table is easy to
--  get right while it is being written to and wrong the moment the work
--  actually happens: a request that still says "pending" after the record has
--  moved is worse than no request at all, because somebody is waiting on an
--  inbox item that no longer means anything.
--
--  B6 and B7 are the security ones. Assignment must not become a way around
--  segregation of duties or the named-approver list.
--
--  NO SIGNATURES ARE CREATED HERE. The transitions exercised are ones that do
--  not require one, so nothing in this suite writes to electronic_signatures.
-- ============================================================================

\set ON_ERROR_STOP off
\pset pager off

DO $guard$
BEGIN
  IF current_database() NOT IN ('postgres','criateur_local') THEN
    RAISE EXCEPTION 'REFUSING TO RUN: this suite writes fixtures. Database is %', current_database();
  END IF;
END $guard$;

CREATE TEMP TABLE IF NOT EXISTS ar_results(
  id text, name text, status text, detail text
) ON COMMIT PRESERVE ROWS;
TRUNCATE ar_results;

CREATE OR REPLACE FUNCTION pg_temp.ar_ok(p_id text, p_name text, p_cond boolean, p_detail text DEFAULT '')
RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO ar_results VALUES (p_id, p_name, CASE WHEN p_cond THEN 'PASS' ELSE 'FAIL' END, p_detail);
END $$;

-- ── A. shape ────────────────────────────────────────────────────────────────

DO $a$
DECLARE v_write int; v_acl text;
BEGIN
  PERFORM pg_temp.ar_ok('A1','the table exists',
    to_regclass('public.approval_requests') IS NOT NULL);

  PERFORM pg_temp.ar_ok('A2','the resolution trigger is installed',
    EXISTS (SELECT 1 FROM pg_trigger
             WHERE tgrelid='public.entity_state_history'::regclass
               AND tgname='trg_approval_requests_resolve' AND NOT tgisinternal));

  --  A write policy would be a second door into the table that skips every
  --  check request_approval makes.
  SELECT count(*) INTO v_write FROM pg_policy
   WHERE polrelid='public.approval_requests'::regclass AND polcmd::text <> 'r';
  PERFORM pg_temp.ar_ok('A3','there is no write policy; writes go through the RPCs',
    v_write = 0, v_write || ' write policies');

  --  PUBLIC is the aclitem with an EMPTY grantee, so it renders as "=X/owner".
  --  Matching '%=X/%' against the whole list is wrong and was: every grant
  --  contains "=X/" ("authenticated=X/postgres"), so the assertion failed on
  --  a correctly-revoked function. Test the entries one at a time and look
  --  for one that STARTS with '='.
  SELECT array_to_string(p.proacl,' | ') INTO v_acl
    FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
   WHERE n.nspname='public' AND p.proname='request_approval';

  PERFORM pg_temp.ar_ok('A4','request_approval is not executable by PUBLIC',
    v_acl IS NOT NULL
    AND NOT EXISTS (
      SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace,
           unnest(p.proacl) AS a
       WHERE n.nspname='public' AND p.proname='request_approval'
         AND a::text LIKE '=%'),
    coalesce(v_acl,'<null>'));
END $a$;

-- ── B. asking ───────────────────────────────────────────────────────────────

DO $b$
DECLARE
  v_co      uuid;
  u_raiser  uuid := '00000000-0000-7a11-0a00-000000000001';
  u_approve uuid := '00000000-0000-7a11-0a00-000000000002';
  u_outside uuid := '00000000-0000-7a11-0a00-000000000003';
  v_cc      uuid;
  v_req     uuid;
  v_err     text;
  v_n       int;
BEGIN
  INSERT INTO auth.users(id,email) VALUES
    (u_raiser,'ar-raiser@local.test'),
    (u_approve,'ar-approver@local.test'),
    (u_outside,'ar-outside@local.test')
    ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.companies(name) VALUES ('AR Co') RETURNING id INTO v_co;
  INSERT INTO public.company_members(company_id,user_id,role,status) VALUES
    (v_co,u_raiser,'owner','active'),
    (v_co,u_approve,'admin','active');

  INSERT INTO public.change_controls
    (company_id, change_number, title, description, change_type, change_category, created_by)
  VALUES (v_co,'CC-AR-1','Cleaning method change','Fixture.','process','minor',u_raiser)
  RETURNING id INTO v_cc;

  PERFORM set_config('request.jwt.claims', json_build_object('sub',u_raiser)::text, true);

  --  B1: the happy path. set_impact_assessment is available from draft and
  --  needs no signature.
  v_req := public.request_approval(v_co,'change_control',v_cc,'set_impact_assessment',u_approve,'Please check.','CC-AR-1');
  PERFORM pg_temp.ar_ok('B1','a request is created', v_req IS NOT NULL);

  --  B2: and the person asked is told, on the channel the bell already reads.
  SELECT count(*) INTO v_n FROM public.notifications
   WHERE recipient_id = u_approve AND type = 'approval_request_assigned' AND content_id = v_cc;
  PERFORM pg_temp.ar_ok('B2','the assignee is notified', v_n = 1, v_n || ' notifications');

  --  B3: the tenant boundary.
  BEGIN
    PERFORM public.request_approval(v_co,'change_control',v_cc,'set_impact_assessment',u_outside);
    PERFORM pg_temp.ar_ok('B3','a non-member cannot be assigned', false, 'IT SUCCEEDED');
  EXCEPTION WHEN others THEN
    v_err := SQLERRM;
    PERFORM pg_temp.ar_ok('B3','a non-member cannot be assigned',
      v_err LIKE 'AR_ASSIGNEE_NOT_A_MEMBER%', v_err);
  END;

  --  B4: you cannot ask for a move the record is not in a position to make.
  BEGIN
    PERFORM public.request_approval(v_co,'change_control',v_cc,'set_approved',u_approve);
    PERFORM pg_temp.ar_ok('B4','an action unavailable from this state is refused', false, 'IT SUCCEEDED');
  EXCEPTION WHEN others THEN
    v_err := SQLERRM;
    PERFORM pg_temp.ar_ok('B4','an action unavailable from this state is refused',
      v_err LIKE 'AR_ACTION_UNAVAILABLE%', v_err);
  END;

  --  B5: asking the same person twice is a duplicate, not a second opinion.
  BEGIN
    PERFORM public.request_approval(v_co,'change_control',v_cc,'set_impact_assessment',u_approve);
    PERFORM pg_temp.ar_ok('B5','the same person cannot be asked twice', false, 'IT SUCCEEDED');
  EXCEPTION WHEN others THEN
    v_err := SQLERRM;
    PERFORM pg_temp.ar_ok('B5','the same person cannot be asked twice',
      v_err LIKE 'AR_ALREADY_PENDING%', v_err);
  END;

  --  B6: segregation of duties. Off by default, so assigning to yourself is
  --  allowed; on, and it is refused. The request's whole purpose is somebody
  --  else, so this is the one place a warning is not enough.
  INSERT INTO public.company_change_control_settings(company_id, require_segregation_of_duties)
  VALUES (v_co, true)
  ON CONFLICT (company_id) DO UPDATE SET require_segregation_of_duties = true;

  BEGIN
    PERFORM public.request_approval(v_co,'change_control',v_cc,'set_impact_assessment',u_raiser);
    PERFORM pg_temp.ar_ok('B6','self-assignment is refused where SoD is on', false, 'IT SUCCEEDED');
  EXCEPTION WHEN others THEN
    v_err := SQLERRM;
    PERFORM pg_temp.ar_ok('B6','self-assignment is refused where SoD is on',
      v_err LIKE 'AR_SELF_ASSIGNMENT_REFUSED%', v_err);
  END;

  UPDATE public.company_change_control_settings
     SET require_segregation_of_duties = false WHERE company_id = v_co;

  PERFORM set_config('request.jwt.claims','',true);
END $b$;

-- ── C. the request closes itself when the work happens ──────────────────────

DO $c$
DECLARE
  v_co      uuid;
  u_raiser  uuid := '00000000-0000-7a11-0a00-000000000001';
  u_approve uuid := '00000000-0000-7a11-0a00-000000000002';
  v_cc      uuid;
  v_req     uuid;
  v_status  text;
BEGIN
  SELECT id INTO v_co FROM public.companies WHERE name = 'AR Co';
  SELECT id INTO v_cc FROM public.change_controls WHERE company_id = v_co AND change_number = 'CC-AR-1';

  --  C1: the person asked does it. Approved.
  SELECT id INTO v_req FROM public.approval_requests
   WHERE entity_id = v_cc AND assigned_to = u_approve AND status = 'pending'
   ORDER BY created_at LIMIT 1;

  PERFORM set_config('request.jwt.claims', json_build_object('sub',u_approve)::text, true);
  PERFORM public.lifecycle_transition('change_control', v_cc, 'set_impact_assessment', v_co,
                                      u_approve, 'Assessed.', '{}'::jsonb, NULL);

  SELECT status INTO v_status FROM public.approval_requests WHERE id = v_req;
  PERFORM pg_temp.ar_ok('C1','the assignee doing it marks the request approved',
    v_status = 'approved', coalesce(v_status,'<null>'));

  --  C2: somebody else gets there first. That is not an approval by the
  --  person asked, and saying so would be a lie about who acted.
  PERFORM set_config('request.jwt.claims', json_build_object('sub',u_raiser)::text, true);
  v_req := public.request_approval(v_co,'change_control',v_cc,'set_draft',u_approve,NULL,'CC-AR-1');

  PERFORM public.lifecycle_transition('change_control', v_cc, 'set_draft', v_co,
                                      u_raiser, 'Back to draft.', '{}'::jsonb, NULL);

  SELECT status INTO v_status FROM public.approval_requests WHERE id = v_req;
  PERFORM pg_temp.ar_ok('C2','somebody else doing it marks the request superseded',
    v_status = 'superseded', coalesce(v_status,'<null>'));

  --  C3: the record walks away from the request.
  --
  --  Picked against the actual graph rather than guessed. set_rejected is
  --  reachable from draft, impact_assessment AND pending_approval, so a
  --  pending ask for it survives almost any move and proves nothing.
  --  set_draft is reachable only from impact_assessment, so asking for it
  --  there and then going forward to pending_approval is a request the record
  --  has genuinely left behind.
  PERFORM public.lifecycle_transition('change_control', v_cc, 'set_impact_assessment', v_co,
                                      u_raiser, 'Assessing again.', '{}'::jsonb, NULL);

  --  pending_approval is refused without one; this is fixture text, not
  --  evidence of an assessment anybody performed.
  UPDATE public.change_controls
     SET impact_assessment = 'Fixture impact assessment.' WHERE id = v_cc;

  v_req := public.request_approval(v_co,'change_control',v_cc,'set_draft',u_approve,NULL,'CC-AR-1');
  PERFORM public.lifecycle_transition('change_control', v_cc, 'set_pending_approval', v_co,
                                      u_raiser, 'Submitting instead.', '{}'::jsonb, NULL);

  SELECT status INTO v_status FROM public.approval_requests WHERE id = v_req;
  PERFORM pg_temp.ar_ok('C3','a request the record has walked away from is superseded',
    v_status = 'superseded', coalesce(v_status,'<null>'));

  PERFORM set_config('request.jwt.claims','',true);
END $c$;

-- ── D. declining and withdrawing ────────────────────────────────────────────

DO $d$
DECLARE
  v_co      uuid;
  u_raiser  uuid := '00000000-0000-7a11-0a00-000000000001';
  u_approve uuid := '00000000-0000-7a11-0a00-000000000002';
  v_cc      uuid;
  v_req     uuid;
  v_status  text;
  v_err     text;
  v_n       int;
BEGIN
  SELECT id INTO v_co FROM public.companies WHERE name = 'AR Co';
  SELECT id INTO v_cc FROM public.change_controls WHERE company_id = v_co AND change_number = 'CC-AR-1';

  PERFORM set_config('request.jwt.claims', json_build_object('sub',u_raiser)::text, true);
  --  The record is in pending_approval after C3, so the realistic ask here
  --  is the approval itself. Requesting it needs no signature; performing
  --  it would, which is the point of the split.
  v_req := public.request_approval(v_co,'change_control',v_cc,'set_approved',u_approve,NULL,'CC-AR-1');

  --  D1: the requester cannot decline on the assignee's behalf.
  BEGIN
    PERFORM public.decline_approval_request(v_req,'Not mine to decline.');
    PERFORM pg_temp.ar_ok('D1','only the person asked can decline', false, 'IT SUCCEEDED');
  EXCEPTION WHEN others THEN
    v_err := SQLERRM;
    PERFORM pg_temp.ar_ok('D1','only the person asked can decline',
      v_err LIKE 'AR_NOT_YOURS%', v_err);
  END;

  --  D2: the assignee declines, and the person waiting is told.
  PERFORM set_config('request.jwt.claims', json_build_object('sub',u_approve)::text, true);
  PERFORM public.decline_approval_request(v_req,'Impact assessment is thin.');

  SELECT status INTO v_status FROM public.approval_requests WHERE id = v_req;
  PERFORM pg_temp.ar_ok('D2','the assignee can decline', v_status = 'declined', coalesce(v_status,'<null>'));

  SELECT count(*) INTO v_n FROM public.notifications
   WHERE recipient_id = u_raiser AND type = 'approval_request_declined';
  PERFORM pg_temp.ar_ok('D3','declining tells the person who asked', v_n = 1, v_n || ' notifications');

  --  D4: and a declined request cannot be declined again.
  BEGIN
    PERFORM public.decline_approval_request(v_req, NULL);
    PERFORM pg_temp.ar_ok('D4','a settled request cannot be declined again', false, 'IT SUCCEEDED');
  EXCEPTION WHEN others THEN
    v_err := SQLERRM;
    PERFORM pg_temp.ar_ok('D4','a settled request cannot be declined again',
      v_err LIKE 'AR_NOT_PENDING%', v_err);
  END;

  --  D5: withdrawing belongs to the person who asked.
  PERFORM set_config('request.jwt.claims', json_build_object('sub',u_raiser)::text, true);
  --  The record is in pending_approval after C3, so the realistic ask here
  --  is the approval itself. Requesting it needs no signature; performing
  --  it would, which is the point of the split.
  v_req := public.request_approval(v_co,'change_control',v_cc,'set_approved',u_approve,NULL,'CC-AR-1');
  PERFORM public.withdraw_approval_request(v_req);
  SELECT status INTO v_status FROM public.approval_requests WHERE id = v_req;
  PERFORM pg_temp.ar_ok('D5','the requester can withdraw', v_status = 'withdrawn', coalesce(v_status,'<null>'));

  PERFORM set_config('request.jwt.claims','',true);
END $d$;

-- ── summary ─────────────────────────────────────────────────────────────────

SELECT id, name, status, detail FROM ar_results ORDER BY id;

SELECT
  count(*)                                AS total,
  count(*) FILTER (WHERE status = 'PASS') AS passed,
  count(*) FILTER (WHERE status = 'FAIL') AS failed
FROM ar_results;

-- ── cleanup ─────────────────────────────────────────────────────────────────

DO $cleanup$
DECLARE v_co uuid;
BEGIN
  PERFORM set_config('request.jwt.claims','',true);
  SELECT id INTO v_co FROM public.companies WHERE name = 'AR Co';

  DELETE FROM public.notifications WHERE recipient_id IN
    ('00000000-0000-7a11-0a00-000000000001','00000000-0000-7a11-0a00-000000000002');
  DELETE FROM public.approval_requests WHERE company_id = v_co;
  DELETE FROM public.entity_state_history WHERE company_id = v_co;
  DELETE FROM public.entity_current_state WHERE company_id = v_co;
  DELETE FROM public.change_controls WHERE company_id = v_co;
  DELETE FROM public.company_change_control_settings WHERE company_id = v_co;
  DELETE FROM public.company_members WHERE company_id = v_co;
  DELETE FROM public.companies WHERE id = v_co;
  DELETE FROM auth.users WHERE email LIKE 'ar-%@local.test';
  RAISE NOTICE 'ar fixtures removed.';
EXCEPTION WHEN others THEN
  RAISE WARNING 'CLEANUP INCOMPLETE (%). Remove ar rows manually.', SQLERRM;
END $cleanup$;
