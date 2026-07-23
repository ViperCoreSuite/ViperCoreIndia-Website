import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/* Long Document · the shared shell for /privacy and /terms.
 * Built once so the two can't drift apart. They are the same document type
 * and should read as the same document type. See design.md § Macrostructure. */

interface LegalDocProps {
  title: string;
  updated: string;
  children: ReactNode;
}

export function LegalDoc({ title, updated, children }: LegalDocProps) {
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

        <header className="mt-xl border-b border-rule pb-lg">
          <h1 className="text-xl text-ink">{title}</h1>
          {/* the label is prose; only the date is a machine-read value */}
          <p className="mt-xs text-sm text-muted">
            Last updated{" "}
            <span className="font-mono tabular-nums">{updated}</span>
          </p>
        </header>

        <div className="legal mt-xl">{children}</div>

        <p className="mt-3xl border-t border-rule pt-lg text-sm text-muted">
          Questions about this document? Email{" "}
          <a href="mailto:alstondmendonca@gmail.com" className="link-cta">
            alstondmendonca@gmail.com
          </a>
        </p>
      </div>
    </main>
  );
}
