import { Fragment, useEffect, useRef, useState } from "react";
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
import { TestimonialsSection } from "@/components/site/Testimonials";
import { WhyUsSection } from "@/components/site/WhyUs";
import { CorporateSection, PersonalSection } from "@/components/site/InvestigationSections";
import { aboutContent, approachSteps, faqs, whatsappLink } from "@/lib/site";
import { LogoTagline, LogoWatermark, Wordmark } from "@/components/site/Logo";

import { faqJsonLd, pageHead } from "@/lib/seo";

const title = "Private Detective Agency in Chennai | Confidential Investigations";
const description =
  "Private detective agency in Chennai: confidential pre and post-matrimonial investigation, employee background checks, corporate investigation and surveillance.";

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
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden bg-navy text-navy-foreground">
        <div className="absolute top-1/2 right-[4%] -z-10 hidden -translate-y-1/2 lg:block">
          <LogoWatermark toss className="size-[30rem]" />
        </div>
        {/* tagline centred under the logo, on the same line as the buttons */}
        <div className="absolute right-[4%] bottom-[3.25rem] hidden w-[30rem] justify-center lg:flex">
          <LogoTagline delay={1.4} />
        </div>
        <div className="container-td w-full pt-8 pb-8 lg:pb-36">
          <div className="max-w-3xl">
            <Wordmark
              className="animate-rise block text-2xl sm:text-3xl lg:text-4xl"
              style={{ animationDelay: "0s" }}
              onDark
            />
            <p className="eyebrow animate-rise mt-3" style={{ animationDelay: "0.1s" }}>Private Investigation &amp; Corporate Intelligence</p>
            <h1 className="mt-4 text-[2rem] leading-[1.1] sm:text-5xl sm:leading-[1.06] lg:text-[clamp(2.6rem,6.4vh,3.6rem)]">
              {["When", "Facts", "Matter,", "We", "Investigate."].map((word, i) => (
                <Fragment key={word}>
                  {/* "Investigate." always starts the second line */}
                  {word === "Investigate." && <br />}
                  <span
                    className={`animate-word mr-[0.28em] ${word === "Investigate." ? "text-accent" : ""}`}
                    style={{ animationDelay: `${0.15 + i * 0.08}s` }}
                  >
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>
            <div
              className="animate-rise mt-8 max-w-full lg:mt-[4.5rem]"
              style={{ animationDelay: "0.4s" }}
            >
              <p className="mt-2 flex flex-wrap items-center gap-x-[0.35em] text-base font-semibold text-navy-foreground sm:text-2xl">
                {["From", "consultation", "to", "a", "trusted", "report", "in"].map((w, i) => (
                  <span key={w} className="animate-word" style={{ animationDelay: `${0.45 + i * 0.05}s` }}>
                    {w}
                  </span>
                ))}
              </p>
              <p
                className="animate-word relative mt-1 inline-block font-display text-[clamp(1.75rem,8.6vw,3rem)] leading-none font-extrabold tracking-tight text-accent sm:text-6xl lg:text-[clamp(3rem,9vh,4.5rem)]"
                style={{ animationDelay: "0.8s" }}
              >
                <span className="animate-shimmer">Three weeks or less</span>
              </p>
              <p
                className="animate-rise eyebrow mt-4 flex items-center gap-2 !text-navy-foreground"
                style={{ animationDelay: "1s" }}
              >
                <Clock className="size-4" strokeWidth={2} /> Our promise · 100% confidential
              </p>
            </div>
          </div>
          {/* buttons on the left and the logo tagline on the right share one row */}
          <div className="container-td mt-8 flex w-full flex-wrap items-center justify-between gap-6 pb-24 max-lg:!px-0 lg:mt-0 lg:absolute lg:inset-x-0 lg:bottom-10 lg:pb-0">
              <div className="animate-rise flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap" style={{ animationDelay: "0.5s" }}>
                <Button asChild variant="accent" size="xl" className="max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:px-4 max-sm:py-3 max-sm:text-center">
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
              className="border-border px-1 py-6 sm:px-6 sm:py-10 lg:border-l lg:first:border-l-0 lg:first:pl-0"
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
          {/* Full-width intro: the strapline on one line, the paragraph on two */}
          <div>
            <p className="eyebrow">{aboutContent.eyebrow}</p>
            <h2 className="mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.7rem] xl:whitespace-nowrap">
              {aboutContent.strapline}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Every assignment starts with listening. We take the time to understand your situation,
              agree on what needs to be established, and then work methodically towards accurate,
              usable answers.
            </p>
          </div>
          <div className="mt-12 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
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

            <div className="relative lg:sticky lg:top-24 lg:pl-6 lg:pb-8">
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
            title="Private Detective Services in Chennai"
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
      <TestimonialsSection />

      <ConfidentialityBanner />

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
