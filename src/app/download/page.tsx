"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Download,
  CheckCircle,
  Shield,
  Monitor,
  Zap,
  ArrowLeft,
  Loader2,
  AlertCircle,
  UtensilsCrossed,
  ShoppingCart,
} from "lucide-react";

// The licensing/release Worker also serves release metadata and the installer
// download (straight from R2), so the static site needs no backend of its own.
const WORKER_URL =
  process.env.NEXT_PUBLIC_WORKER_URL || "https://vipercore-worker.alstondmendonca.workers.dev";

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
    features: ["Table management", "KOT printing", "Veg/Non-Veg items", "Dine-in & Takeaway"],
  },
  {
    id: "retail",
    name: "ViperCore Retail",
    tagline: "For retail stores and grocery shops",
    icon: ShoppingCart,
    features: ["Quick checkout", "Customer names", "Compact receipts", "Inventory tracking"],
  },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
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
          speedTracker.speed = Math.round((speedTracker.bytes / elapsed) * 1000);
          speedTracker.bytes = 0;
          speedTracker.lastTime = now;
          setSpeed(speedTracker.speed);
        }
        setDownloadedBytes(transferred);
        if (release.fileSize) {
          setProgress(Math.min(100, Math.round((transferred / release.fileSize) * 100)));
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

  useEffect(() => {
    if (stage === "ready" && release) {
      // Don't auto-download — wait for user to click
    }
  }, [stage, release]);

  const appInfo = APPS.find((a) => a.id === selectedApp);

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-2xl mx-auto px-6 pt-20 pb-24">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] text-muted hover:text-charcoal transition-colors mb-12"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to ViperCore
        </Link>

        {/* App Selection */}
        {stage === "select" && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-gold/60" />
              <span className="font-mono text-[11px] text-muted uppercase tracking-[0.15em]">
                Choose your edition
              </span>
            </div>
            <h1 className="text-[clamp(1.8rem,4vw,2.5rem)] font-[900] tracking-[-0.03em] text-charcoal mb-3">
              Download ViperCore
            </h1>
            <p className="text-[16px] text-muted mb-10">
              Select the edition that fits your business.
            </p>

            <div className="grid gap-4">
              {APPS.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    onClick={() => fetchRelease(app.id)}
                    className="w-full text-left p-6 rounded-2xl border border-charcoal/10 bg-cream-light hover:border-gold/40 hover:bg-white transition-all duration-200 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-charcoal/5 group-hover:bg-gold/10 transition-colors">
                        <Icon className="w-5 h-5 text-charcoal/60 group-hover:text-gold transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-lg font-bold text-charcoal">{app.name}</h2>
                        <p className="text-[14px] text-muted mt-0.5">{app.tagline}</p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {app.features.map((f) => (
                            <span
                              key={f}
                              className="text-[11px] font-mono text-muted px-2 py-1 rounded-md border border-charcoal/8"
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-charcoal/30 group-hover:text-gold transition-colors mt-1" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Loading */}
        {stage === "loading" && (
          <div className="text-center py-20">
            <Loader2 className="w-6 h-6 text-gold animate-spin mx-auto mb-4" />
            <p className="text-[15px] text-muted">Finding the latest version...</p>
          </div>
        )}

        {/* Ready to download */}
        {stage === "ready" && release && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-gold/60" />
              <span className="font-mono text-[11px] text-muted uppercase tracking-[0.15em]">
                Ready to download
              </span>
            </div>

            <h1 className="text-[clamp(1.8rem,4vw,2.5rem)] font-[900] tracking-[-0.03em] text-charcoal mb-3">
              {appInfo?.name || "ViperCore"}
            </h1>
            <p className="text-[16px] text-muted mb-2">
              Version {release.version}
              {release.fileSize ? ` · ${formatBytes(release.fileSize)}` : ""}
            </p>
            {release.releaseNotes && (
              <p className="text-[14px] text-muted mb-6">{release.releaseNotes}</p>
            )}

            <button
              onClick={startDownload}
              className="btn btn-primary btn-lg gap-2"
            >
              <Download className="w-4 h-4" />
              Download Now
            </button>
          </div>
        )}

        {/* Downloading / Done */}
        {(stage === "downloading" || stage === "done") && release && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-gold/60" />
              <span className="font-mono text-[11px] text-muted uppercase tracking-[0.15em]">
                {stage === "done" ? "Download complete" : "Downloading"}
              </span>
            </div>

            <h1 className="text-[clamp(1.8rem,4vw,2.5rem)] font-[900] tracking-[-0.03em] text-charcoal mb-3">
              {stage === "done" ? "Your download is ready" : `Downloading ${appInfo?.name || "ViperCore"}`}
            </h1>
            <p className="text-[16px] text-muted mb-8">
              Version {release.version}
              {release.fileSize ? ` · ${formatBytes(release.fileSize)}` : ""}
            </p>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="h-1.5 bg-charcoal/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold/70 rounded-full transition-all duration-300 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 font-mono text-[12px] text-muted">
                <span>{progress}%</span>
                <span>
                  {downloadedBytes > 0 && formatBytes(downloadedBytes)}
                  {totalBytes > 0 && ` / ${formatBytes(totalBytes)}`}
                  {speed > 0 && ` · ${formatBytes(speed)}/s`}
                </span>
              </div>
            </div>

            {stage === "done" && (
              <div className="flex items-center gap-3 p-4 border border-charcoal/10 bg-cream-light mb-10 rounded-[10px]">
                <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                <div>
                  <p className="text-[14px] text-charcoal">File saved to your Downloads folder</p>
                  <p className="text-[12px] text-muted font-mono mt-0.5">{release.fileName}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Error */}
        {stage === "error" && (
          <div className="text-center py-16">
            <AlertCircle className="w-10 h-10 text-charcoal/30 mx-auto mb-4" />
            <h1 className="text-[clamp(1.5rem,5vw,1.875rem)] font-bold text-charcoal mb-3">Download unavailable</h1>
            <p className="text-[16px] text-muted mb-6">{error}</p>
            <div className="flex gap-3 justify-center">
              <Link href="/" className="btn btn-primary">Go back</Link>
              {selectedApp && (
                <button onClick={() => fetchRelease(selectedApp)} className="btn btn-secondary">
                  Try again
                </button>
              )}
            </div>
          </div>
        )}

        {/* What to expect */}
        {stage !== "select" && stage !== "loading" && stage !== "error" && (
          <div className="mt-12 pt-10 border-t border-charcoal/10">
            <h2 className="text-xl font-bold text-charcoal mb-6">What to expect</h2>
            <div className="space-y-5">
              {[
                { icon: Monitor, title: "Run the installer", desc: "Double-click the downloaded .exe file. The setup wizard will guide you through installation." },
                { icon: Shield, title: "Activate your license", desc: "On first launch, enter your activation key. ViperCore runs 100% offline after activation." },
                { icon: Zap, title: "Start billing", desc: "Set up your menu, connect a thermal printer, and you are ready to go. No internet required." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-9 h-9 flex items-center justify-center border border-charcoal/10 shrink-0 rounded-[10px] bg-cream-light">
                    <item.icon className="w-4 h-4 text-gold/60" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-charcoal">{item.title}</p>
                    <p className="text-[13px] text-muted mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System requirements */}
        {stage !== "select" && stage !== "loading" && stage !== "error" && (
          <div className="mt-10 pt-8 border-t border-charcoal/10">
            <h3 className="font-mono text-[11px] text-muted uppercase tracking-[0.15em] mb-4">System requirements</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-muted">
              <span>Windows 10 / 11</span>
              <span className="text-charcoal/20">·</span>
              <span>64-bit</span>
              <span className="text-charcoal/20">·</span>
              <span>4 GB RAM</span>
              <span className="text-charcoal/20">·</span>
              <span>200 MB disk</span>
            </div>
          </div>
        )}

        {/* Support */}
        {stage !== "loading" && stage !== "error" && (
          <div className="mt-8">
            <p className="text-[13px] text-muted">
              Need help? Contact us at{" "}
              <a href="mailto:support@viper-core.com" className="text-charcoal hover:text-gold transition-colors">
                support@viper-core.com
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
