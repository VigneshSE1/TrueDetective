import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { tnDistricts, tnViewBox } from "@/lib/tn-districts";
import { districtPath } from "@/lib/locations";
import { cn } from "@/lib/utils";

const HQ = "Chennai";

// Districts ordered north to south, used to stagger the intro and for the tour.
const northToSouth = [...tnDistricts].sort((a, b) => a.y - b.y).map((d) => d.name);
const INTRO_STEP = 0.055; // seconds between districts
const INTRO_END = northToSouth.length * INTRO_STEP + 0.8;

/**
 * Interactive map of all Tamil Nadu districts, with a matching list. Hovering or
 * focusing a district in either one highlights it in both. Chennai (our base) is
 * shown in solid amber. When scrolled into view the districts drop in one by one,
 * then a highlight tours the state until the visitor points at a district.
 */
export function DistrictMap() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<string | null>(null);
  const [tour, setTour] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const active = hovered ?? tour;
  const setActive = setHovered;
  const hq = tnDistricts.find((d) => d.name === HQ);

  // Start the intro once the top of the map scrolls into the window.
  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (!el) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.85) {
        setShown(true);
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (!shown || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        setTour(northToSouth[i % northToSouth.length] ?? null);
        i += 1;
      }, 900);
    }, INTRO_END * 1000);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [shown]);

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
      <figure>
        <svg
          viewBox={tnViewBox}
          role="img"
          aria-label={`Map of Tamil Nadu showing its ${tnDistricts.length} districts`}
          className="mx-auto h-auto w-full max-w-xl"
        >
          {tnDistricts.map((d) => (
            <path
              key={d.name}
              d={d.d}
              onMouseEnter={() => setActive(d.name)}
              onMouseLeave={() => setActive(null)}
              onClick={() => navigate({ to: districtPath(d.name) as "/" })}
              className={cn(
                "cursor-pointer stroke-navy transition-[fill] duration-500",
                active === d.name || d.name === HQ ? "fill-accent" : "fill-accent/20",
                shown ? "animate-district" : "opacity-0",
              )}
              style={{ animationDelay: `${northToSouth.indexOf(d.name) * INTRO_STEP}s` }}
              strokeWidth={1.1}
              strokeLinejoin="round"
            >
              <title>{`Detective services in ${d.name} district`}</title>
            </path>
          ))}
          {tnDistricts.map((d) => (
            <text
              key={d.name}
              x={d.x}
              y={d.y}
              textAnchor="middle"
              fontSize={active === d.name ? 14 : 9.5}
              fontWeight={active === d.name || d.name === HQ ? 700 : 500}
              className={cn(
                "pointer-events-none fill-foreground select-none",
                shown ? "animate-label-in" : "opacity-0",
              )}
              style={{ animationDelay: `${northToSouth.indexOf(d.name) * INTRO_STEP + 0.35}s` }}
              stroke="#fff"
              strokeWidth={active === d.name ? 3.5 : 2.5}
              paintOrder="stroke"
            >
              {d.name}
            </text>
          ))}
          {/* ripples around Chennai, our base */}
          {shown &&
            hq &&
            [0, 1, 2].map((i) => (
              <circle
                key={i}
                cx={hq.x}
                cy={hq.y}
                r="9"
                fill="none"
                strokeWidth="2"
                className="animate-hq-ripple pointer-events-none stroke-accent"
                style={{ animationDelay: `${INTRO_END + i * 0.8}s` }}
              />
            ))}
        </svg>
        <figcaption className="mt-3 text-center text-xs text-muted-foreground">
          District boundaries ©{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-accent"
          >
            OpenStreetMap contributors
          </a>
        </figcaption>
      </figure>

      <div>
        <p className="eyebrow">All {tnDistricts.length} districts</p>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {tnDistricts.map((d) => (
            <li key={d.name}>
              <Link
                // Paths come from districtPath(); the cast only satisfies the router's types.
                to={districtPath(d.name) as "/"}
                onMouseEnter={() => setActive(d.name)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(d.name)}
                onBlur={() => setActive(null)}
                className={cn(
                  "block w-full rounded-md border px-3 py-2 text-left text-sm font-medium transition-all duration-300",
                  active === d.name
                    ? "scale-105 border-accent bg-accent text-accent-foreground shadow-elegant"
                    : "border-border bg-card text-foreground",
                )}
              >
                {d.name}
                {d.name === HQ && <span className="ml-1 text-xs opacity-70">(our base)</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
