const items = [
  "Restaurants",
  "Cafes",
  "Bakeries",
  "Food Trucks",
  "Retail",
  "Ghost Kitchens",
  "Cloud Kitchens",
  "Boutiques",
];

export function Marquee() {
  const repeated = [...items, ...items];

  return (
    <div className="py-8 border-y border-charcoal/[0.06] overflow-hidden">
      <div className="overflow-hidden">
        <div className="flex gap-8 animate-marquee w-max text-[0.85rem] font-semibold text-muted uppercase tracking-[0.1em]">
          {repeated.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
              {item}
              <span className="w-[5px] h-[5px] bg-gold rounded-full shrink-0" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
