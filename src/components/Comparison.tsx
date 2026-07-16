/* A real <table>, because this is tabular data and it should say so to a screen
 * reader. The old build built it out of grid divs, which reads to assistive
 * tech as a pile of unrelated text.
 *
 * Figures are mono and tabular so the AED columns line up digit over digit.
 * The whole argument of this section is a number comparison, and proportional
 * figures make the reader do the alignment in their head.
 *
 * Below 40rem the table stops being a table: each row becomes a small stacked
 * block. A 3-column price table at 320px is a horizontal scrollbar. */

const rows = [
  {
    label: "What you pay upfront",
    viper: "AED 1,500, once",
    other: "AED 200–500 / month",
  },
  {
    label: "Year two onward",
    viper: "AED 0–200 / year",
    other: "AED 2,400–6,000 / year",
  },
  { label: "Runs offline", viper: "Always", other: "Needs a connection" },
  { label: "Where your data lives", viper: "On your PC", other: "Their servers" },
  { label: "Thermal printing", viper: "Direct USB", other: "Via cloud print" },
  { label: "If you stop paying", viper: "Keeps working", other: "Access ends" },
];

export function Comparison() {
  return (
    <section className="section--tight border-y border-rule bg-paper-2 py-3xl">
      <div className="shell">
        <h2 className="section__title">Stop renting your POS.</h2>
        <p className="section__lede">
          Cloud platforms bill you every month for as long as you use them.
          ViperCore is a licence you buy once and run on your own machine.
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
                  <td className="py-md pe-lg font-mono text-sm tabular-nums font-medium text-ink max-sm:block max-sm:py-0 max-sm:pt-2xs">
                    {row.viper}
                    <span className="sr-only">, ViperCore</span>
                  </td>
                  <td className="py-md font-mono text-sm tabular-nums text-muted max-sm:block max-sm:py-0">
                    {row.other}
                    <span className="sr-only">, typical cloud POS</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
