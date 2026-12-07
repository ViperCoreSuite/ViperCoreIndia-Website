import type { Metadata } from "next";
import { BuyFlow } from "./BuyFlow";

export const metadata: Metadata = {
  title: "Start your ViperCore trial · ₹499 a month",
  description:
    "Start a 7-day free trial of ViperCore POS for your restaurant or cafe. ₹499 a month or ₹4,999 a year after the trial, cancel any time.",
  alternates: { canonical: "/buy" },
};

export default function BuyPage() {
  return <BuyFlow />;
}
