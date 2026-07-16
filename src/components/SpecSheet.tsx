/* F3 · tabular spec sheet. 3 columns (name / value / note), rule every row,
 * two groups. Knobs: columns=3 · rule density=every row · numbers=tabular.
 *
 * Merges the old Features card grid (6) and BentoGrid (5). Both were feature
 * lists in different clothes sitting one after the other; under a utilitarian
 * tone they want to be one instrument panel.
 *
 * Merging deduplicated two genuine collisions in the old copy: "3 Themes" vs.
 * "Three premium themes included.", and "Table Management" appeared in BOTH
 * sections with different wording. 11 cards became 9 rows. The richer
 * description survived in each case; nothing else was cut.
 *
 * The `value` column is drawn from the existing copy only. No number here was
 * invented to fill a column. */

const groups = [
  {
    label: "Every edition",
    rows: [
      {
        name: "VAT compliance",
        value: "5%",
        note: "Automatic on every item. Tax breakdowns on receipts. FTA-ready reports.",
      },
      {
        name: "Multi-user",
        value: "PIN login",
        note: "One PIN per cashier. Track who made which sale. Role-based access control.",
      },
      {
        name: "Thermal printing",
        value: "58 / 80mm",
        note: "USB, out of the box. No drivers. Receipts and KOTs print instantly.",
      },
      {
        name: "Barcode checkout",
        value: "Retail",
        note: "Scan and go, built to move a queue fast. Look up by barcode or name.",
      },
      {
        name: "Hold & recall bills",
        value: "Built in",
        note: "Pause an order, serve the next customer, resume when ready. Never lose a transaction.",
      },
      {
        name: "Discounts",
        value: "% or flat",
        note: "Applied at checkout. Full discount tracking in reports.",
      },
      {
        name: "Themes",
        value: "3 included",
        note: "Cream + Charcoal, Navy + Sunburst, Forest + Cream. Switch instantly from Settings.",
      },
    ],
  },
  {
    label: "Also included",
    rows: [
      {
        name: "Table management",
        value: "Restaurant",
        note: "Visual floor layout. Occupied vs. available, assign orders, manage turns during peak hours.",
      },
      {
        name: "Inventory tracking",
        value: "Optional",
        note: "Stock levels, low-stock alerts, auto-deduct on sales. Enable when you're ready.",
      },
    ],
  },
];

export function SpecSheet() {
  return (
    <section className="section--tight border-t border-rule bg-paper-2 py-3xl">
      <div className="shell">
        <h2 className="section__title">Everything, in the box.</h2>

        <div className="mt-xl flex flex-col">
          {groups.map((group) => (
            <section key={group.label}>
              <h3 className="spec__group">{group.label}</h3>
              <dl className="flex flex-col">
                {group.rows.map((row) => (
                  <div
                    key={row.name}
                    className="grid items-baseline gap-x-lg gap-y-2xs border-t border-rule py-md md:grid-cols-[minmax(0,4fr)_minmax(0,2fr)_minmax(0,7fr)]"
                  >
                    <dt className="font-semibold text-ink">{row.name}</dt>
                    <dd className="font-mono text-sm tabular-nums text-accent-deep">
                      {row.value}
                    </dd>
                    <dd className="text-sm text-muted">{row.note}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
