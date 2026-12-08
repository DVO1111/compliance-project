/**
 * WB-L09's hero diagram: two companies, one of them attacking the other.
 *
 * The only hero visual in the design that is a real drawing rather than a
 * placeholder standing in for an app screenshot, so it is built in markup
 * instead of exported. That is also the better form for it: a diagram whose
 * whole content is seven short labels stays legible when zoomed, is read
 * aloud in order, and reflows to one column on a phone, none of which a PNG
 * of the same thing would do.
 *
 * Transcribed from the frame's own structure and text: two 250x270 cards,
 * "Your company" with three record types, "Second company" marked "Acting as
 * the attacker" with three refusals and a ✕.
 *
 * THE COLOURS ARE ASSIGNED, NOT SAMPLED. The Figma call budget for this
 * account was spent before this frame could be rendered, so the palette here
 * is the site's existing language — mint for what is permitted on navy, the
 * stop colour for what is refused — rather than measured values. The layout
 * and every string come from the frame. Check the colours when the design is
 * next open.
 */

const MINE = ['Batch records', 'Deviations', 'Licences'];

export default function TenantIsolationVisual() {
  return (
    <div
      className="grid gap-4 rounded-[12px] bg-wb-navy p-5 sm:grid-cols-2"
      role="img"
      aria-label={
        'Two companies side by side. Your company holds batch records, deviations and licences, ' +
        'separated at the database level. A second company, acting as the attacker, is refused ' +
        'access to all three.'
      }
    >
      {/* Your company */}
      <div className="rounded-lg bg-wb-navy-raised p-4">
        <p className="text-[15px] font-semibold text-white">Your company</p>
        <p className="mt-1.5 text-[12px] leading-snug text-wb-on-navy-muted">
          Records separated at the database level
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          {MINE.map((r) => (
            <li
              key={r}
              className="flex items-center gap-2 rounded border border-wb-rule px-2.5 py-1.5 text-[12px] text-white"
            >
              <span aria-hidden="true" className="text-wb-mint">
                ✓
              </span>
              {r}
            </li>
          ))}
        </ul>
      </div>

      {/* Second company */}
      <div className="rounded-lg bg-wb-navy-raised p-4">
        <p className="text-[15px] font-semibold text-white">Second company</p>
        <p className="mt-1.5 text-[12px] leading-snug text-wb-stop">Acting as the attacker</p>
        <ul className="mt-4 flex flex-col gap-2">
          {MINE.map((r) => (
            <li
              key={r}
              className="flex items-center gap-2 rounded border border-[rgba(232,112,95,0.35)] px-2.5 py-1.5 text-[12px] text-wb-on-navy-muted"
            >
              <span aria-hidden="true" className="text-wb-stop">
                ✕
              </span>
              No access
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
