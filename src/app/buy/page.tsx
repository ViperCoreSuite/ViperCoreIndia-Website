import type { Metadata } from "next";
import { BuyFlow } from "./BuyFlow";

export const metadata: Metadata = {
  title: "Get ViperCore · ₹5 for 7 days, or ₹499 a month",
  description:
    "Try ViperCore POS for 7 days at ₹5, paid once, or start a 7-day free trial of the ₹499 a month or ₹4,999 a year plan. Cancel any time.",
  alternates: { canonical: "/buy" },
};

export default function BuyPage() {
  return <BuyFlow />;
}
