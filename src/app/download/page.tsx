"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Download,
  ArrowLeft,
  Loader2,
  AlertCircle,
  UtensilsCrossed,
  ShoppingCart,
} from "lucide-react";
import { clsx } from "clsx";

/* Hallmark · genre: editorial · macrostructure: Narrative Workflow
 * design-system: design.md · designed-as-app
 *
 * Visual layer only, twice over. The Worker call, the R2 stream reader, the
 * speed/progress maths, the blob hand-off and every stage transition below
 * are unchanged from the previous two builds; this pass re-dresses the page
 * in the Fraunces editorial system.
 *
 * Why Narrative Workflow: this page already WAS a staged process. Its state
 * machine runs select → loading → ready → downloading → done, but the old
 * design hid that, swapping one full-page panel for another with no sense of
 * position. The stage rail is the design finally admitting what the code does.
 * Its numbers are ordinal content, not eyebrows (design.md § Section heads). */

// The licensing/release Worker also serves release metadata and the installer
// download (straight from R2), so the static site needs no backend of its own.
const WORKER_URL =
  process.env.NEXT_PUBLIC_WORKER_URL ||
  "https://vipercore-worker.alstondmendonca.workers.dev";

interface ReleaseInfo {
  version: string;
  fileName: string;
  sha256: string | null;
  releaseNotes: string | null;
  fileSize: number | null;
  downloadUrl: string;
}

type Stage = "select" | "loading" | "ready" | "downloading" | "done" | "error";

const APPS = [
  {
    id: "restaurant",
    name: "ViperCore Restaurant",
    tagline: "For restaurants, cafes, and food businesses",
    icon: UtensilsCrossed,
    features: [
      "Table management",
      "KOT printing",
      "Veg/Non-Veg items",
      "Dine-in & Takeaway",
    ],
  },
  {
    id: "retail",
    name: "ViperCore Retail",
    tagline: "For retail stores and grocery shops",
    icon: ShoppingCart,
    features: [
      "Quick checkout",
      "Customer names",
      "Compact receipts",
      "Inventory tracking",
    ],
  },
];

const RAIL = [
  { n: "01", label: "Choose edition" },
  { n: "02", label: "Confirm build" },
  { n: "03", label: "Download" },
];

const EXPECT = [
  {
    title: "Run the installer",
    desc: "Double-click the downloaded .exe file. The setup wizard will guide you through installation.",
  },
  {
    title: "Activate your license",
    desc: "On first launch, enter your activation key. ViperCore runs 100% offline after activation.",
  },
  {
    title: "Start billing",
    desc: "Set up your menu, connect a thermal printer, and you are ready to go. No internet required.",
  },
];

const REQUIREMENTS = ["Windows 10 / 11", "64-bit", "4 GB RAM", "200 MB disk"];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function railIndex(stage: Stage): number {
  if (stage === "select" || stage === "loading") return 0;
  if (stage === "ready") return 1;
  return 2;
}

export default function DownloadPage() {
  const [stage, setStage] = useState<Stage>("select");
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [release, setRelease] = useState<ReleaseInfo | null>(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [downloadedBytes, setDownloadedBytes] = useState(0);
  const [totalBytes, setTotalBytes] = useState(0);
  const [speed, setSpeed] = useState(0);
  const downloadStarted = useRef(false);

  const fetchRelease = useCallback(async (appId: string) => {
    setStage("loading");
    setSelectedApp(appId);
    setError("");
    downloadStarted.current = false;

    try {
      const res = await fetch(`${WORKER_URL}/latest-release?product=${appId}`);
      const data = await res.json();
      if (data.success && data.available) {
        setRelease(data);
        setStage("ready");
      } else {
        setError(data.message || "No release available");
        setStage("error");
      }
    } catch {
      setError("Failed to connect to update server");
      setStage("error");
    }
  }, []);

  const startDownload = useCallback(async () => {
    if (!release || downloadStarted.current) return;
    downloadStarted.current = true;
    setStage("downloading");
    setTotalBytes(release.fileSize || 0);

    try {
      const response = await fetch(release.downloadUrl);
      if (!response.ok) throw new Error("Failed to download file");

      const reader = response.body?.getReader();
      if (!reader) throw new Error("ReadableStream not supported");

      const chunks: Uint8Array[] = [];
      let transferred = 0;
      const speedTracker = { bytes: 0, lastTime: Date.now(), speed: 0 };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        transferred += value.length;
        speedTracker.bytes += value.length;
        const now = Date.now();
        const elapsed = now - speedTracker.lastTime;
        if (elapsed >= 500) {
          speedTracker.speed = Math.round(
            (speedTracker.bytes / elapsed) * 1000
          );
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

      const blob = new Blob(chunks as BlobPart[]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = release.fileName || `ViperCore-${release.version}.exe`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setProgress(100);
      setStage("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Download failed");
      setStage("error");
      downloadStarted.current = false;
    }
  }, [release]);

  const appInfo = APPS.find((a) => a.id === selectedApp);
  const active = railIndex(stage);
  const showAftercare =
    stage !== "select" && stage !== "loading" && stage !== "error";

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

        {/* The stage rail: where you are in a process that has an order */}
        {stage !== "error" && (
          <ol className="mt-xl flex flex-wrap gap-x-lg gap-y-xs border-b border-rule pb-md">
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
              </li>
            ))}
          </ol>
        )}

        <div className="mt-2xl" aria-live="polite">
          {/* 01 · Choose edition */}
          {stage === "select" && (
            <div>
              <h1 className="text-xl text-ink">Download ViperCore</h1>
              <p className="mt-sm text-muted">
                Select the edition that fits your business.
              </p>

              <div className="mt-xl flex flex-col gap-md">
                {APPS.map((app) => {
                  const Icon = app.icon;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => fetchRelease(app.id)}
                      className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-md rounded-card border border-rule bg-paper-2 p-lg text-start transition-colors duration-micro ease-out hover:border-ink"
                    >
                      <Icon
                        size={20}
                        aria-hidden
                        className="mt-3xs text-muted transition-colors duration-micro ease-out group-hover:text-ink"
                      />
                      <span>
                        <span className="block font-display text-md font-bold tracking-[-0.015em] text-ink">
                          {app.name}
                        </span>
                        <span className="mt-3xs block text-sm text-muted">
                          {app.tagline}
                        </span>
                        <span className="mt-md flex flex-wrap gap-x-sm gap-y-2xs">
                          {app.features.map((f, i) => (
                            <span key={f} className="flex items-center gap-x-sm">
                              {i > 0 && (
                                <span
                                  className="h-3 w-px bg-rule"
                                  aria-hidden
                                />
                              )}
                              <span className="whitespace-nowrap text-xs text-ink-2">
                                {f}
                              </span>
                            </span>
                          ))}
                        </span>
                      </span>
                      <Download
                        size={18}
                        aria-hidden
                        className="mt-3xs text-muted transition-colors duration-micro ease-out group-hover:text-ink"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* fetching release metadata. Functional motion, so it keeps running */}
          {stage === "loading" && (
            <div className="flex items-center gap-sm py-2xl">
              <Loader2 size={18} className="animate-spin text-muted" aria-hidden />
              <p className="text-muted">Finding the latest version…</p>
            </div>
          )}

          {/* 02 · Confirm build */}
          {stage === "ready" && release && (
            <div>
              <h1 className="text-xl text-ink">
                {appInfo?.name || "ViperCore"}
              </h1>

              <dl className="mt-lg">
                <div className="flex flex-wrap items-baseline justify-between gap-x-md border-t border-rule py-sm">
                  <dt className="text-sm text-muted">Version</dt>
                  <dd className="font-mono text-sm tabular-nums text-ink">
                    {release.version}
                  </dd>
                </div>
                {release.fileSize ? (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-md border-t border-rule py-sm">
                    <dt className="text-sm text-muted">Size</dt>
                    <dd className="font-mono text-sm tabular-nums text-ink">
                      {formatBytes(release.fileSize)}
                    </dd>
                  </div>
                ) : null}
                {release.sha256 && (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-md border-t border-rule py-sm">
                    <dt className="text-sm text-muted">SHA-256</dt>
                    <dd className="break-all font-mono text-xs text-ink-2">
                      {release.sha256}
                    </dd>
                  </div>
                )}
              </dl>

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
            </div>
          )}

          {/* 03 · Download */}
          {(stage === "downloading" || stage === "done") && release && (
            <div>
              <h1 className="text-xl text-ink">
                {stage === "done"
                  ? "Your download is ready"
                  : `Downloading ${appInfo?.name || "ViperCore"}`}
              </h1>
              <p className="mt-sm font-mono text-sm tabular-nums text-muted">
                {release.version}
                {release.fileSize ? ` · ${formatBytes(release.fileSize)}` : ""}
              </p>

              {/* scaleX, not width. Width is a layout property and animating it
               * thrashes layout for every frame of a multi-megabyte download */}
              <div
                className="mt-xl h-1 overflow-hidden rounded-sm bg-paper-sunk"
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Download progress"
              >
                <div
                  className="h-full origin-left bg-accent-deep transition-transform duration-300 ease-linear"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>

              <div className="mt-xs flex justify-between font-mono text-xs tabular-nums text-muted">
                <span>{progress}%</span>
                <span>
                  {downloadedBytes > 0 && formatBytes(downloadedBytes)}
                  {totalBytes > 0 && ` / ${formatBytes(totalBytes)}`}
                  {speed > 0 && ` · ${formatBytes(speed)}/s`}
                </span>
              </div>

              {/* Silent success: the state IS the confirmation, no toast.
               * A hairline box, not a thick side-stripe (a named AI tell). */}
              {stage === "done" && (
                <div className="mt-lg rounded-card border border-rule bg-paper-2 px-md py-sm">
                  <p className="text-sm font-semibold text-accent-deep">
                    File saved to your Downloads folder
                  </p>
                  <p className="mt-3xs break-all font-mono text-xs text-muted">
                    {release.fileName}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Error */}
          {stage === "error" && (
            <div className="py-xl">
              <AlertCircle size={24} className="text-stop" aria-hidden />
              <h1 className="mt-md text-xl text-ink">Download unavailable</h1>
              <p className="mt-sm text-muted">{error}</p>
              <div className="mt-xl flex flex-wrap gap-sm">
                {selectedApp && (
                  <button
                    type="button"
                    onClick={() => fetchRelease(selectedApp)}
                    className="btn btn--primary"
                  >
                    Try again
                  </button>
                )}
                <Link href="/" className="btn btn--secondary">
                  Go back
                </Link>
              </div>
            </div>
          )}
        </div>

        {showAftercare && (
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
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">
                System requirements
              </h2>
              <ul className="mt-md flex flex-wrap gap-x-md gap-y-xs">
                {REQUIREMENTS.map((req, i) => (
                  <li key={req} className="flex items-center gap-x-md">
                    {i > 0 && <span className="h-3 w-px bg-rule" aria-hidden />}
                    <span className="whitespace-nowrap font-mono text-sm tabular-nums text-ink-2">
                      {req}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {stage !== "loading" && stage !== "error" && (
          <p className="mt-2xl text-sm text-muted">
            Need help? Contact us at{" "}
            <a href="mailto:support@viper-core.com" className="link-cta">
              support@viper-core.com
            </a>
          </p>
        )}
      </div>
    </main>
  );
}
