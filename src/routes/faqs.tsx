import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, CtaRow, ConfidentialityBanner, SectionHeading } from "@/components/site/Blocks";
import { faqs } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, pageHead } from "@/lib/seo";

const title = "Detective Services in Chennai: FAQs | TRUE DETECTIVE";
const description =
  "Answers to common questions about private detective services in Chennai: confidentiality, cost, how long investigations take, matrimonial and employee background checks, surveillance and more.";

export const Route = createFileRoute("/faqs")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/faqs",
      jsonLd: [
        faqJsonLd,
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ]),
      ],
    }),
  component: Faqs,
});

function Faqs() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Detective Services in Chennai: Your Questions Answered"
        description="Straight answers about confidentiality, cost, timelines and how our private investigations work."
      >
        <CtaRow onDark />
      </PageHero>

      <section className="section-y">
        <div className="container-td grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Common questions" title="What clients ask before they begin" />
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ConfidentialityBanner />
    </>
  );
}
