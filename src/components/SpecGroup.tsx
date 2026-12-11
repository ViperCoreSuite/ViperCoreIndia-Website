"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

/* One group of the spec sheet. On a wide screen it is a plain heading with
 * its rows under it. On a phone the full sheet is over four screens long, so
 * each group folds: the heading becomes a button and only the first group
 * starts open. Server-rendered closed groups are `hidden md:block`, so the
 * desktop layout never flashes. */

export function SpecGroup({
  label,
  count,
  defaultOpen,
  children,
}: {
  label: string;
  count: number;
  defaultOpen: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setWide(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setWide(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section>
      <h3 className="spec__group">
        {wide ? (
          label
        ) : (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex min-h-[44px] w-full items-center justify-between gap-md text-start uppercase tracking-[0.1em] md:pointer-events-none md:min-h-0"
          >
            <span>{label}</span>
            <span className="flex items-center gap-xs normal-case tracking-normal md:hidden">
              <span className="font-normal tabular-nums">{count}</span>
              <Plus
                size={16}
                aria-hidden
                className={"text-accent-deep transition-transform duration-short ease-out" + (open ? " rotate-45" : "")}
              />
            </span>
          </button>
        )}
      </h3>
      <div className={open ? "" : "hidden md:block"}>{children}</div>
    </section>
  );
}
