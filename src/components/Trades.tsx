/* The trades band, as the page's one bleed-colour block: brand gold, full
 * bleed, ink text on top (7.71:1, the only role gold may hold on a light
 * surface; design.md § The gold rule). Real information (who ViperCore is
 * for) set as one readable sentence in the display face. No conveyor belt. */

export function Trades() {
  return (
    <section
      aria-label="Businesses ViperCore is built for"
      className="bg-accent"
    >
      <div className="shell py-2xl">
        <p className="max-w-[38ch] text-balance font-display text-xl font-semibold tracking-[-0.015em] text-accent-ink">
          Built for restaurants, cafes, bakeries, food trucks, retail shops,
          ghost kitchens, cloud kitchens, and boutiques.
        </p>
      </div>
    </section>
  );
}
