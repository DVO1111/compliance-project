--  Scope the content-review policies to the caller's own company.
--
--  Companion to 20261218000000, which did the same for audit_logs. Seven
--  permissive policies across content_submissions, legal_reviews and
--  compliance_reports granted access on a role test alone, with no
--  condition tying the row to the caller's company. Permissive policies
--  are OR-ed, so each one widened access past the correctly scoped
--  policies sitting beside it: a reviewer at one manufacturer could read
--  — and for two of them, UPDATE — another manufacturer's submissions
--  and review verdicts.
--
--  WHY THESE ARE REPLACED AND NOT SIMPLY DROPPED. audit_logs' leaking
--  policy was dropped outright because an equivalent company-scoped
--  policy already existed beside it in both the repo and production, so
--  dropping removed only the cross-tenant reach. That is NOT true here.
--  Checked against a database built from this repo's own migrations, the
--  scoped policies that production relies on — "Users can view company
--  content", "Users can update company content", legal_reviews_select_company,
--  legal_reviews_update_legal — DO NOT EXIST. They were added to the live
--  database out of band and were never committed. Dropping these seven
--  would therefore close the hole in production while leaving any fresh
--  database — CI, a new environment, a restore — with no reviewer access
--  to legal reviews at all. So each policy that has a real reviewer
--  function is recreated with a company condition, which behaves the same
--  way in both.
--
--  THE SAME POLICIES TEST DIFFERENT ROLES IN THE TWO PLACES. This repo's
--  versions test role IN ('admin','compliance_officer'); production's test
--  role IN ('Legal / Compliance','Executive'). Someone edited them on the
--  live database. The replacements below accept the union of the two, so
--  that no existing reviewer in either place loses access. The practical
--  effect in production is that 'admin' — which, since 20261217000000,
--  is what a workspace owner's profile carries — gains reviewer access to
--  its OWN company's review items, which is what an owner is supposed to
--  have. Nobody gains anything across a company boundary.
--
--  NOT INCLUDED: 'legal_partner'. It is a role production actually uses,
--  and none of these seven policies has ever named it, so it is not named
--  here either. Granting it review access would be a product decision,
--  not a scoping fix.
--
--  TWO OF THE SEVEN ARE NOT RECREATED. "Legal can view items in review
--  flow" and "Legal can update review statuses" exist only on the live
--  database — they are in no migration in this repo — and the second is
--  the worst of the set: no company condition and no status condition, so
--  any Executive could update any submission of any company in any state.
--  Both are dropped without replacement because their in-company function
--  is already served: every company member can read and update their own
--  company's submissions through the policies that remain. Dropping them
--  removes cross-tenant reach and nothing else.

BEGIN;

--  ── content_submissions ────────────────────────────────────────────
DROP POLICY IF EXISTS "Reviewers can view content awaiting legal review" ON public.content_submissions;
DROP POLICY IF EXISTS "Reviewers can update signoff status"              ON public.content_submissions;
DROP POLICY IF EXISTS "Legal can view items in review flow"              ON public.content_submissions;
DROP POLICY IF EXISTS "Legal can update review statuses"                 ON public.content_submissions;

CREATE POLICY "Reviewers can view content awaiting legal review"
  ON public.content_submissions
  FOR SELECT
  TO authenticated
  USING (
    company_id IS NOT NULL
    AND company_id = public.app_current_profile_company()
    AND signoff_status = 'awaiting_legal'
    AND public.app_current_profile_role() = ANY (
      ARRAY['admin', 'compliance_officer', 'Legal / Compliance', 'Executive']
    )
  );

CREATE POLICY "Reviewers can update signoff status"
  ON public.content_submissions
  FOR UPDATE
  TO authenticated
  USING (
    company_id IS NOT NULL
    AND company_id = public.app_current_profile_company()
    AND signoff_status = 'awaiting_legal'
    AND public.app_current_profile_role() = ANY (
      ARRAY['admin', 'compliance_officer', 'Legal / Compliance', 'Executive']
    )
  )
  --  The row must still belong to the caller's company after the update,
  --  or a reviewer could move a submission into another company.
  WITH CHECK (
    company_id IS NOT NULL
    AND company_id = public.app_current_profile_company()
    AND public.app_current_profile_role() = ANY (
      ARRAY['admin', 'compliance_officer', 'Legal / Compliance', 'Executive']
    )
  );

--  ── legal_reviews ──────────────────────────────────────────────────
--  Renamed: "all" was accurate and is the thing being fixed. A policy
--  whose name says it grants everything, sitting beside a body that no
--  longer does, is how the next person reads the wrong thing.
DROP POLICY IF EXISTS "Reviewers can view all legal reviews" ON public.legal_reviews;
DROP POLICY IF EXISTS "Reviewers can update legal reviews"   ON public.legal_reviews;
--  The new names too, so a re-run or a half-finished earlier run does
--  not fail on "policy already exists" before reaching the assertion.
DROP POLICY IF EXISTS "Reviewers can view company legal reviews"   ON public.legal_reviews;
DROP POLICY IF EXISTS "Reviewers can update company legal reviews" ON public.legal_reviews;

CREATE POLICY "Reviewers can view company legal reviews"
  ON public.legal_reviews
  FOR SELECT
  TO authenticated
  USING (
    public.app_current_profile_role() = ANY (
      ARRAY['admin', 'compliance_officer', 'Legal / Compliance', 'Executive']
    )
    AND EXISTS (
      SELECT 1
      FROM public.content_submissions s
      WHERE s.id = legal_reviews.content_id
        AND s.company_id IS NOT NULL
        AND s.company_id = public.app_current_profile_company()
    )
  );

CREATE POLICY "Reviewers can update company legal reviews"
  ON public.legal_reviews
  FOR UPDATE
  TO authenticated
  USING (
    public.app_current_profile_role() = ANY (
      ARRAY['admin', 'compliance_officer', 'Legal / Compliance', 'Executive']
    )
    AND EXISTS (
      SELECT 1
      FROM public.content_submissions s
      WHERE s.id = legal_reviews.content_id
        AND s.company_id IS NOT NULL
        AND s.company_id = public.app_current_profile_company()
    )
  )
  WITH CHECK (
    public.app_current_profile_role() = ANY (
      ARRAY['admin', 'compliance_officer', 'Legal / Compliance', 'Executive']
    )
    AND EXISTS (
      SELECT 1
      FROM public.content_submissions s
      WHERE s.id = legal_reviews.content_id
        AND s.company_id IS NOT NULL
        AND s.company_id = public.app_current_profile_company()
    )
  );

--  ── compliance_reports ─────────────────────────────────────────────
DROP POLICY IF EXISTS "Reviewers can view reports for content under review" ON public.compliance_reports;

CREATE POLICY "Reviewers can view reports for content under review"
  ON public.compliance_reports
  FOR SELECT
  TO authenticated
  USING (
    public.app_current_profile_role() = ANY (
      ARRAY['admin', 'compliance_officer', 'Legal / Compliance', 'Executive']
    )
    AND EXISTS (
      SELECT 1
      FROM public.content_submissions s
      WHERE s.id = compliance_reports.content_id
        AND s.company_id IS NOT NULL
        AND s.company_id = public.app_current_profile_company()
        AND s.signoff_status = 'awaiting_legal'
    )
  );

--  ── the assertion ──────────────────────────────────────────────────
--  Deployment-time, not test-time, and it belongs here rather than only
--  in the suite: these three tables are the ones that were edited live,
--  so the check has to run wherever the migration runs.
--
--  A permissive policy that names a role but never mentions company_id
--  is the exact shape of the bug. The scoping may be direct or through a
--  subquery on content_submissions, so the test is only that company_id
--  appears somewhere in the expression.
DO $$
DECLARE
  v_bad text;
BEGIN
  SELECT string_agg(tablename || '.' || policyname || ' [' || cmd || ']', '; ')
    INTO v_bad
  FROM pg_policies
  WHERE schemaname = 'public'
    AND tablename IN ('content_submissions', 'legal_reviews', 'compliance_reports')
    AND permissive = 'PERMISSIVE'
    AND cmd <> 'INSERT'
    AND (coalesce(qual, '') || coalesce(with_check, '')) ~ '(role|_role\(\))'
    AND (coalesce(qual, '') || coalesce(with_check, '')) NOT LIKE '%company_id%';

  IF v_bad IS NOT NULL THEN
    RAISE EXCEPTION
      'A role-gated policy on a review table still has no company condition: %', v_bad;
  END IF;
END
$$;

COMMIT;
