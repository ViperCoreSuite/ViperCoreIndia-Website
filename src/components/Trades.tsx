/* The trades band, replacing the infinite scrolling marquee.
 *
 * The content is real information (who ViperCore is for) and it survives intact.
 * The conveyor belt does not: an infinite `linear` loop pulls the eye and never
 * releases it, it can't be read at speed, and `linear` easing belongs to
 * progress bars. The list is short enough to simply show.
 *
 * Marquee.tsx is left in the repo, unused. See design.md § Motion. */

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
      <div className="shell flex flex-wrap items-center gap-x-lg gap-y-sm py-lg">
        <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
          Built for
        </h2>
        <ul className="flex flex-wrap items-center gap-x-md gap-y-xs">
          {trades.map((trade, i) => (
            <li key={trade} className="flex items-center gap-x-md">
              {i > 0 && (
                <span className="h-3 w-px bg-rule" aria-hidden />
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
