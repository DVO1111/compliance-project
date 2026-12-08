-- ============================================================================
--  Ask a named person to approve what you just finished.
--
--  The request: "I complete any activity and I need somebody else to approve
--  what I have done. There should be a drop-down where I can assign that
--  approval to another user, and they get a notification."
--
--  WHAT ALREADY EXISTED, AND WHY IT IS NOT THIS.
--
--  When a change control enters pending_approval,
--  fn_change_control_request_notifies BROADCASTS to every named approver, or
--  to every owner and admin when none are named. That tells a group that
--  something is waiting. It does not say who is expected to act, nobody owns
--  it, and it exists for exactly one of the thirteen entity types the
--  lifecycle governs. review_assignments is a different idea again — a
--  quorum-and-SLA review panel, with reviewer_ids, quorum and deadline_at —
--  and it holds zero rows; it has never been used. Neither is "I am done,
--  please check my work."
--
--  THE ONE DECISION THAT MATTERS: ASSIGNING ROUTES, IT DOES NOT AUTHORISE.
--
--  It would be easy, and wrong, to let assignment confer the right to
--  approve. Then change_control_approvers — the list of who may approve in
--  this workspace — is bypassed by anyone who raises a record and assigns it
--  to a colleague, and require_segregation_of_duties is bypassed the same
--  way. The two gates this product has around approval would both be
--  optional, and the person bypassing them would not even know they had.
--
--  So a request is an inbox item. The approval itself still runs through
--  lifecycle_transition and, where the transition demands it,
--  sign_electronic_record. Those are untouched by this migration and remain
--  the only way a record's state changes.
--
--  What this does add is a check AT ASSIGNMENT TIME: if the person you picked
--  would not be allowed to perform the action, you are told now, by name,
--  instead of discovering it when they try. Routing work to someone who
--  cannot do it is the failure mode worth designing out.
--
--  GENERIC ACROSS ALL THIRTEEN ENTITY TYPES, because the lifecycle engine
--  already is. One table and one RPC keyed on (entity_type, entity_id,
--  action_key) covers deviations, change controls, batch release, CAPAs and
--  the rest, and cannot drift between them the way three copies would.
-- ============================================================================

-- ── the table ───────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.approval_requests (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id    uuid NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,

  --  Which record, and which move on it is being asked for. action_key is the
  --  lifecycle transition (e.g. 'set_approved'), so a request is specific:
  --  "approve this", not "look at this".
  entity_type   text NOT NULL,
  entity_id     uuid NOT NULL,
  action_key    text NOT NULL,

  --  NULLABLE, with ON DELETE SET NULL, deliberately. Making these NOT NULL
  --  would mean an account could not be deleted while any request named it,
  --  and this table is not where approval evidence lives — that is
  --  electronic_signatures, which snapshots signer_name and signer_email as
  --  text precisely so the record survives the account. This table is
  --  routing. Losing a name here loses an inbox entry, not evidence.
  requested_by  uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  assigned_to   uuid REFERENCES auth.users(id) ON DELETE SET NULL,

  note          text,

  status        text NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending','approved','declined','withdrawn','superseded')),

  created_at    timestamptz NOT NULL DEFAULT now(),
  responded_at  timestamptz,
  response_note text
);

COMMENT ON TABLE public.approval_requests IS
  'Routing only: who has been asked to approve what. Confers no authority — '
  'the assignee still passes every check lifecycle_transition applies. '
  'Approval evidence lives in electronic_signatures.';

--  One live ask per person per action per record. Asking the same person
--  twice is a duplicate, not a second opinion; asking a DIFFERENT person is
--  allowed, which is how you chase an approval without losing the first.
CREATE UNIQUE INDEX IF NOT EXISTS approval_requests_one_pending_per_assignee
  ON public.approval_requests (company_id, entity_type, entity_id, action_key, assigned_to)
  WHERE status = 'pending';

CREATE INDEX IF NOT EXISTS approval_requests_inbox
  ON public.approval_requests (assigned_to, status, created_at DESC);

CREATE INDEX IF NOT EXISTS approval_requests_by_record
  ON public.approval_requests (company_id, entity_type, entity_id);

-- ── RLS ─────────────────────────────────────────────────────────────────────
--
--  Read for members of the workspace; NO write policy at all. Every write
--  goes through the SECURITY DEFINER functions below, because each one has a
--  check that a direct INSERT would skip — assignment to a non-member,
--  assignment of an action that is not available, assignment to someone who
--  may not perform it. A write policy here would be a second, weaker door
--  into the same table.

ALTER TABLE public.approval_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS approval_requests_select ON public.approval_requests;
CREATE POLICY approval_requests_select ON public.approval_requests
  FOR SELECT USING (public.app_is_company_member(company_id));

-- ── asking ──────────────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.request_approval(
  p_company_id  uuid,
  p_entity_type text,
  p_entity_id   uuid,
  p_action_key  text,
  p_assigned_to uuid,
  p_note        text DEFAULT NULL,
  --  Display text for the notification only ("CC-2026-0001 — Cleaning
  --  procedure"). The caller has the record on screen; the alternative is
  --  thirteen hard-coded title lookups in here, one per entity type, that
  --  would rot the first time a table is renamed. content_id on the
  --  notification is the authoritative pointer; this is the human label.
  p_subject     text DEFAULT NULL
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  v_actor    uuid := auth.uid();
  v_state    text;
  v_def      uuid;
  --  Scalars rather than a RECORD: a record variable that a SELECT INTO
  --  found no row for is a field access away from "record is not assigned
  --  yet", and the no-row case is exactly the one being tested for here.
  v_found    text;
  v_required text;
  v_role     text;
  v_sod      boolean;
  v_id       uuid;
  v_subject  text;
BEGIN
  IF v_actor IS NULL THEN
    RAISE EXCEPTION 'AR_NOT_AUTHENTICATED: sign in to request an approval'
      USING ERRCODE = 'P0001';
  END IF;

  IF NOT public.app_is_company_member(p_company_id, v_actor) THEN
    RAISE EXCEPTION 'AR_NOT_A_MEMBER: you are not an active member of this workspace'
      USING ERRCODE = 'P0001';
  END IF;

  --  SAME WORKSPACE ONLY. "Any user registered on the platform" would route
  --  one company's record to another company's staff, which is the tenant
  --  boundary this product is built around.
  IF p_assigned_to IS NULL OR NOT public.app_is_company_member(p_company_id, p_assigned_to) THEN
    RAISE EXCEPTION 'AR_ASSIGNEE_NOT_A_MEMBER: that person is not an active member of this workspace'
      USING ERRCODE = 'P0001';
  END IF;

  --  The record has to exist here, and be lifecycle-governed.
  SELECT s.state_key, ecs.definition_id INTO v_state, v_def
    FROM public.entity_current_state ecs
    JOIN public.lifecycle_states s ON s.id = ecs.state_id
   WHERE ecs.entity_type = p_entity_type
     AND ecs.entity_id   = p_entity_id
     AND ecs.company_id  = p_company_id;

  IF v_state IS NULL THEN
    RAISE EXCEPTION 'AR_NO_RECORD: no such record in this workspace'
      USING ERRCODE = 'P0001';
  END IF;

  --  The action has to be a real move from where the record actually is. This
  --  is what stops a request for an approval that the record is not waiting
  --  for — asking someone to approve a change that is still in draft.
  SELECT t.action_key, t.required_role
    INTO v_found, v_required
    FROM public.lifecycle_transitions t
    JOIN public.lifecycle_states fs ON fs.id = t.from_state_id
   WHERE t.definition_id = v_def
     AND t.action_key    = p_action_key
     AND fs.state_key    = v_state
   LIMIT 1;

  IF v_found IS NULL THEN
    RAISE EXCEPTION 'AR_ACTION_UNAVAILABLE: "%" is not available from state "%"', p_action_key, v_state
      USING ERRCODE = 'P0001';
  END IF;

  --  Segregation of duties, where the workspace has turned it on. The whole
  --  point of the request is "somebody else", so this is the one place where
  --  assigning to yourself is worth refusing outright rather than warning.
  SELECT coalesce(c.require_segregation_of_duties, false) INTO v_sod
    FROM public.company_change_control_settings c
   WHERE c.company_id = p_company_id;
  v_sod := coalesce(v_sod, false);

  IF v_sod AND p_assigned_to = v_actor THEN
    RAISE EXCEPTION 'AR_SELF_ASSIGNMENT_REFUSED: this workspace requires a different person to approve'
      USING ERRCODE = 'P0001';
  END IF;

  --  WOULD THEY BE ALLOWED? Asked now, using the same gates the transition
  --  will apply later, so an impossible request is refused at the point
  --  somebody can still pick a different name.
  IF v_required IS NOT NULL THEN
    v_role := public.lifecycle_actor_role(p_assigned_to);
    IF v_role IS NULL OR NOT (v_role = ANY (
         ARRAY(SELECT btrim(x) FROM unnest(string_to_array(v_required, ',')) AS x
                WHERE btrim(x) <> ''))) THEN
      RAISE EXCEPTION 'AR_ASSIGNEE_NOT_AUTHORISED: that person does not hold the role "%" this step requires', v_required
        USING ERRCODE = 'P0001';
    END IF;
  END IF;

  --  And the change-control-specific gate, which is a named list rather than
  --  a role. Reused rather than reimplemented: if the allowlist changes
  --  meaning, this follows it.
  IF p_entity_type = 'change_control' AND p_action_key = 'set_approved'
     AND NOT public.app_may_approve_change_control(p_company_id, p_assigned_to) THEN
    RAISE EXCEPTION 'AR_ASSIGNEE_NOT_AUTHORISED: this workspace has named who may approve a change, and that person is not one of them'
      USING ERRCODE = 'P0001';
  END IF;

  INSERT INTO public.approval_requests
    (company_id, entity_type, entity_id, action_key, requested_by, assigned_to, note)
  VALUES
    (p_company_id, p_entity_type, p_entity_id, p_action_key, v_actor, p_assigned_to,
     nullif(btrim(coalesce(p_note, '')), ''))
  ON CONFLICT (company_id, entity_type, entity_id, action_key, assigned_to)
    WHERE status = 'pending'
  DO NOTHING
  RETURNING id INTO v_id;

  IF v_id IS NULL THEN
    RAISE EXCEPTION 'AR_ALREADY_PENDING: that person has already been asked to approve this'
      USING ERRCODE = 'P0001';
  END IF;

  v_subject := coalesce(nullif(btrim(coalesce(p_subject, '')), ''),
                        replace(p_entity_type, '_', ' '));

  INSERT INTO public.notifications (user_id, recipient_id, type, content_id, message)
  VALUES (v_actor, p_assigned_to, 'approval_request_assigned', p_entity_id,
          v_subject || ' — you have been asked to approve this.');

  RETURN v_id;
END;
$$;

-- ── declining, and withdrawing ──────────────────────────────────────────────
--
--  There is no "approve" function here on purpose. Approving is performing
--  the action, through the lifecycle engine, with a signature where the step
--  demands one. A second path that marked a request approved without moving
--  the record would be a button that looks like an approval and is not one.

CREATE OR REPLACE FUNCTION public.decline_approval_request(
  p_request_id uuid,
  p_note       text DEFAULT NULL
) RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  v_actor uuid := auth.uid();
  v_req   public.approval_requests;
BEGIN
  SELECT * INTO v_req FROM public.approval_requests WHERE id = p_request_id;
  IF v_req.id IS NULL THEN
    RAISE EXCEPTION 'AR_NO_REQUEST: no such approval request' USING ERRCODE = 'P0001';
  END IF;
  IF v_actor IS NULL OR v_req.assigned_to IS DISTINCT FROM v_actor THEN
    RAISE EXCEPTION 'AR_NOT_YOURS: only the person asked can decline this request'
      USING ERRCODE = 'P0001';
  END IF;
  IF v_req.status <> 'pending' THEN
    RAISE EXCEPTION 'AR_NOT_PENDING: this request is already %', v_req.status
      USING ERRCODE = 'P0001';
  END IF;

  UPDATE public.approval_requests
     SET status = 'declined', responded_at = now(),
         response_note = nullif(btrim(coalesce(p_note, '')), '')
   WHERE id = p_request_id;

  --  Tell the person who asked. An approval that is never coming is worse
  --  than a refusal, because nobody knows to chase it.
  IF v_req.requested_by IS NOT NULL THEN
    INSERT INTO public.notifications (user_id, recipient_id, type, content_id, message)
    VALUES (v_actor, v_req.requested_by, 'approval_request_declined', v_req.entity_id,
            'Your approval request was declined.'
            || coalesce(' ' || nullif(btrim(coalesce(p_note, '')), ''), ''));
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.withdraw_approval_request(p_request_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  v_actor uuid := auth.uid();
  v_req   public.approval_requests;
BEGIN
  SELECT * INTO v_req FROM public.approval_requests WHERE id = p_request_id;
  IF v_req.id IS NULL THEN
    RAISE EXCEPTION 'AR_NO_REQUEST: no such approval request' USING ERRCODE = 'P0001';
  END IF;
  IF v_actor IS NULL OR v_req.requested_by IS DISTINCT FROM v_actor THEN
    RAISE EXCEPTION 'AR_NOT_YOURS: only the person who asked can withdraw this request'
      USING ERRCODE = 'P0001';
  END IF;
  IF v_req.status <> 'pending' THEN
    RAISE EXCEPTION 'AR_NOT_PENDING: this request is already %', v_req.status
      USING ERRCODE = 'P0001';
  END IF;

  UPDATE public.approval_requests
     SET status = 'withdrawn', responded_at = now()
   WHERE id = p_request_id;
END;
$$;

-- ── closing a request when the work actually happens ────────────────────────
--
--  Driven off entity_state_history rather than a button, so a request cannot
--  say "pending" after the thing it asked for has been done. History is
--  written by lifecycle_transition and carries the transition and the actor,
--  which is everything needed to decide.

CREATE OR REPLACE FUNCTION public.fn_approval_requests_resolve()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  v_action text;
  v_to     text;
BEGIN
  SELECT t.action_key INTO v_action
    FROM public.lifecycle_transitions t WHERE t.id = NEW.transition_id;
  SELECT s.state_key INTO v_to
    FROM public.lifecycle_states s WHERE s.id = NEW.to_state_id;

  --  The move that was asked for has happened. Approved if the person asked
  --  did it; superseded if somebody else got there first — which is true, and
  --  is not the same thing.
  UPDATE public.approval_requests r
     SET status = CASE WHEN NEW.actor_id IS NOT DISTINCT FROM r.assigned_to
                       THEN 'approved' ELSE 'superseded' END,
         responded_at = now()
   WHERE r.status      = 'pending'
     AND r.company_id  = NEW.company_id
     AND r.entity_type = NEW.entity_type
     AND r.entity_id   = NEW.entity_id
     AND r.action_key  = v_action;

  --  The record moved somewhere else, and what was asked for is no longer on
  --  the table from where it now sits. Leaving those pending would fill
  --  somebody's inbox with work they cannot do.
  UPDATE public.approval_requests r
     SET status = 'superseded', responded_at = now()
   WHERE r.status      = 'pending'
     AND r.company_id  = NEW.company_id
     AND r.entity_type = NEW.entity_type
     AND r.entity_id   = NEW.entity_id
     AND NOT EXISTS (
           SELECT 1
             FROM public.lifecycle_transitions t
             JOIN public.lifecycle_states fs ON fs.id = t.from_state_id
            WHERE t.definition_id = NEW.definition_id
              AND t.action_key    = r.action_key
              AND fs.state_key    = v_to);

  RETURN NULL;
EXCEPTION WHEN OTHERS THEN
  --  Never let bookkeeping roll back a real transition.
  RAISE WARNING 'approval request resolution failed: %', SQLERRM;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_approval_requests_resolve ON public.entity_state_history;
CREATE TRIGGER trg_approval_requests_resolve
  AFTER INSERT ON public.entity_state_history
  FOR EACH ROW EXECUTE FUNCTION public.fn_approval_requests_resolve();

-- ── grants ──────────────────────────────────────────────────────────────────
--
--  Spelled out rather than left to default. A freshly created function
--  carries EXECUTE for PUBLIC, which is wider than anything else here.

REVOKE EXECUTE ON FUNCTION public.request_approval(uuid, text, uuid, text, uuid, text, text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.decline_approval_request(uuid, text) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.withdraw_approval_request(uuid) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.request_approval(uuid, text, uuid, text, uuid, text, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.decline_approval_request(uuid, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.withdraw_approval_request(uuid) TO authenticated, service_role;

GRANT SELECT ON public.approval_requests TO authenticated, service_role;

-- ── deploy guard ────────────────────────────────────────────────────────────

DO $guard$
BEGIN
  IF to_regclass('public.approval_requests') IS NULL THEN
    RAISE EXCEPTION 'DEPLOY GUARD: approval_requests was not created.';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger
                  WHERE tgrelid = 'public.entity_state_history'::regclass
                    AND tgname  = 'trg_approval_requests_resolve'
                    AND NOT tgisinternal) THEN
    RAISE EXCEPTION 'DEPLOY GUARD: the resolution trigger is not installed.';
  END IF;

  --  The table must not be directly writable. If a write policy ever appears
  --  here, the checks in request_approval have a way around them.
  IF EXISTS (SELECT 1 FROM pg_policy
              WHERE polrelid = 'public.approval_requests'::regclass
                AND polcmd::text <> 'r') THEN
    RAISE EXCEPTION 'DEPLOY GUARD: approval_requests has a write policy; writes must go through the RPCs.';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'public' AND p.proname = 'request_approval') THEN
    RAISE EXCEPTION 'DEPLOY GUARD: request_approval is missing.';
  END IF;
END $guard$;
