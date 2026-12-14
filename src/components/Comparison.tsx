import Link from "next/link";

/* A real <table>, because this is tabular data and it should say so to a
 * screen reader. Figures are mono and tabular so the ₹ columns line up
 * digit over digit.
 *
 * Ranges are written "200 to 500", not with a dash: rendered copy on this
 * site ships zero dash characters (design.md § Typography, user rule).
 *
 * Below 40rem the table stops being a table: each row becomes a small stacked
 * block. A 3-column price table at 320px is a horizontal scrollbar. */

const rows = [
  {
    label: "What you pay",
    viper: "₹4,999 a year",
    other: "₹10,000 a year",
  },
  {
    label: "Over three years",
    viper: "₹14,997 total",
    other: "₹30,000 total",
  },
  {
    label: "Waiter ordering and kitchen display",
    viper: "Included",
    other: "Often a paid add-on",
  },
  {
    label: "Stock, recipes and loyalty points",
    viper: "Included",
    other: "Often a paid add-on",
  },
  { label: "Runs offline", viper: "Always", other: "Needs a connection" },
  { label: "Where your data lives", viper: "On your PC", other: "Their servers" },
  { label: "Thermal printing", viper: "Direct USB", other: "Via cloud print" },
  { label: "If you stop paying", viper: "Read-only, data stays yours", other: "Access ends" },
];

export function Comparison() {
  return (
    <section className="section--tight border-b border-rule bg-paper-2 py-3xl">
      <div className="shell">
        <h2 className="section__title">Half the price. None of the lock-in.</h2>
        <p className="section__lede">
          Cloud platforms keep your billing on their servers and stall when the
          internet does. ViperCore runs on your own PC, keeps your data there,
          and costs about half as much.
        </p>

        <div className="mt-xl max-w-[56rem]">
          <table className="spec max-sm:block">
            <caption className="sr-only">
              ViperCore compared with a typical cloud POS
            </caption>
            <thead className="max-sm:hidden">
              <tr>
                <th scope="col" className="w-[36%]" />
                <th
                  scope="col"
                  className="border-b-2 border-accent-deep pb-xs pe-lg text-start text-sm font-semibold text-ink"
                >
                  ViperCore
                </th>
                <th
                  scope="col"
                  className="pb-xs text-start text-sm font-semibold text-muted"
                >
                  Typical cloud POS
                </th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-rule max-sm:block max-sm:py-md"
                >
                  <th
                    scope="row"
                    className="py-md pe-lg text-start text-sm font-normal text-muted max-sm:block max-sm:py-0"
                  >
                    {row.label}
                  </th>
                  {/* Below 40rem the column headers are gone and display:block
                   * strips the table semantics, so each value carries its own
                   * label there; at sm+ the <th scope="col"> pair does the job. */}
                  <td className="py-md pe-lg font-mono text-sm tabular-nums font-medium text-ink max-sm:block max-sm:py-0 max-sm:pt-2xs">
                    <span className="font-body text-xs text-muted sm:hidden">
                      ViperCore ·{" "}
                    </span>
                    {row.viper}
                  </td>
                  <td className="py-md font-mono text-sm tabular-nums text-muted max-sm:block max-sm:py-0">
                    <span className="font-body text-xs sm:hidden">
                      Cloud POS ·{" "}
                    </span>
                    {row.other}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-lg text-sm text-muted">
          Comparing with a specific product?{" "}
          <Link href="/petpooja-alternative" className="link-cta">
            See ViperCore next to Petpooja
          </Link>
        </p>
      </div>
    </section>
  );
}
