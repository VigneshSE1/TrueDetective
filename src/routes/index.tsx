import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clock,
  ShieldCheck,
  FileSearch,
  Briefcase,
  EyeOff,
  ArrowRight,
  Building2,
  Users,
  Scale,
  Network,
  CheckCircle2,
  MapPin,
  Search,
  BadgeCheck,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  SectionHeading,
  CtaRow,
  ConfidentialityBanner,
  LocationSection,
  AboutGallery,
  ServicesGrid,
} from "@/components/site/Blocks";
import { ClientsSection } from "@/components/site/Clients";
import { CaseExamplesSection, TestimonialsSection } from "@/components/site/Testimonials";
import { WhyUsSection } from "@/components/site/WhyUs";
import { CorporateSection, PersonalSection } from "@/components/site/InvestigationSections";
import { aboutContent, approachSteps, faqs, serviceAreas, whatsappLink } from "@/lib/site";
import { LogoTagline, LogoWatermark, Wordmark } from "@/components/site/Logo";

import { faqJsonLd, pageHead } from "@/lib/seo";

const title = "Private Detective Agency in Chennai | Confidential Investigations";
const description =
  "TRUE DETECTIVE is a private detective agency in Chennai offering confidential pre and post-matrimonial investigation, employee background verification, corporate investigation, surveillance and missing person tracing.";

export const Route = createFileRoute("/")({
  head: () => pageHead({ title, description, path: "/", jsonLd: [faqJsonLd] }),
  component: Home,
});

const trust = [
  {
    icon: ShieldCheck,
    title: "Confidential",
    text: "Sensitive assignments are handled with discretion.",
  },
  {
    icon: FileSearch,
    title: "Evidence-Based",
    text: "We focus on facts, verification and reliable information.",
  },
  {
    icon: Briefcase,
    title: "Professional",
    text: "Every assignment is approached systematically.",
  },
  {
    icon: EyeOff,
    title: "Discreet",
    text: "We understand the importance of confidentiality in sensitive matters.",
  },
];

const pillars = [
  { term: "Experience", text: "A decade of field work across personal, lifestyle and corporate matters." },
  { term: "Discretion", text: "Your information is handled privately and shared only as appropriate." },
  { term: "Intelligence", text: "Careful research and verification, not guesswork or assumptions." },
  { term: "Results", text: "Clear, fact-based findings you can act on with confidence." },
];

const aboutHighlights = [
  "Over 10 years of hands-on experience across personal, lifestyle and corporate assignments.",
  "Skilled in surveillance, verification, background checks and fact-finding.",
  "Clear findings and practical support, handled with confidentiality and professionalism.",
];

const objectiveSteps = [
  { icon: Search, word: "Find", text: "the facts." },
  { icon: BadgeCheck, word: "Verify", text: "the information." },
  { icon: Handshake, word: "Help", text: "our clients make informed decisions." },
];

function ObjectiveBand() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="mt-16 overflow-hidden rounded-lg bg-navy px-6 py-10 text-navy-foreground sm:px-12 sm:py-12"
    >
      <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent">
        Our objective is simple
      </p>
      <div className="relative mt-10">
        <div
          aria-hidden
          className="absolute top-7 right-[16.6%] left-[16.6%] hidden h-px bg-navy-foreground/15 md:block"
        >
          {shown && <div className="animate-draw h-full bg-accent" style={{ animationDuration: "2.2s" }} />}
        </div>
        <ol className="relative grid gap-10 md:grid-cols-3">
          {objectiveSteps.map((step, i) => (
            <li
              key={step.word}
              className={`text-center ${shown ? "animate-rise" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.7}s` }}
            >
              <span className="relative mx-auto flex size-14 items-center justify-center rounded-full bg-navy text-accent ring-2 ring-accent/60">
                {shown && (
                  <span
                    aria-hidden
                    className="animate-ping-once absolute inset-0 rounded-full ring-2 ring-accent"
                    style={{ animationDelay: `${i * 0.7 + 0.3}s` }}
                  />
                )}
                <step.icon className="size-6" strokeWidth={1.6} />
              </span>
              <p className="mt-5 font-display text-2xl text-accent sm:text-3xl">{step.word}</p>
              <p className="mt-1 text-sm text-navy-foreground/75 sm:text-base">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const audiences = [
  {
    icon: Users,
    title: "Individuals",
    text: "Discreet help with personal, matrimonial and family concerns.",
  },
  {
    icon: Building2,
    title: "Businesses",
    text: "Verification, fact-finding and intelligence for confident decisions.",
  },
  {
    icon: Scale,
    title: "Legal Professionals",
    text: "Investigation and fact-finding support for disputes and litigation.",
  },
];

// Cards appear one after another the first time the block scrolls into view.
function WhoWeServe() {
  const ref = useRef<HTMLUListElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={ref} className="mt-8 grid gap-3 sm:grid-cols-3">
      {audiences.map((a, i) => (
        <li
          key={a.title}
          className={`rounded-lg border border-border bg-card p-4 shadow-sm ${
            shown ? "animate-rise" : "opacity-0"
          }`}
          style={{ animationDelay: `${i * 0.25}s` }}
        >
          <span className="relative flex size-14 items-center justify-center rounded-full bg-navy text-accent ring-2 ring-accent/40 ring-offset-2 ring-offset-card">
            <a.icon className="size-6" strokeWidth={1.6} />
          </span>
          <h3 className="mt-4 text-base font-semibold">{a.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-navy text-navy-foreground">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
          <div className="animate-grid-move absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#8fa6e0_1px,transparent_1px),linear-gradient(to_bottom,#8fa6e0_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
          {/* footprints walking along the bottom */}
          {Array.from({ length: 9 }).map((_, i) => (
            <svg
              key={i}
              viewBox="0 0 20 34"
              className="animate-step absolute size-5 text-accent"
              style={{
                left: `${6 + i * 10}%`,
                bottom: i % 2 === 0 ? "96px" : "122px",
                transform: `rotate(${i % 2 === 0 ? 78 : 102}deg)`,
                animationDelay: `${i * 0.7}s`,
              }}
              fill="currentColor"
            >
              <ellipse cx="10" cy="11" rx="8" ry="11" />
              <ellipse cx="10" cy="28" rx="6" ry="5.5" />
            </svg>
          ))}
          {/* surveillance: a car drives across with a motorbike tailing it */}
          <div className="absolute inset-x-0 bottom-0 h-16 border-t border-navy-foreground/10 bg-navy-foreground/[0.03]">
            <div className="animate-road absolute inset-x-0 top-1/2 h-[2px] [background-image:repeating-linear-gradient(to_right,rgb(143_166_224/0.35)_0_28px,transparent_28px_56px)]" />
          </div>
          <div className="animate-ride absolute bottom-2 left-0 w-48">
            <svg viewBox="0 0 180 64" className="w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <g className="animate-bob">
                {/* body */}
                <path d="M10 48V38q0-5 6-6l28-4 14-16h50l26 16 30 6q6 2 6 8v6z" fill="#d4893a" stroke="#f3e9d8" strokeWidth="2" />
                {/* lower shade */}
                <path d="M10 44h160v4H10z" fill="#0b1a35" opacity=".35" stroke="none" />
                {/* windows */}
                <path d="M62 28l12-13h20v13z" fill="#0f2142" stroke="#f3e9d8" strokeWidth="1.5" />
                <path d="M98 28V15h8l20 13z" fill="#0f2142" stroke="#f3e9d8" strokeWidth="1.5" />
                <path d="M64 27l9-10" stroke="#8fa6e0" strokeWidth="1.5" opacity=".6" />
                {/* door line, handles, mirror */}
                <path d="M96 28v17" stroke="#8a4f12" strokeWidth="1.6" />
                <path d="M84 33h8M104 33h8" stroke="#f3e9d8" strokeWidth="2" />
                <path d="M128 28l6-2 2 3z" fill="#8a4f12" stroke="none" />
                {/* lights */}
                <path d="M10 36h5v7h-5z" fill="#e5675b" stroke="none" />
                <path d="M160 36q10 0 10 5h-10z" fill="#fff4c4" stroke="#d4893a" strokeWidth="1.5" />
                <path d="M170 40l24-5v10z" fill="#fff4c4" opacity=".16" stroke="none" />
                {/* roof antenna */}
                <path d="M72 12l-4-8" stroke="#8fa6e0" strokeWidth="1.5" />
              </g>
              {[44, 140].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="48" r="15" fill="#0b1a35" />
                  <circle cx={cx} cy="48" r="13" fill="#0b1a35" stroke="#2a3a66" strokeWidth="5" />
                  <circle cx={cx} cy="48" r="8.5" stroke="#f3e9d8" strokeWidth="2" />
                  <g className="animate-wheel">
                    {[0, 72, 144].map((r) => (
                      <path key={r} d={`M${cx - 8} 48h16`} stroke="#8fa6e0" strokeWidth="1.8" transform={`rotate(${r} ${cx} 48)`} />
                    ))}
                    <circle cx={cx} cy="48" r="2.4" fill="#d4893a" />
                  </g>
                </g>
              ))}
            </svg>
          </div>
          <div
            className="animate-ride absolute bottom-1.5 left-0 w-36"
            style={{ animationDelay: "1.7s" }}
          >
            <svg viewBox="0 0 160 96" className="w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* body, rider and camera bob together on the suspension */}
              <g className="animate-bob">
                {/* exhaust */}
                <path d="M58 70L36 74l-10-2" stroke="#8fa6e0" strokeWidth="5" />
                {/* engine block */}
                <path d="M60 52h34l4 14-6 8H64l-8-10z" fill="#1d2b52" stroke="#d4893a" strokeWidth="2.5" />
                <path d="M66 58h22M66 64h22" stroke="#d4893a" strokeWidth="1.8" opacity=".7" />
                {/* swingarm and front fork */}
                <path d="M32 66l30-8" stroke="#d4893a" strokeWidth="4.5" />
                <path d="M129 66l-19-33" stroke="#e8c690" strokeWidth="4.5" />
                {/* seat and fuel tank */}
                <path d="M34 44q8-6 22-4l10-2q10-6 26-2l8 2q4 4 0 8l-8 4H44z" fill="#d4893a" stroke="#f3e9d8" strokeWidth="1.8" />
                <path d="M52 40q12-4 22-2" stroke="#f3e9d8" strokeWidth="1.5" opacity=".6" />
                {/* front fender and headlight */}
                <path d="M113 52q16-14 32 0" stroke="#d4893a" strokeWidth="4" />
                <path d="M112 36l8-4" stroke="#f3e9d8" strokeWidth="3.5" />
                <circle cx="119" cy="41" r="5.5" fill="#fff4c4" stroke="#d4893a" strokeWidth="2" />
                <path d="M124 41l30-5v10z" fill="#fff4c4" opacity=".16" stroke="none" />
                {/* rider: jacket, arms, legs, helmet */}
                <path d="M62 38l12-18" stroke="#f3e9d8" strokeWidth="9" />
                <path d="M74 24l30 10" stroke="#f3e9d8" strokeWidth="5.5" />
                <path d="M60 42l16 14 6 10" stroke="#8fa6e0" strokeWidth="7" />
                <path d="M82 66l8 0" stroke="#d4893a" strokeWidth="5" />
                <circle cx="78" cy="14" r="9.5" fill="#d4893a" stroke="#f3e9d8" strokeWidth="2" />
                <path d="M80 11h9a3 3 0 0 1 0 6h-9z" fill="#0b1a35" />
                <circle cx="71" cy="8" r="2.6" fill="#e5675b" className="animate-blink" />
              </g>
              {/* wheels */}
              {[32, 129].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="68" r="20" fill="#0b1a35" stroke="#2a3a66" strokeWidth="6" />
                  <circle cx={cx} cy="68" r="15" stroke="#d4893a" strokeWidth="2.5" />
                  <g className="animate-wheel">
                    {[0, 60, 120].map((r) => (
                      <path key={r} d={`M${cx - 14} 68h28`} stroke="#8fa6e0" strokeWidth="1.8" transform={`rotate(${r} ${cx} 68)`} />
                    ))}
                    <circle cx={cx} cy="68" r="3.5" fill="#d4893a" />
                  </g>
                </g>
              ))}
            </svg>
          </div>
          {/* magnifying glass gliding across, as if searching */}
          <svg
            viewBox="0 0 120 120"
            className="animate-search absolute bottom-[14%] left-0 size-24 text-accent opacity-30"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
          >
            <circle cx="50" cy="50" r="34" />
            <path d="M75 75L108 108" strokeWidth="11" />
            <path d="M32 40a22 22 0 0 1 16-14" strokeWidth="4" opacity=".7" />
          </svg>
          <div className="animate-drift absolute -top-10 -left-24 size-96 rounded-full bg-accent/15 blur-3xl" />
          <div className="animate-drift-slow absolute -right-10 bottom-0 size-[28rem] rounded-full bg-[#2c4a8a]/30 blur-3xl" />
          {[
            { left: "8%", delay: "0s" },
            { left: "22%", delay: "3s" },
            { left: "38%", delay: "6s" },
            { left: "55%", delay: "1.5s" },
            { left: "68%", delay: "4.5s" },
            { left: "82%", delay: "7.5s" },
            { left: "93%", delay: "2.5s" },
          ].map((p) => (
            <span
              key={p.left}
              className="animate-particle absolute bottom-6 size-1.5 rounded-full bg-accent"
              style={{ left: p.left, animationDelay: p.delay }}
            />
          ))}
        </div>
        <div className="absolute top-1/2 right-[4%] -z-10 hidden -translate-y-1/2 flex-col items-center lg:flex">
          <LogoWatermark toss className="size-[30rem]" />
          <LogoTagline className="-mt-4" delay={1.4} />
        </div>
        <div className="container-td w-full pt-8 pb-24">
          <div className="max-w-3xl">
            <Wordmark
              className="animate-rise block text-2xl sm:text-3xl lg:text-4xl"
              style={{ animationDelay: "0.1s" }}
              onDark
            />
            <p className="eyebrow animate-rise mt-3" style={{ animationDelay: "0.5s" }}>Private Investigation &amp; Corporate Intelligence</p>
            <h1 className="mt-4 text-4xl leading-[1.06] sm:text-5xl lg:text-[clamp(2.6rem,6.4vh,3.6rem)]">
              {["When", "Facts", "Matter,", "We", "Investigate."].map((word, i) => (
                <span
                  key={word}
                  className={`animate-word mr-[0.28em] ${word === "Investigate." ? "text-accent" : ""}`}
                  style={{ animationDelay: `${0.8 + i * 0.16}s` }}
                >
                  {word}
                </span>
              ))}
            </h1>
            <div
              className="animate-rise animate-usp-glow mt-5 inline-block max-w-full rounded-2xl border border-accent/60 bg-gradient-to-br from-accent/20 via-accent/5 to-transparent px-6 py-4 sm:px-8"
              style={{ animationDelay: "1.6s" }}
            >
              <p className="eyebrow flex items-center gap-2">
                <Clock className="size-4" strokeWidth={2} /> Our promise · 100% confidential
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-x-[0.35em] text-xl font-semibold text-navy-foreground sm:text-2xl">
                {["From", "consultation", "to", "a", "trusted", "report", "in"].map((w, i) => (
                  <span key={w} className="animate-word" style={{ animationDelay: `${1.9 + i * 0.15}s` }}>
                    {w}
                  </span>
                ))}
              </p>
              <p
                className="animate-word relative mt-1 inline-block font-display text-5xl leading-none font-extrabold tracking-tight text-accent sm:text-6xl lg:text-[clamp(3rem,9vh,4.5rem)]"
                style={{ animationDelay: "3s" }}
              >
                3 weeks or less
                <span
                  aria-hidden
                  className="animate-draw absolute -bottom-2 left-0 h-1 w-full origin-left rounded-full bg-accent"
                  style={{ animationDelay: "3.6s", animationDuration: "1.1s" }}
                />
              </p>
              <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-medium text-navy-foreground/90">
                {["Consultation", "Investigation work steps", "Trusted report"].map((t, i) => (
                  <li
                    key={t}
                    className="animate-rise flex items-center gap-2"
                    style={{ animationDelay: `${3.9 + i * 0.3}s` }}
                  >
                    {i > 0 && <ArrowRight className="size-4 text-accent" />}
                    <span className="flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1">
                      <span className="font-display text-xs text-accent">{i + 1}</span>
                      {t}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="animate-rise mt-6 flex flex-wrap gap-3" style={{ animationDelay: "4.5s" }}>
              <Button asChild variant="accent" size="xl" className="btn-shine">
                <Link to="/contact">Request a Confidential Consultation</Link>
              </Button>
              <Button asChild variant="onDark" size="xl">
                <Link to="/services">
                  Explore Our Services <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust indicators */}
      <section className="border-b border-border bg-card">
        <div className="container-td grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <div
              key={t.title}
              className="border-border px-1 py-10 sm:px-6 lg:border-l lg:first:border-l-0 lg:first:pl-0"
            >
              <t.icon className="size-5 text-accent" />
              <h3 className="mt-5 text-base font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="section-y">
        <div className="container-td">
          <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeading eyebrow={aboutContent.eyebrow} title={aboutContent.strapline} />
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Every assignment starts with listening. We take the time to understand your
                situation, agree on what needs to be established, and then work methodically
                towards accurate, usable answers.
              </p>
              <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {pillars.map((p) => (
                  <div key={p.term} className="rule-accent">
                    <dt className="font-display text-base font-semibold text-foreground">
                      {p.term}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {p.text}
                    </dd>
                  </div>
                ))}
              </dl>
              <WhoWeServe />
              <ul className="mt-8 space-y-3">
                {aboutHighlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed sm:text-base">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button asChild variant="navy" size="xl">
                  <Link to="/contact">Talk to Our Team Confidentially</Link>
                </Button>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-foreground hover:text-accent"
                >
                  More about us
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="relative lg:pl-6 lg:pb-8">
              <div
                aria-hidden
                className="absolute inset-y-6 right-[-14px] left-10 hidden rounded-lg border-2 border-accent/50 lg:block"
              />
              <div className="relative">
                <AboutGallery className="relative" />
                <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-navy-foreground backdrop-blur">
                  <MapPin className="size-3.5 text-accent" /> Tamil Nadu
                </span>
              </div>
            </div>
          </div>

          <ObjectiveBand />
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-border bg-surface">
        <div className="container-td section-y">
          <SectionHeading
            eyebrow="Services"
            title="Our Investigation Services"
            subtitle="Professional investigation and intelligence solutions for personal, legal and corporate requirements."
          />
          <div className="mt-14">
            <ServicesGrid />
          </div>
        </div>
      </section>

      {/* Corporate */}
      <CorporateSection />

      {/* Individuals */}
      <PersonalSection />

      {/* Approach */}
      <section className="bg-navy text-navy-foreground">
        <div className="container-td section-y">
          <SectionHeading
            eyebrow="Our Approach"
            title="A Structured Approach to Investigation"
            onDark
          />
          <ol className="mt-14 grid gap-px bg-navy-foreground/10 lg:grid-cols-5">
            {approachSteps.map((s) => (
              <li key={s.number} className="bg-navy p-7">
                <span className="font-display text-sm tracking-[0.2em] text-accent">
                  {s.number}
                </span>
                <h3 className="mt-4 text-lg text-navy-foreground">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-foreground/60">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why */}
      <WhyUsSection />

      {/* Who we serve */}
      <ClientsSection />
      <CaseExamplesSection />
      <TestimonialsSection />

      <ConfidentialityBanner />

      {/* Areas we serve */}
      <section className="border-y border-border bg-surface">
        <div className="container-td py-14">
          <p className="eyebrow">Private detective agency in Chennai</p>
          <h2 className="mt-3 text-2xl sm:text-3xl">Investigation services across Chennai</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {serviceAreas.map((a) => (
              <li key={a}>
                <Link
                  to="/areas"
                  className="inline-flex rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  {a}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/matrimonial-investigation"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase hover:text-accent"
          >
            Matrimonial investigation in Chennai
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y">
        <div className="container-td grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="FAQ" title="Questions Clients Often Ask" />
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <LocationSection />

      {/* Final CTA */}
      <section className="section-y">
        <div className="container-td text-center">
          <SectionHeading
            align="center"
            eyebrow="Get in touch"
            title="Let's Discuss Your Requirement Confidentially"
            subtitle="Tell us briefly about your requirement and our team will contact you to discuss the appropriate next steps."
          />
          <div className="mt-10 flex justify-center">
            <CtaRow />
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Prefer messaging?{" "}
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="underline">
              Chat with us on WhatsApp
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
