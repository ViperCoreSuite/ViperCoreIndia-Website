import Image from "next/image";
import { clsx } from "clsx";
import { FrameClip } from "./FrameClip";

/* The only image treatment on the site: a real capture, a hairline, a caption.
 *
 * No fake title bar, no traffic-light dots, no phone bezel. The reader's screen
 * already has chrome; redrawing it is the most reliable AI tell there is, and
 * the old build shipped four of them (MockBillingUI et al., complete with a
 * fake "Terminal 01" status pill). See design.md § Imagery.
 *
 * Until a real capture lands, the frame renders a labelled placeholder naming
 * the exact file it wants. A placeholder ships as a placeholder.
 *
 * `clip` renders a muted looping capture instead of a still. One slot on the
 * whole site earns this (billing, whose claim is speed); the reasoning and
 * playback rules live in public/screenshots/README.md § Motion and FrameClip. */

interface FrameProps {
  /** Path under /public. When the file is absent, pass `pending`. */
  src?: string;
  alt?: string;
  caption?: string;
  /** The filename + dimensions this slot expects. Shown while `src` is unset. */
  pending?: string;
  /** A capture in motion: both encodes plus the poster still. Wins over `src`. */
  clip?: { webm: string; mp4: string; poster: string };
  width?: number;
  height?: number;
  /** True only for the LCP element. Never lazy-load the thing already on screen. */
  priority?: boolean;
  className?: string;
  /** Passed through to the figure (the hero uses it for the reveal stagger). */
  style?: React.CSSProperties;
}

export function Frame({
  src,
  alt = "",
  caption,
  pending,
  clip,
  width = 1600,
  height = 1000,
  priority = false,
  className,
  style,
}: FrameProps) {
  return (
    <figure
      className={clsx("frame", clip && "frame--motion", className)}
      style={style}
    >
      {clip ? (
        <FrameClip
          webm={clip.webm}
          mp4={clip.mp4}
          poster={clip.poster}
          width={width}
          height={height}
          label={alt}
        />
      ) : src ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes="(min-width: 60rem) 50vw, 100vw"
        />
      ) : (
        <div className="frame__placeholder">
          <p className="frame__placeholder-note">Screenshot pending</p>
          <p className="frame__placeholder-label">{pending}</p>
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
