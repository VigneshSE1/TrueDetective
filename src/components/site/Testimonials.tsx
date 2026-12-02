import { CheckCircle2, Quote, UserRound, XCircle } from "lucide-react";
import preMatrimonialCase from "@/assets/about/slide-22.svg";
import ageClaimCase from "@/assets/about/slide-23.svg";
import pharmaCase from "@/assets/about/slide-24.svg";
import postMarriageCase from "@/assets/about/slide-25.svg";
import employerCheck from "@/assets/about/slide-26.svg";
import educationCheck from "@/assets/about/slide-27.svg";
import currentStatus from "@/assets/about/slide-28.svg";
import villageEnquiries from "@/assets/about/slide-29.svg";
import ageVerification from "@/assets/about/slide-30.svg";
import healthAffairs from "@/assets/about/slide-31.svg";
import surveillanceDays from "@/assets/about/slide-32.svg";
import godownFriday from "@/assets/about/slide-33.svg";
import discreetEnquiries from "@/assets/about/slide-34.svg";
import routineMapping from "@/assets/about/slide-35.svg";
import discreetSurveillance from "@/assets/about/slide-36.svg";
import reportHusband from "@/assets/about/slide-37.svg";
import { SectionHeading, Slideshow, useInView, type Slide } from "@/components/site/Blocks";
import { caseExamples, testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Client testimonials. Renders nothing until real ones are added in lib/site.ts. */
export function TestimonialsSection() {
  const [ref, shown] = useInView<HTMLDivElement>(0.1);

  return (
    <section id="testimonials" className="section-y scroll-mt-24">
      <div className="container-td">
        <SectionHeading
          animate
          eyebrow="Testimonials"
          title="What Our Clients Say"
          subtitle="Shared with permission. Names are shortened to protect privacy."
        />
        {testimonials.length === 0 && (
          <p className="mt-10 max-w-2xl rounded-lg border border-border bg-card p-6 text-muted-foreground">
            Client feedback is published only with the client&apos;s permission. Speak to our team
            to learn more about how we work.
          </p>
        )}
        <div ref={ref} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.quote.slice(0, 30)}
              className={cn(
                "relative flex flex-col rounded-lg border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-elegant",
                shown ? "animate-rise" : "opacity-0",
              )}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <Quote className="size-8 text-accent" strokeWidth={1.5} />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm text-accent ring-2 ring-accent/40"
                >
                  {t.name === "Client" ? (
                    <UserRound className="size-5" strokeWidth={1.7} />
                  ) : (
                    t.name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()
                  )}
                </span>
                <span className="text-sm">
                  <span className="block font-semibold text-foreground">{t.name}</span>
                  <span className="block text-muted-foreground">
                    {[t.detail, t.service].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const slide = (src: string, caption: string): Slide => ({
  src,
  caption,
  alt: `Illustration: ${caption}`,
});

// Several illustrations per case, shown as a slideshow with arrows.
const caseGalleries: Record<string, Slide[]> = {
  "pre-matrimonial": [
    slide(preMatrimonialCase, "What they claimed versus what we found"),
    slide(employerCheck, "Verifying the claimed employer"),
    slide(educationCheck, "Checking the education record"),
    slide(currentStatus, "Establishing his current status"),
  ],
  "age-claim": [
    slide(ageClaimCase, "34 claimed, 46 verified"),
    slide(villageEnquiries, "Discreet village enquiries"),
    slide(ageVerification, "Verifying the age"),
    slide(healthAffairs, "Health and personal affairs"),
  ],
  pharma: [
    slide(pharmaCase, "The company's concern and our finding"),
    slide(surveillanceDays, "Five days of surveillance"),
    slide(godownFriday, "The godown on Friday"),
    slide(discreetEnquiries, "Discreet enquiries the next day"),
  ],
  "post-marriage": [
    slide(postMarriageCase, "What the husband noticed and what we observed"),
    slide(routineMapping, "Mapping her routine"),
    slide(discreetSurveillance, "Discreet surveillance"),
    slide(reportHusband, "Report to the husband"),
  ],
};

/** Anonymised real cases: what the family was told versus what we found. */
export function CaseExamplesSection() {
  const [ref, shown] = useInView<HTMLDivElement>(0.15);
  if (caseExamples.length === 0) return null;

  return (
    <section id="cases" className="scroll-mt-24 border-y border-border bg-surface">
      <div className="container-td section-y">
        <SectionHeading
          animate
          eyebrow="From Our Cases"
          title="When the Facts Differ From the Story"
          subtitle="Real assignments, shared with details removed to protect everyone's privacy."
        />
        <div ref={ref} className="mt-12 grid gap-6">
          {caseExamples.map((c) => (
            <article
              key={c.situation}
              className={cn(
                "overflow-hidden rounded-lg border border-border bg-card shadow-sm",
                shown ? "animate-rise" : "opacity-0",
              )}
            >
              <div className="grid border-b border-border lg:grid-cols-[0.9fr_1.1fr]">
                {c.image && caseGalleries[c.image] && (
                  <Slideshow
                    slides={caseGalleries[c.image] ?? []}
                    interval={5000}
                    className="rounded-none shadow-none lg:self-start"
                  />
                )}
                <div className="flex flex-col justify-center px-7 py-8">
                  <p className="eyebrow">{c.service}</p>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{c.situation}</p>
                  {c.details?.map((d) => (
                    <p key={d} className="mt-4 text-lg leading-relaxed text-muted-foreground">
                      {d}
                    </p>
                  ))}
                </div>
              </div>
              {c.team && (
                <div className="border-b border-border px-7 py-8">
                  <p className="font-display text-sm tracking-[0.2em] text-accent uppercase">
                    The team on this case
                  </p>
                  <ul className="mt-6 grid gap-4 md:grid-cols-3">
                    {c.team.map((m, i) => (
                      <li
                        key={m.role}
                        className="rounded-lg border border-border bg-surface p-5"
                      >
                        <span className="flex size-10 items-center justify-center rounded-full bg-navy font-display text-sm text-accent ring-1 ring-accent/50">
                          {i + 1}
                        </span>
                        <p className="mt-3 font-semibold text-foreground">{m.role}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {m.focus}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {c.steps && (
                <div className="border-b border-border bg-surface px-7 py-8">
                  <p className="font-display text-sm tracking-[0.2em] text-accent uppercase">
                    How we verified it
                  </p>
                  <ol className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
                    {c.steps.map((st, i) => (
                      <li key={st.title} className="flex gap-4">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm text-accent ring-1 ring-accent/50">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-foreground">{st.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {st.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="p-7">
                  <p className="font-display text-sm tracking-[0.2em] text-muted-foreground uppercase">
                    {c.toldLabel ?? "What the family was told"}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {c.told.map((t) => (
                      <li key={t} className="flex gap-3 text-base leading-relaxed">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-navy p-7 text-navy-foreground">
                  <p className="font-display text-sm tracking-[0.2em] text-accent uppercase">
                    {c.foundLabel ?? "What we found"}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {c.found.map((f, i) => (
                      <li
                        key={f}
                        className={cn("flex gap-3 text-base leading-relaxed", shown && "animate-rise")}
                        style={{ animationDelay: `${0.5 + i * 0.4}s` }}
                      >
                        <XCircle className="mt-0.5 size-5 shrink-0 text-accent" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {c.outcome && (
                <p className="flex items-start gap-3 border-t border-border bg-card px-7 py-5 text-base font-medium text-foreground">
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-[#2f9e6a]" />
                  <span>{c.outcome}</span>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
