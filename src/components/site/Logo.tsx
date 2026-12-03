import { cn } from "@/lib/utils";

/**
 * TRUE DETECTIVE logo: a navy hexagon with the "TD" monogram inside an amber
 * targeting reticle, cut by a diagonal crosshair line. Source: /logo.png (public
 * folder). The PNG is a round navy disc with transparent corners, so it works on
 * light and dark backgrounds without a separate badge.
 */
export function Logo({
  className,
  banner = false,
  nav = false,
}: {
  className?: string;
  /** The navigation-bar logo: navy hexagon on a white background, blended into the light header. */
  nav?: boolean;
  /** Use the white-hexagon banner artwork (footer) instead of the navigation-bar logo. */
  banner?: boolean;
  /** Kept for compatibility; the logo looks the same on every background. */
  bare?: boolean;
  onDark?: boolean;
}) {
  return (
    <img
      src={banner ? "/logo-banner.webp" : nav ? "/logo-nav.jpg" : "/logo.png"}
      alt="True Detective logo"
      width={600}
      height={600}
      className={cn(
        "aspect-square shrink-0 object-contain",
        // The navigation-bar logo stays still. Other logos keep their pop-in and hover tilt.
        nav
          ? "mix-blend-multiply"
          : "animate-logo-pop transition-transform duration-500 hover:scale-110 hover:rotate-6",
        className,
      )}
    />
  );
}

// Reticle geometry in the banner logo PNG's own 1110x1110 square (circle centre
// is 555,555; the artwork is very slightly taller than wide).
const drawRings = [
  { rx: 478, ry: 505, delay: 0 },
  { rx: 428, ry: 452, delay: 0.25 },
  { rx: 375, ry: 396, delay: 0.5 },
] as const;
const drawLines = [
  "M555 70V150M555 960V1040M70 555H150M960 555H1040",
  "M101 1009L1019 89",
] as const;

/**
 * Large, faded emblem for dark banners. Decorative only.
 * With `toss` (hero intro, 3 seconds): the reticle is drawn on stroke by stroke,
 * then the emblem lights up (spotlight reveal) while the drawn lines
 * dissolve into it.
 */
export function LogoWatermark({ className, toss = false }: { className?: string; toss?: boolean }) {
  if (!toss) {
    return (
      <img
        src="/logo-banner.webp"
        alt=""
        aria-hidden
        width={600}
        height={600}
        className={cn(
          "animate-breathe pointer-events-none aspect-square select-none object-contain opacity-40",
          className,
        )}
      />
    );
  }

  return (
    <div aria-hidden className={cn("pointer-events-none relative aspect-square", className)}>
      <img
        src="/logo-banner.webp"
        alt=""
        width={600}
        height={600}
        className="animate-toss absolute inset-0 size-full select-none object-contain opacity-40"
      />
      <svg
        viewBox="0 0 1110 1110"
        className="animate-lines-out absolute inset-0 size-full mix-blend-screen"
        fill="none"
        stroke="var(--accent)"
        strokeLinecap="round"
      >
        {drawRings.map((ring) => (
          <ellipse
            key={ring.rx}
            cx="555"
            cy="555"
            rx={ring.rx}
            ry={ring.ry}
            pathLength={1}
            strokeWidth={ring.rx > 450 ? 8 : 5}
            className="animate-stroke"
            style={{ animationDelay: `${ring.delay}s` }}
          />
        ))}
        {drawLines.map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            strokeWidth={7}
            className="animate-stroke"
            style={{ animationDelay: `${0.9 + i * 0.35}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

/** Styled TRUE DETECTIVE wordmark: "TRUE" in the base colour, "DETECTIVE" in the accent amber. */
export function Wordmark({
  className,
  style,
  onDark = false,
}: {
  className?: string;
  style?: React.CSSProperties;
  onDark?: boolean;
}) {
  return (
    <span
      style={style}
      className={cn(
        "font-display font-extrabold uppercase leading-none tracking-[0.18em]",
        className,
      )}
    >
      <span className={onDark ? "text-navy-foreground" : "text-foreground"}>True</span>{" "}
      <span className="text-accent">Detective</span>
    </span>
  );
}

/**
 * "Uncover the truth" lockup under the logo: amber rules either side, with the
 * words appearing one by one (`delay` is when the first word starts, in seconds).
 */
export function LogoTagline({ className, delay = 0 }: { className?: string; delay?: number }) {
  const words = ["Uncover", "the", "truth"];
  const step = 0.5;
  return (
    <p
      aria-label="Uncover the truth"
      className={cn(
        "flex items-center gap-4 font-display text-sm font-bold uppercase tracking-[0.4em] text-accent sm:text-base",
        className,
      )}
    >
      <span
        aria-hidden
        className="animate-rise h-px w-10 bg-accent/60 sm:w-16"
        style={{ animationDelay: `${delay}s` }}
      />
      <span aria-hidden className="flex gap-[0.6em]">
        {words.map((w, i) => (
          <span
            key={w}
            className="animate-word"
            style={{ animationDelay: `${delay + 0.2 + i * step}s` }}
          >
            {w}
          </span>
        ))}
      </span>
      <span
        aria-hidden
        className="animate-rise h-px w-10 bg-accent/60 sm:w-16"
        style={{ animationDelay: `${delay + 0.2 + words.length * step}s` }}
      />
    </p>
  );
}
