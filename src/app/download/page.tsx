import type { Metadata } from "next";
import { DownloadFlow } from "./DownloadFlow";

/* Server shell. The flow itself is a client component (it holds the stage
 * machine and the R2 stream reader), and a client component cannot export
 * metadata, so the route used to inherit the home page's title verbatim.
 * The gate is not a public download page, so it stays out of the index. */

export const metadata: Metadata = {
  title: "Download ViperCore · Enter your download key",
  description:
    "Enter the download key issued with your ViperCore purchase to download the installer for your edition.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/download" },
};

export default function DownloadPage() {
  return <DownloadFlow />;
}
