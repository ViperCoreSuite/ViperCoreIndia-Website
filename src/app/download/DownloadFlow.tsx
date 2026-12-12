"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Download,
  ArrowLeft,
  Loader2,
  AlertCircle,
  KeyRound,
  Check,
} from "lucide-react";
import { clsx } from "clsx";
import { usePhone } from "@/components/usePhone";

/* Hallmark · genre: editorial · macrostructure: Narrative Workflow
 * design-system: design.md · designed-as-app
 *
 * The download is gated: the app is not a free public download. A customer is
 * issued a DOWNLOAD KEY (separate from their activation key); the key itself
 * encodes which edition + version it unlocks, so there is no edition picker.
 * The worker's verify-download-key resolves the right installer and hands back
 * a keyed URL that the R2 stream reader below pulls.
 *
 * Redesigned 2026-07-21 (hallmark audit -> redesign, 3 critical / 6 major).
 * The governing change: failure is a state of the current step, never a screen
 * of its own. A rejected key used to swap the whole page out, taking the stage
 * rail, the typed key, the aftercare and the support address with it. Now the
 * rail is always on, the key survives every rejection, and the error is drawn
 * inside the step that produced it. Confirm-build is set in the system's
 * licence certificate (.cert), which is what that step actually is. */

const WORKER_URL =
  process.env.NEXT_PUBLIC_WORKER_URL ||
  "https://vipercore-worker.alstondmendonca.workers.dev";

interface ReleaseInfo {
  product: string;
  version: string;
  fileName: string;
  sha256: string | null;
  releaseNotes: string | null;
  fileSize: number | null;
  downloadUrl: string;
}

type Stage = "key" | "ready" | "downloading" | "done";

/* How the installer reached the customer's disk. "picker" is the File System
 * Access path: we streamed the bytes into a location they chose, so "saved"
 * is a fact we witnessed. "browser" means we handed the keyed URL to the
 * browser's own download manager and IT owns progress and completion — the
 * done-copy must not claim more than that. */
type SaveMode = "picker" | "browser";

interface SaveFileWritable {
  write: (chunk: BlobPart) => Promise<void>;
  close: () => Promise<void>;
  abort: () => Promise<void>;
}
type SaveFilePicker = (options: {
  suggestedName?: string;
  types?: { description: string; accept: Record<string, string[]> }[];
}) => Promise<{ createWritable: () => Promise<SaveFileWritable> }>;

const PRODUCT_NAMES: Record<string, string> = {
  restaurant: "ViperCore India Restaurant",
  retail: "ViperCore India Retail",
};

const RAIL = [
  { n: "01", label: "Enter download key" },
  { n: "02", label: "Confirm build" },
  { n: "03", label: "Download" },
];

const EXPECT = [
  {
    title: "Run the installer",
    desc: "Double-click the downloaded .exe file. The setup wizard will guide you through installation.",
  },
  {
    title: "Activate your licence",
    desc: "On first launch, enter your activation key. That is a different key from the download key you used here. ViperCore runs fully offline once it is activated.",
  },
  {
    title: "Start billing",
    desc: "Set up your menu, connect a thermal printer, and you are ready to go. No internet required.",
  },
];

const REQUIREMENTS = ["Windows 10 / 11", "64-bit", "4 GB RAM", "200 MB disk"];

/* Keys are issued as DLxxx-xxxxx-xxxxx-xxxxx-xxxxx: five groups of five, from
 * an unambiguous charset (scripts/gen-download-keys.mjs). The worker matches
 * the string exactly, so a paste carrying spaces, lowercase or missing hyphens
 * would be rejected as invalid when it is in fact the right key. Normalise it
 * here instead of blaming the customer for their clipboard. */
const KEY_LENGTH = 25;

function formatKey(raw: string): string {
  const clean = raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, KEY_LENGTH);
  return clean.match(/.{1,5}/g)?.join("-") ?? "";
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function railIndex(stage: Stage): number {
  if (stage === "key") return 0;
  if (stage === "ready") return 1;
  return 2;
}

export function DownloadFlow() {
  const [stage, setStage] = useState<Stage>("key");
  const [busy, setBusy] = useState(false);
  const [downloadKey, setDownloadKey] = useState("");
  const [release, setRelease] = useState<ReleaseInfo | null>(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [downloadedBytes, setDownloadedBytes] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [saveMode, setSaveMode] = useState<SaveMode>("browser");
  const downloadStarted = useRef(false);
  const keyInput = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const phone = usePhone();
  const [linkCopied, setLinkCopied] = useState(false);

  /* A stage change replaces everything under the rail. Without this, focus
   * falls to <body> and a keyboard or screen-reader user has to walk the page
   * from the top again to find out what happened. */
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [stage]);

  const verifyKey = useCallback(async () => {
    const key = downloadKey.trim();
    if (!key) {
      setError("Enter the download key from your purchase.");
      keyInput.current?.focus();
      return;
    }
    setBusy(true);
    setError("");
    downloadStarted.current = false;

    try {
      const res = await fetch(`${WORKER_URL}/verify-download-key`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ downloadKey: key }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.available) {
        setRelease(data);
        setStage("ready");
      } else {
        setError(data.message || "That download key was not accepted.");
        keyInput.current?.focus();
      }
    } catch {
      setError("Could not reach the download server. Check your connection and try again.");
      keyInput.current?.focus();
    } finally {
      setBusy(false);
    }
  }, [downloadKey]);

  /* The old flow buffered the whole installer into memory and only THEN fired
   * a programmatic anchor click. By that point the user's click was minutes in
   * the past, its transient activation long expired — and Chromium-family
   * browsers silently drop downloads initiated without a gesture. The page
   * still showed "Saved to your Downloads folder": a false success over a
   * no-op. (Reproduced 2026-07-21: no file, no downloads-history entry.)
   *
   * Now everything that needs the click's activation happens inside the click:
   * - Preferred: showSaveFilePicker() opens the save dialog immediately, then
   *   the response streams to disk with real progress. Completion is real.
   * - Fallback (no File System Access API): hand the keyed URL straight to the
   *   browser's download manager via an anchor — the worker already sends
   *   Content-Disposition: attachment. The browser owns progress from there. */
  const startDownload = useCallback(async () => {
    if (!release || downloadStarted.current) return;
    downloadStarted.current = true;
    setError("");
    setProgress(0);
    setDownloadedBytes(0);
    setSpeed(0);

    const picker = (window as { showSaveFilePicker?: SaveFilePicker })
      .showSaveFilePicker;

    if (!picker) {
      const a = document.createElement("a");
      a.href = release.downloadUrl;
      a.download = release.fileName || `ViperCore-${release.version}.exe`;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setSaveMode("browser");
      setStage("done");
      return;
    }

    // Must be called before any other await so the user activation from the
    // click is still alive when the dialog opens.
    let writable: SaveFileWritable;
    try {
      const handle = await picker({
        suggestedName: release.fileName || `ViperCore-${release.version}.exe`,
        types: [
          {
            description: "Windows installer",
            accept: { "application/octet-stream": [".exe"] },
          },
        ],
      });
      writable = await handle.createWritable();
    } catch (err) {
      // Cancelling the save dialog is a decision, not a failure.
      downloadStarted.current = false;
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Could not open the save dialog. Try again.");
      return;
    }

    setSaveMode("picker");
    setStage("downloading");

    try {
      const response = await fetch(release.downloadUrl);
      if (!response.ok)
        throw new Error("The download was refused. Your key may have been revoked.");

      const reader = response.body?.getReader();
      if (!reader) throw new Error("This browser cannot stream the download.");

      let transferred = 0;
      const speedTracker = { bytes: 0, lastTime: Date.now(), speed: 0 };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        await writable.write(value);
        transferred += value.length;
        speedTracker.bytes += value.length;
        const now = Date.now();
        const elapsed = now - speedTracker.lastTime;
        if (elapsed >= 500) {
          speedTracker.speed = Math.round((speedTracker.bytes / elapsed) * 1000);
          speedTracker.bytes = 0;
          speedTracker.lastTime = now;
          setSpeed(speedTracker.speed);
        }
        setDownloadedBytes(transferred);
        if (release.fileSize) {
          setProgress(
            Math.min(100, Math.round((transferred / release.fileSize) * 100))
          );
        }
      }

      await writable.close();
      setProgress(100);
      setStage("done");
    } catch (err) {
      try {
        await writable.abort();
      } catch {
        /* the stream may already be gone */
      }
      setError(err instanceof Error ? err.message : "The download failed.");
      downloadStarted.current = false;
    }
  }, [release]);

  const retryDownload = useCallback(() => {
    downloadStarted.current = false;
    startDownload();
  }, [startDownload]);

  const productName = release
    ? PRODUCT_NAMES[release.product] || "ViperCore"
    : "ViperCore";
  const active = railIndex(stage);
  const total = release?.fileSize ?? 0;
  const failedMidDownload = stage === "downloading" && Boolean(error);

  /* Phones never reach the key form: the installer is a Windows program and
   * a phone can do nothing with it. They are sent to their PC instead. */
  if (phone) {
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

          <h1 className="mt-xl text-2xl text-ink">Open this on your PC</h1>
          <p className="mt-md max-w-[60ch] text-md text-muted">
            ViperCore runs on a Windows 10 or 11 computer, so the installer is
            downloaded there, not on a phone.
          </p>

          <ol className="mt-xl border-t border-rule">
            <li className="border-b border-rule-2 py-md text-ink-2">
              On the PC that will be your till, open{" "}
              <span className="font-mono text-sm text-ink">vipercore.in/download</span>
            </li>
            <li className="border-b border-rule-2 py-md text-ink-2">
              Enter your download key. It is in the email we sent you when
              you signed up.
            </li>
            <li className="border-b border-rule-2 py-md text-ink-2">
              Run the installer and activate with your activation key.
            </li>
          </ol>

          <div className="btn-row mt-xl">
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText("https://vipercore.in/download");
                  setLinkCopied(true);
                  setTimeout(() => setLinkCopied(false), 2000);
                } catch {
                  /* clipboard refused: the address is printed above */
                }
              }}
            >
              {linkCopied ? "Link copied" : "Copy the link"}
            </button>
            <Link href="/buy" className="btn btn--secondary btn--lg">
              I don&rsquo;t have a key yet
            </Link>
          </div>

          <p className="mt-lg max-w-[60ch] text-sm text-muted">
            Can&rsquo;t find your keys? Email{" "}
            <a href="mailto:support@vipercore.in" className="link-cta">
              support@vipercore.in
            </a>{" "}
            and we will resend them.
          </p>
        </div>
      </main>
    );
  }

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

        <h1 className="mt-xl text-2xl text-ink">Download ViperCore</h1>

        {/* The spine. Ordinal content: you cannot confirm a build before the
         * key that names it, so the numbers carry information (design.md
         * § Section heads, exception two). It stays on through failure. */}
        <ol
          aria-label="Download steps"
          className="mt-lg flex flex-wrap gap-x-lg gap-y-xs border-b border-rule pb-md"
        >
          {RAIL.map((step, i) => (
            <li
              key={step.n}
              aria-current={i === active ? "step" : undefined}
              className="flex items-center gap-xs"
            >
              <span
                className={clsx(
                  "font-mono text-sm tabular-nums",
                  i === active ? "text-accent-deep" : "text-muted"
                )}
              >
                {step.n}
              </span>
              <span
                className={clsx(
                  "whitespace-nowrap text-sm",
                  i === active
                    ? "font-semibold text-ink"
                    : i < active
                      ? "text-muted line-through decoration-muted"
                      : "text-muted"
                )}
              >
                {step.label}
              </span>
              {i < active && <span className="sr-only">(done)</span>}
            </li>
          ))}
        </ol>

        {/* Announcing the step, not the panel. The old live region wrapped the
         * whole flow, so every transition re-read the heading, the label, the
         * field and the button. */}
        <p aria-live="polite" className="sr-only">
          {stage === "key" && "Step 1 of 3. Enter your download key."}
          {stage === "ready" && `Step 2 of 3. ${productName} ${release?.version ?? ""} is ready to confirm.`}
          {stage === "downloading" && "Step 3 of 3. The download is running."}
          {stage === "done" &&
            (saveMode === "picker"
              ? "The download is complete."
              : "The download was handed to your browser.")}
        </p>

        <div className="mt-2xl">
          {/* 01 · Enter download key */}
          {stage === "key" && (
            <div>
              <h2
                ref={heading}
                tabIndex={-1}
                className="text-lg text-ink outline-none"
              >
                Enter your download key
              </h2>
              <p className="mt-sm max-w-[60ch] text-muted">
                It came with your purchase, and it unlocks your edition at the
                exact build you are licensed for. Your activation key is a
                different key. You will enter that one on first launch.
              </p>

              <form
                className="mt-xl flex flex-col gap-sm"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  verifyKey();
                }}
              >
                <label
                  htmlFor="download-key"
                  className="text-sm font-semibold text-ink"
                >
                  Download key
                </label>
                <div className={clsx("field", error && "field--invalid")}>
                  <KeyRound size={18} aria-hidden className="shrink-0 text-muted" />
                  <input
                    ref={keyInput}
                    id="download-key"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                    maxLength={KEY_LENGTH + 4}
                    value={downloadKey}
                    onChange={(e) => setDownloadKey(formatKey(e.target.value))}
                    placeholder="XXXXX-XXXXX-XXXXX-XXXXX-XXXXX"
                    aria-describedby={error ? "key-error" : "key-hint"}
                    aria-invalid={error ? true : undefined}
                    className="field__input"
                  />
                </div>

                {error ? (
                  <p
                    id="key-error"
                    role="alert"
                    className="flex items-start gap-xs text-sm text-ink-2"
                  >
                    <AlertCircle
                      size={16}
                      aria-hidden
                      className="mt-3xs shrink-0 text-stop"
                    />
                    {error}
                  </p>
                ) : (
                  <p id="key-hint" className="text-sm text-muted">
                    Five groups of five characters. Paste it in any format, we
                    will tidy it up.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--primary btn--lg mt-xs self-start"
                  aria-busy={busy}
                  disabled={busy}
                >
                  {busy ? (
                    <Loader2 size={16} aria-hidden className="animate-spin" />
                  ) : (
                    <Download size={16} aria-hidden />
                  )}
                  {busy ? "Checking the key" : "Verify and continue"}
                </button>
              </form>

              <p className="mt-lg max-w-[60ch] text-ink">
                Don’t have a download key yet?{" "}
                <Link href="/buy" className="link-cta">
                  Choose a plan
                </Link>{" "}
                and your keys are shown as soon as you sign up.
              </p>

              <p className="mt-sm max-w-[60ch] text-sm text-muted">
                Can’t find your download key, or not sure which key is which?
                It’s on the page you saw after signing up and in your
                purchase email, separate from your activation key. Email{" "}
                <a href="mailto:support@vipercore.in" className="link-cta">
                  support@vipercore.in
                </a>{" "}
                and we’ll resend it.
              </p>
            </div>
          )}

          {/* 02 · Confirm build. This step is a licence certificate, so it is
           * set as one: the system's double rule, the values in mono. */}
          {stage === "ready" && release && (
            <div>
              <h2
                ref={heading}
                tabIndex={-1}
                className="text-lg text-ink outline-none"
              >
                {productName} is ready
              </h2>
              <p className="mt-sm max-w-[60ch] text-muted">
                Your key unlocks this exact build. Confirm it and the installer
                will start downloading.
              </p>

              <div className="cert mt-lg">
                <div className="cert__inner">
                  <dl>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-md border-b border-rule-2 px-md py-sm">
                      <dt className="text-sm text-muted">Edition</dt>
                      <dd className="text-sm font-semibold text-ink">
                        {productName}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-md border-b border-rule-2 px-md py-sm">
                      <dt className="text-sm text-muted">Version</dt>
                      <dd className="font-mono text-sm tabular-nums text-ink">
                        {release.version}
                      </dd>
                    </div>
                    {release.fileSize ? (
                      <div className="flex flex-wrap items-baseline justify-between gap-x-md border-b border-rule-2 px-md py-sm">
                        <dt className="text-sm text-muted">Size</dt>
                        <dd className="font-mono text-sm tabular-nums text-ink">
                          {formatBytes(release.fileSize)}
                        </dd>
                      </div>
                    ) : null}
                    <div className="flex flex-wrap items-baseline justify-between gap-x-md px-md py-sm">
                      <dt className="text-sm text-muted">File</dt>
                      <dd className="break-all font-mono text-sm text-ink">
                        {release.fileName}
                      </dd>
                    </div>
                    {release.sha256 && (
                      <div className="border-t border-rule-2 px-md py-sm">
                        <dt className="text-sm text-muted">SHA-256</dt>
                        <dd className="mt-3xs break-all font-mono text-xs text-ink-2">
                          {release.sha256}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>

              {release.releaseNotes && (
                <p className="mt-lg max-w-[60ch] text-sm text-muted">
                  {release.releaseNotes}
                </p>
              )}

              <button
                type="button"
                onClick={startDownload}
                className="btn btn--primary btn--lg mt-xl"
              >
                <Download size={16} aria-hidden />
                Download now
              </button>

              {error && (
                <p
                  role="alert"
                  className="mt-md flex items-start gap-xs text-sm text-ink-2"
                >
                  <AlertCircle
                    size={16}
                    aria-hidden
                    className="mt-3xs shrink-0 text-stop"
                  />
                  {error}
                </p>
              )}
            </div>
          )}

          {/* 03 · Download */}
          {(stage === "downloading" || stage === "done") && release && (
            <div>
              <h2
                ref={heading}
                tabIndex={-1}
                className="text-lg text-ink outline-none"
              >
                {stage === "done"
                  ? "Your download is ready"
                  : failedMidDownload
                    ? "The download stopped"
                    : `Downloading ${productName}`}
              </h2>
              <p className="mt-sm font-mono text-sm tabular-nums text-muted">
                {release.version}
                {total > 0 ? ` · ${formatBytes(total)}` : ""}
              </p>

              {failedMidDownload ? (
                <>
                  <p
                    role="alert"
                    className="mt-lg flex items-start gap-xs text-ink-2"
                  >
                    <AlertCircle
                      size={18}
                      aria-hidden
                      className="mt-3xs shrink-0 text-stop"
                    />
                    {error}
                  </p>
                  <div className="btn-row mt-xl">
                    <button
                      type="button"
                      onClick={retryDownload}
                      className="btn btn--primary"
                    >
                      Try the download again
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setRelease(null);
                        setStage("key");
                      }}
                      className="btn btn--secondary"
                    >
                      Use a different key
                    </button>
                  </div>
                </>
              ) : saveMode === "browser" && stage === "done" ? null : total > 0 ? (
                <>
                  <div
                    className="mt-xl h-1 overflow-hidden rounded-sm bg-paper-sunk"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Download progress"
                  >
                    {/* Functional motion: it carries information, so it keeps
                     * running under reduced-motion. Linear on purpose. An
                     * eased progress bar lies about the transfer rate. */}
                    <div
                      className="h-full origin-left bg-accent-deep transition-transform duration-micro ease-linear"
                      style={{ transform: `scaleX(${progress / 100})` }}
                    />
                  </div>

                  <div className="mt-xs flex flex-wrap justify-between gap-x-md font-mono text-xs tabular-nums text-muted">
                    <span>{progress}%</span>
                    <span>
                      {downloadedBytes > 0 && formatBytes(downloadedBytes)}
                      {total > 0 && ` / ${formatBytes(total)}`}
                      {/* a rate is only true while bytes are moving */}
                      {stage === "downloading" &&
                        speed > 0 &&
                        ` · ${formatBytes(speed)}/s`}
                    </span>
                  </div>
                </>
              ) : (
                /* No content-length, so there is no percentage to draw. A bar
                 * pinned at zero for the whole transfer reads as a hang; the
                 * byte counter is the honest instrument. */
                <p className="mt-xl font-mono text-sm tabular-nums text-ink-2">
                  {downloadedBytes > 0
                    ? formatBytes(downloadedBytes)
                    : "0 B"}{" "}
                  received
                  {speed > 0 && ` · ${formatBytes(speed)}/s`}
                </p>
              )}

              {stage === "done" && (
                <div className="mt-lg border-t border-rule pt-md">
                  <p className="flex items-center gap-xs text-sm font-semibold text-ok">
                    <Check size={16} aria-hidden />
                    {saveMode === "picker"
                      ? "Saved where you chose"
                      : "Handed to your browser"}
                  </p>
                  <p className="mt-3xs break-all font-mono text-xs text-muted">
                    {release.fileName}
                  </p>
                  {saveMode === "browser" && (
                    <p className="mt-3xs max-w-[60ch] text-sm text-muted">
                      Your browser is downloading the installer — watch its
                      downloads bar. If nothing appears, allow downloads for
                      this site and try again.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={retryDownload}
                    className="link-cta mt-xs min-h-11 text-sm"
                  >
                    Download it again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {stage !== "key" && (
          <>
            <section className="mt-3xl border-t border-rule pt-xl">
              <h2 className="text-md text-ink">What to expect</h2>
              <dl className="mt-md">
                {EXPECT.map((item) => (
                  <div key={item.title} className="border-t border-rule py-md">
                    <dt className="text-sm font-semibold text-ink">
                      {item.title}
                    </dt>
                    <dd className="mt-3xs max-w-[60ch] text-sm text-muted">
                      {item.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-2xl border-t border-rule pt-xl">
              <h2 className="text-md text-ink">System requirements</h2>
              <ul className="mt-md flex flex-wrap gap-x-xl gap-y-2xs">
                {REQUIREMENTS.map((req) => (
                  <li
                    key={req}
                    className="whitespace-nowrap font-mono text-sm tabular-nums text-ink-2"
                  >
                    {req}
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        <p className="mt-2xl text-sm text-muted">
          Need help? Contact us at{" "}
          <a href="mailto:support@vipercore.in" className="link-cta">
            support@vipercore.in
          </a>
        </p>
      </div>
    </main>
  );
}
