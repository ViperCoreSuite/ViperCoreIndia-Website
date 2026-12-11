/* F3 · tabular spec sheet. 3 columns (name / value / note). Knobs this build:
 * rule density=heavy rule per group, light rule per row · columns=3 ·
 * numbers=tabular. (Previous build ran structural-weight rules on every row.)
 *
 * The `value` column is drawn from the existing copy only. No number here was
 * invented to fill a column. */

import { SpecGroup } from "./SpecGroup";

const groups = [
  {
    label: "Every edition",
    rows: [
      {
        name: "GST compliance",
        value: "CGST + SGST",
        note: "Automatic on every item. Tax breakdowns on receipts. GST-ready reports.",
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
        name: "Barcode lookup",
        value: "Built in",
        note: "Scan packaged items at the counter, or look anything up by name.",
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
    label: "For restaurants and cafés",
    rows: [
      {
        name: "Tables and running bills",
        value: "Built in",
        note: "Keep a bill open per table. Split it between guests, move it to another table, or merge two tables.",
      },
      {
        name: "Kitchen tickets (KOT)",
        value: "By station",
        note: "Kitchen and bar each get their own ticket, on their own printer if you like. Adding to a table sends only the new items.",
      },
      {
        name: "Kitchen display",
        value: "Any tablet",
        note: "Tickets on a screen in the kitchen, oldest first. Tap to mark an order started, ready and served.",
      },
      {
        name: "Waiter ordering",
        value: "Any phone",
        note: "Waiters take orders at the table on their own phones over your Wi-Fi. No app to install and no extra fee.",
      },
      {
        name: "Sizes and add-ons",
        value: "Built in",
        note: "Half and Full, Small and Large, extra toppings. Billing asks and charges the right price.",
      },
      {
        name: "Split payment and UPI QR",
        value: "No gateway fee",
        note: "Part cash, part UPI on one bill. A UPI QR for the exact amount on screen and on the printed bill, paid straight to you.",
      },
      {
        name: "QR table ordering",
        value: "Online",
        note: "Guests scan the table’s code, order from their phone and watch the order’s progress. Staff confirm every order.",
      },
      {
        name: "Delivery orders",
        value: "Built in",
        note: "Take phone orders with the address on the bill, and keep your Swiggy and Zomato partner dashboards open inside the POS.",
      },
      {
        name: "Veg / non-veg tags",
        value: "Built in",
        note: "Mark every menu item vegetarian or non-vegetarian.",
      },
    ],
  },
  {
    label: "Running the business",
    rows: [
      {
        name: "Stock and recipes",
        value: "Optional",
        note: "Track items or raw materials. A recipe takes the batter and oil out of stock with every dosa sold, and shows your food cost.",
      },
      {
        name: "Suppliers and purchases",
        value: "Optional",
        note: "Record what you buy and from whom. Stock and average cost update as goods arrive. Log wastage and stock counts.",
      },
      {
        name: "Staff roles and attendance",
        value: "5 roles",
        note: "Owner, Manager, Cashier, Captain, Kitchen. Choose what each may do. Staff clock in and out with their PIN.",
      },
      {
        name: "Cash drawer and shifts",
        value: "Built in",
        note: "Opening float, cash in and out, and a count at closing, per day or per cashier. Shortages show up the same night.",
      },
      {
        name: "Loyalty points",
        value: "Optional",
        note: "Customers earn points on every bill and spend them on the next one.",
      },
      {
        name: "Tally and Excel export",
        value: ".xml / .xlsx",
        note: "Sales, GST and refunds as a Tally import file, and any report as a spreadsheet for your accountant.",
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
          {groups.map((group, groupIndex) => (
            <SpecGroup
              key={group.label}
              label={group.label}
              count={group.rows.length}
              defaultOpen={groupIndex === 0}
            >
              <dl className="flex flex-col border-t-2 border-ink">
                {group.rows.map((row, i) => (
                  <div
                    key={row.name}
                    className={
                      "grid items-baseline gap-x-lg gap-y-2xs py-md md:grid-cols-[minmax(0,4fr)_minmax(0,2fr)_minmax(0,7fr)]" +
                      (i > 0 ? " border-t border-rule-2" : "")
                    }
                  >
                    <dt className="font-semibold text-ink">{row.name}</dt>
                    <dd className="font-mono text-sm tabular-nums text-accent-deep">
                      {row.value}
                    </dd>
                    <dd className="text-sm text-muted">{row.note}</dd>
                  </div>
                ))}
              </dl>
            </SpecGroup>
          ))}
        </div>
      </div>
    </section>
  );
}
