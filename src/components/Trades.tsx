/* The trades band. Real information (who ViperCore is for), shown as a single
 * set line under the hero: small-caps label, middot-separated run. No conveyor
 * belt; the list is short enough to simply read. */

const trades = [
  "Restaurants",
  "Cafes",
  "Bakeries",
  "Food Trucks",
  "Retail",
  "Ghost Kitchens",
  "Cloud Kitchens",
  "Boutiques",
];

export function Trades() {
  return (
    <section
      aria-label="Businesses ViperCore is built for"
      className="border-y border-rule bg-paper-2"
    >
      <div className="shell flex flex-wrap items-baseline gap-x-lg gap-y-sm py-lg">
        <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
          Built for
        </h2>
        <ul className="flex flex-wrap items-baseline gap-x-sm gap-y-xs">
          {trades.map((trade, i) => (
            <li key={trade} className="flex items-baseline gap-x-sm">
              {i > 0 && (
                <span aria-hidden className="text-sm text-muted">
                  ·
                </span>
              )}
              <span className="whitespace-nowrap text-sm text-ink-2">
                {trade}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
