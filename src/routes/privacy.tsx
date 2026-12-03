import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { site } from "@/lib/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const title = "Privacy Policy | TRUE DETECTIVE, Chennai";
const description =
  "How TRUE DETECTIVE handles the information you share through this website and on WhatsApp, phone or email.";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/privacy",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]),
      ],
    }),
  component: Privacy,
});

const sections = [
  {
    heading: "What we collect",
    body: [
      "When you use the contact form, you give us your name, phone number, email address and a short description of your requirement. The form does not send this to a server. It opens WhatsApp with your message pre-filled, and you choose whether to send it.",
      "If you message, call or email us, we receive whatever you choose to share with us.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your information only to respond to your enquiry and, if you engage us, to carry out the assignment. We do not sell it or use it for advertising.",
    ],
  },
  {
    heading: "Confidentiality",
    body: [
      "Client information is handled carefully and shared only as appropriate, subject to applicable law and professional requirements. Please avoid sharing highly sensitive details on the website. Our team will discuss them with you directly and privately.",
    ],
  },
  {
    heading: "Third-party services",
    body: [
      "Messages sent through WhatsApp are handled by WhatsApp under its own privacy policy. Links to Instagram or other sites are governed by those sites' policies.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      `You can ask us to correct or delete information you have given us by contacting us at ${site.emailDisplay} or ${site.phoneDisplay}.`,
    ],
  },
  {
    heading: "Changes to this policy",
    body: ["We may update this page from time to time. The current version is always the one shown here."],
  },
];

function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How TRUE DETECTIVE treats the information you share with us."
      />
      <section className="section-y">
        <div className="container-td max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-lg leading-relaxed text-muted-foreground">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
