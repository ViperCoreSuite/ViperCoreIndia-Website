import type { Config } from "tailwindcss";

/* Every value here references a token declared in ./tokens.css. Nothing is
 * defined twice. If you need a value that isn't here, add it to tokens.css
 * first and then map it — never inline a raw colour or size. (design.md)
 *
 * Note: because the colour tokens resolve to oklch() through var(), Tailwind's
 * opacity modifiers (bg-paper/50) do NOT work on them. Every alpha the design
 * needs is its own named token — `scrim`, `frost`. That is deliberate; it keeps
 * the system closed. See design.md § Exports.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    /* Replaces Tailwind's px defaults rather than extending them — mixing rem
     * and px screens silently disables the min- and max- variants.
     * Content-driven, in rem so they respect the reader's font size. */
    screens: {
      sm: "40rem",
      md: "60rem",
      lg: "75rem",
      xl: "90rem",
    },
    extend: {
      colors: {
        paper: {
          DEFAULT: "var(--color-paper)",
          2: "var(--color-paper-2)",
          3: "var(--color-paper-3)",
          sunk: "var(--color-paper-sunk)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          2: "var(--color-ink-2)",
          paper: "var(--color-ink-paper)",
          "paper-2": "var(--color-ink-paper-2)",
          body: "var(--color-ink-body)",
          muted: "var(--color-ink-muted)",
        },
        muted: "var(--color-muted)",
        rule: {
          DEFAULT: "var(--color-rule)",
          2: "var(--color-rule-2)",
          dark: "var(--color-rule-dark)",
          "dark-2": "var(--color-rule-dark-2)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          deep: "var(--color-accent-deep)",
          ink: "var(--color-accent-ink)",
        },
        focus: "var(--color-focus)",
        ok: "var(--color-ok)",
        warn: "var(--color-warn)",
        stop: "var(--color-stop)",
        scrim: "var(--color-scrim)",
        frost: "var(--color-frost)",
      },
      fontFamily: {
        display: "var(--font-display)",
        body: "var(--font-body)",
        mono: "var(--font-mono)",
      },
      fontSize: {
        xs: "var(--text-xs)",
        sm: "var(--text-sm)",
        base: "var(--text-base)",
        md: "var(--text-md)",
        lg: "var(--text-lg)",
        xl: "var(--text-xl)",
        "2xl": "var(--text-2xl)",
        "3xl": "var(--text-3xl)",
        display: "var(--text-display)",
        "display-s": "var(--text-display-s)",
        figure: "var(--text-figure)",
      },
      spacing: {
        "3xs": "var(--space-3xs)",
        "2xs": "var(--space-2xs)",
        xs: "var(--space-xs)",
        sm: "var(--space-sm)",
        md: "var(--space-md)",
        lg: "var(--space-lg)",
        xl: "var(--space-xl)",
        "2xl": "var(--space-2xl)",
        "3xl": "var(--space-3xl)",
        "4xl": "var(--space-4xl)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        input: "var(--radius-input)",
        card: "var(--radius-card)",
        frame: "var(--radius-frame)",
      },
      boxShadow: {
        whisper: "var(--shadow-whisper)",
        raised: "var(--shadow-raised)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        in: "var(--ease-in)",
        "in-out": "var(--ease-in-out)",
      },
      transitionDuration: {
        micro: "var(--dur-micro)",
        short: "var(--dur-short)",
        long: "var(--dur-long)",
      },
      zIndex: {
        base: "var(--z-base)",
        raised: "var(--z-raised)",
        dropdown: "var(--z-dropdown)",
        sticky: "var(--z-sticky)",
        modal: "var(--z-modal)",
        toast: "var(--z-toast)",
        tooltip: "var(--z-tooltip)",
      },
    },
  },
  plugins: [],
};

export default config;
