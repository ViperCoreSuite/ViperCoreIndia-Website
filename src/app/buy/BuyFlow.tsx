"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertCircle, Loader2, Copy, Check } from "lucide-react";
import { clsx } from "clsx";
import { usePhone } from "@/components/usePhone";

/* Self-serve signup. Same anatomy as the download gate: an ordinal rail
 * (details, authorise, your keys), the field style, and the licence
 * certificate for the result. Payment runs in Razorpay Checkout. Monthly and
 * yearly are subscriptions (7-day free trial, then a mandate); the 7-day plan
 * is a single payment of Rs 5 with no mandate. Either way, once Razorpay's
 * signature checks out the Worker issues the two keys shown at the end. */

function checkoutPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `+91${digits.slice(1)}`;
  return digits ? `+${digits}` : "";
}

const WORKER_URL =
  process.env.NEXT_PUBLIC_WORKER_URL ||
  "https://vipercore-worker.alstondmendonca.workers.dev";
const PRODUCT = "india-restaurant";

type Plan = "week" | "monthly" | "yearly";
type Stage = "details" | "paying" | "done";

const PLANS: Record<Plan, { price: string; per: string; note: string }> = {
  week: { price: "5", per: "for 7 days", note: "Paid once. No mandate, nothing charged after." },
  monthly: { price: "499", per: "a month", note: "7 days free, then billed every month." },
  yearly: { price: "4,999", per: "a year", note: "7 days free, then billed once a year. Two months free." },
};

const RAIL = [
  { n: "01", label: "Your details" },
  { n: "02", label: "Payment" },
  { n: "03", label: "Your keys" },
];

interface Keys {
  activationKey: string;
  downloadKey: string;
  trialDays: number;
  days?: number;
  plan?: Plan;
  emailed?: boolean;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void };
  }
}

function loadCheckout(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load the payment window. Check your connection and try again."));
    document.body.appendChild(s);
  });
}

async function workerPost(path: string, body: Record<string, unknown>) {
  const res = await fetch(`${WORKER_URL}/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ product: PRODUCT, ...body }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    const err = new Error(data?.message || "Something went wrong. Try again.") as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return data;
}

function KeyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-md gap-y-3xs py-xs">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="flex items-center gap-xs">
        <span className="font-mono text-sm tabular-nums text-ink">{value}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted hover:text-ink"
          aria-label={`Copy ${label.toLowerCase()}`}
        >
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        </button>
      </dd>
    </div>
  );
}

export function BuyFlow() {
  const [stage, setStage] = useState<Stage>("details");
  const [plan, setPlan] = useState<Plan>("monthly");
  const [form, setForm] = useState({ name: "", businessName: "", email: "", phone: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [unavailable, setUnavailable] = useState(false);
  const [keys, setKeys] = useState<Keys | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("plan");
    if (p === "yearly" || p === "monthly" || p === "week") setPlan(p);
  }, []);

  useEffect(() => {
    heading.current?.focus();
  }, [stage]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function start() {
    setError("");
    setBusy(true);
    try {
      const started = await workerPost("billing/start", { plan, ...form });
      const oneTime = started.oneTime === true;
      await loadCheckout();
      setStage("paying");
      const rzp = new window.Razorpay!({
        key: started.keyId,
        // The 7-day plan is one payment (an order); the others are a mandate.
        ...(oneTime
          ? { order_id: started.orderId, amount: started.amount, currency: started.currency }
          : { subscription_id: started.subscriptionId }),
        name: "ViperCore POS",
        image: "https://vipercore.in/ViperCoreLOGO-dark.png",
        description: oneTime ? "7-day plan, paid once" : `${plan === "monthly" ? "Monthly" : "Yearly"} plan, ${started.trialDays}-day free trial`,
        // Razorpay only pre-fills a number it recognises: a bare 10-digit Indian
        // mobile needs its +91, and spaces or dashes make it drop the value.
        prefill: { name: form.name, email: form.email, contact: checkoutPhone(form.phone) },
        notes: { business: form.businessName },
        theme: { color: "#1f1d1a" },
        handler: async (resp: Record<string, string>) => {
          try {
            const issued = await workerPost("billing/confirm", resp);
            setKeys(issued as Keys);
            setStage("done");
          } catch (e) {
            setError((e as Error).message);
            setStage("details");
          }
        },
        modal: {
          ondismiss: () => {
            setStage("details");
            setError(
              oneTime
                ? "The payment window was closed before you paid. Nothing was charged."
                : "The payment window was closed before the mandate was authorised. Nothing was charged."
            );
          },
        },
      });
      rzp.on("payment.failed", () => setError("The payment did not go through. Nothing was charged; try again or use another method."));
      rzp.open();
    } catch (e) {
      const err = e as Error & { status?: number };
      if (err.status === 503) setUnavailable(true);
      else setError(err.message);
      setStage("details");
    } finally {
      setBusy(false);
    }
  }

  const active = stage === "details" ? 0 : stage === "paying" ? 1 : 2;
  const phone = usePhone();

  return (
    <main className="min-h-dvh">
      <div className="shell-narrow py-3xl">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-xs text-sm text-muted transition-colors duration-micro ease-out hover:text-ink"
        >
          <ArrowLeft size={14} aria-hidden />
          Back to ViperCore
        </Link>

        <h1 className="mt-xl text-2xl text-ink">Get ViperCore</h1>

        <ol aria-label="Signup steps" className="mt-lg flex flex-wrap gap-x-lg gap-y-xs border-b border-rule pb-md">
          {RAIL.map((step, i) => (
            <li key={step.n} aria-current={i === active ? "step" : undefined} className="flex items-center gap-xs">
              <span className={clsx("font-mono text-sm tabular-nums", i === active ? "text-accent-deep" : "text-muted")}>{step.n}</span>
              <span
                className={clsx(
                  "whitespace-nowrap text-sm",
                  i === active ? "font-semibold text-ink" : i < active ? "text-muted line-through decoration-muted" : "text-muted"
                )}
              >
                {step.label}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-2xl">
          {phone && stage !== "done" && (
            <p className="mb-lg border-l-2 border-accent-deep pl-md text-sm text-ink-2">
              You can pay here on your phone. ViperCore itself installs on a Windows PC,
              so you will download it there with the keys we email you.
            </p>
          )}
          {stage !== "done" && (
            <div>
              <h2 ref={heading} tabIndex={-1} className="text-lg text-ink outline-none">
                {stage === "paying" ? (plan === "week" ? "Pay in the Razorpay window" : "Authorise the payment") : "Your details"}
              </h2>
              {plan === "week" ? (
                <p className="mt-sm max-w-[60ch] text-muted">
                  ₹5 for 7 days of the full product. You pay once, by UPI or card. There is no
                  mandate and nothing is charged afterwards; when the week ends your till turns
                  read-only until you choose monthly or yearly from inside the app. One 7-day plan
                  per customer.
                </p>
              ) : (
                <p className="mt-sm max-w-[60ch] text-muted">
                  Seven days free, then {plan === "monthly" ? "₹499 a month" : "₹4,999 a year"}. Razorpay
                  asks you to authorise a UPI Autopay or card mandate now, and takes a refundable ₹5
                  to confirm it. The plan itself is not charged until the trial ends, and you can
                  cancel before then.
                </p>
              )}

              {unavailable ? (
                <div className="mt-xl max-w-[60ch] border-t border-rule pt-lg">
                  <p className="text-ink">Online signup opens shortly.</p>
                  <p className="mt-xs text-sm text-muted">
                    Until then we set you up ourselves, trial included. Email{" "}
                    <a href="mailto:support@vipercore.in?subject=ViperCore%20trial" className="link-cta">
                      support@vipercore.in
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form
                  className="mt-xl flex flex-col gap-lg"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    start();
                  }}
                >
                  <fieldset>
                    <legend className="text-sm font-semibold text-ink">Plan</legend>
                    <div className="mt-sm grid gap-sm sm:grid-cols-3">
                      {(Object.keys(PLANS) as Plan[]).map((p) => (
                        <label
                          key={p}
                          className={clsx(
                            "flex cursor-pointer flex-col gap-3xs border p-md transition-colors duration-micro",
                            plan === p ? "border-ink" : "border-rule hover:border-muted"
                          )}
                        >
                          <span className="flex items-baseline gap-xs">
                            <input type="radio" name="plan" value={p} checked={plan === p} onChange={() => setPlan(p)} className="sr-only" />
                            <span className="font-display text-xl font-bold tabular-nums text-ink">₹{PLANS[p].price}</span>
                            <span className="text-sm text-muted">{PLANS[p].per}</span>
                          </span>
                          <span className="text-sm text-muted">{PLANS[p].note}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {(
                    [
                      ["name", "Your name", "text", "name"],
                      ["businessName", "Restaurant or cafe name", "text", "organization"],
                      ["email", "Email", "email", "email"],
                      ["phone", "Mobile number", "tel", "tel"],
                    ] as const
                  ).map(([key, label, type, auto]) => (
                    <div key={key} className="flex flex-col gap-xs">
                      <label htmlFor={`buy-${key}`} className="text-sm font-semibold text-ink">
                        {label}
                      </label>
                      <div className="field">
                        <input
                          id={`buy-${key}`}
                          type={type}
                          autoComplete={auto}
                          value={form[key]}
                          onChange={set(key)}
                          className="field__input"
                          required
                        />
                      </div>
                    </div>
                  ))}

                  {error && (
                    <p role="alert" className="flex items-start gap-xs text-sm text-ink-2">
                      <AlertCircle size={16} aria-hidden className="mt-3xs shrink-0 text-stop" />
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn btn--primary btn--lg self-start" aria-busy={busy} disabled={busy || stage === "paying"}>
                    {busy && <Loader2 size={16} aria-hidden className="animate-spin" />}
                    {busy ? "Opening Razorpay" : stage === "paying" ? "Waiting for Razorpay" : "Continue to payment"}
                  </button>
                </form>
              )}
            </div>
          )}

          {stage === "done" && keys && (
            <div>
              <h2 ref={heading} tabIndex={-1} className="text-lg text-ink outline-none">
                You&rsquo;re in. Here are your two keys.
              </h2>
              <p className="mt-sm max-w-[60ch] text-muted">
                Save both now. The download key fetches the installer; the activation key licenses the
                till on first launch.{" "}
                {keys.emailed
                  ? `We have also emailed them to ${form.email}.`
                  : "If you ever lose them, email us and we will resend them."}
              </p>
              <div className="cert mt-xl max-w-[40rem]">
                <div className="cert__inner">
                  <dl className="p-lg">
                    <KeyRow label="Download key" value={keys.downloadKey} />
                    <KeyRow label="Activation key" value={keys.activationKey} />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-md py-xs">
                      <dt className="text-sm text-muted">{keys.plan === "week" ? "Plan" : "Free trial"}</dt>
                      <dd className="font-mono text-sm tabular-nums text-ink">
                        {keys.plan === "week" ? `${keys.days ?? 7} days from activation` : `${keys.trialDays} days`}
                      </dd>
                    </div>
                  </dl>
                  <div className="p-lg pt-0">
                    {phone ? (
                      /* A phone cannot install it: point at the PC instead
                       * of offering a download that would go nowhere. */
                      <p className="border-t border-rule-2 pt-md text-sm text-ink-2">
                        Next, on your Windows PC: open{" "}
                        <span className="font-mono text-ink">vipercore.in/download</span> and
                        enter the download key. ViperCore installs on the PC, not on this phone.
                      </p>
                    ) : (
                      <Link href="/download" className="btn btn--primary btn--lg btn--block">
                        Download the installer
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
