import { FadeIn } from "./FadeIn";
import { Kicker } from "./Kicker";

const bentoItems = [
  {
    title: "Three premium themes included.",
    description:
      "Cream + Charcoal. Navy + Sunburst. Forest + Cream. Switch instantly from Settings. Your POS, your aesthetic.",
    span: true,
    preview: (
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full border-[3px] border-cream" style={{ background: "#262424" }} />
        <div className="w-10 h-10 rounded-full border-[3px] border-cream" style={{ background: "#0A122A" }} />
        <div className="w-10 h-10 rounded-full border-[3px] border-cream" style={{ background: "#004643" }} />
      </div>
    ),
  },
  {
    title: "Hold & Recall Bills",
    description:
      "Pause an order, serve the next customer, resume when ready. Never lose a transaction.",
  },
  {
    title: "Table Management",
    description:
      "Assign orders to tables. Track occupied vs. available. Built for dine-in workflows. (Restaurant Edition)",
  },
  {
    title: "Inventory Tracking",
    description:
      "Track stock levels. Get low-stock alerts. Auto-deduct on sales. Optional — enable when ready.",
  },
  {
    title: "Discounts",
    description:
      "Percentage or flat-amount discounts at checkout. Full discount tracking in reports.",
  },
];

export function BentoGrid() {
  return (
    <section className="pb-28">
      <div className="container-main">
        <Kicker className="mb-8">Also included</Kicker>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {bentoItems.map((item, i) => (
            <FadeIn
              key={item.title}
              delay={i * 80}
              className={
                item.span
                  ? "md:col-span-2"
                  : ""
              }
            >
              <div
                className={`card min-h-[180px] flex flex-col justify-between ${
                  item.span ? "md:flex-row md:items-center md:gap-8" : ""
                }`}
              >
                <div>
                  <h3 className="text-base font-bold mb-1.5">{item.title}</h3>
                  <p className="text-[0.85rem] text-muted leading-[1.6]">
                    {item.description}
                  </p>
                </div>
                {item.preview && <div className="mt-4 md:mt-0">{item.preview}</div>}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
