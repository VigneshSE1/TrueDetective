import { faqs, serviceAreas, services, site, socialProfiles } from "@/lib/site";

// Public address of the website. Used for canonical links, social previews,
// the sitemap and structured data. Change it here if the domain is different.
export const siteUrl = "https://truedetective.co.in";

export const ogImage = `${siteUrl}/og-image.jpg`;

// Search phrases the site is written for (private detective / investigation agency in Chennai).
export const siteKeywords = [
  "detective agency in Chennai",
  "private detective in Chennai",
  "private investigation agency Chennai",
  "detective services Chennai",
  "investigation agency in Chennai",
  "private investigator Chennai",
  "matrimonial detective agency Chennai",
  "pre matrimonial investigation Chennai",
  "post matrimonial investigation Chennai",
  "employee background verification Chennai",
  "corporate investigation services Chennai",
  "missing person investigation Chennai",
  "surveillance services Chennai",
  "fraud investigation agency Chennai",
  "confidential investigation services Chennai",
  "discreet private investigator Chennai",
  "professional private investigation agency Chennai",
].join(", ");

// Search-focused title and description for each service page, by slug.
export const serviceSeo: Record<string, { title: string; description: string }> = {
  "pre-matrimonial-verification": {
    title: "Pre-Matrimonial Investigation in Chennai | TRUE DETECTIVE",
    description:
      "Confidential pre-matrimonial investigation in Chennai. We verify identity, age, education, employment, income, family background and character of a prospective bride or groom before you decide.",
  },
  "post-marriage-investigation": {
    title: "Post-Matrimonial Investigation in Chennai | TRUE DETECTIVE",
    description:
      "Discreet post-matrimonial investigation in Chennai. Lawful fact-finding and surveillance where a spouse's conduct, finances or undisclosed facts are a concern, with a confidential report.",
  },
  "employment-verification": {
    title: "Employee Background Verification in Chennai | TRUE DETECTIVE",
    description:
      "Employee background verification in Chennai: identity, address, education, previous employment, references and litigation checks for pre-employment screening and existing staff.",
  },
  "corporate-intelligence": {
    title: "Corporate Investigation Services in Chennai | TRUE DETECTIVE",
    description:
      "Corporate investigation services in Chennai: due diligence, fraud and misconduct enquiries, partner and vendor checks, asset verification and brand protection for businesses.",
  },
  "missing-person-tracing": {
    title: "Missing-Person Investigation Services in Chennai | TRUE DETECTIVE",
    description:
      "Missing-person investigation in Chennai: lawful, structured tracing of missing and lost-contact individuals, working alongside your family and the police.",
  },
  surveillance: {
    title: "Surveillance Services in Chennai | TRUE DETECTIVE",
    description:
      "Professional, lawful surveillance services in Chennai with documented findings, handled discreetly for individuals, families and businesses.",
  },
  "insurance-claim-investigation": {
    title: "Insurance Claim Investigation in Chennai | TRUE DETECTIVE",
    description:
      "Independent insurance claim investigation in Chennai: accident circumstances, site visits, witness enquiries and document verification.",
  },
  "undercover-operations": {
    title: "Undercover Investigation Services in Chennai | TRUE DETECTIVE",
    description:
      "Planned, lawful undercover investigations in Chennai to observe and report on workplace or business concerns that cannot be assessed openly.",
  },
  "fingerprint-handwriting-analysis": {
    title: "Handwriting & Fingerprint Analysis in Chennai | TRUE DETECTIVE",
    description:
      "Handwriting, signature and fingerprint comparison support in Chennai for disputed documents, forged signatures and anonymous letters.",
  },
  "litigation-support-fact-finding": {
    title: "Litigation Support & Fact Finding in Chennai | TRUE DETECTIVE",
    description:
      "Litigation support and fact-finding in Chennai for clients and legal professionals: evidence gathering, background of parties and case-ready organisation of findings.",
  },
};

type JsonLd = Record<string, unknown>;

/** Standard head tags for one page: title, description, canonical, social cards, optional JSON-LD. */
export function pageHead({
  title,
  description,
  path,
  jsonLd = [],
}: {
  title: string;
  description: string;
  path: string;
  jsonLd?: JsonLd[];
}) {
  const url = `${siteUrl}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((o) => ({ type: "application/ld+json", children: JSON.stringify(o) })),
  };
}

/** Business details for Google: name, address, phone, area served, social profiles. */
export const businessJsonLd: JsonLd = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${siteUrl}/#business`,
  name: site.name,
  alternateName: "True Detective",
  description:
    "Private detective agency in Chennai, Tamil Nadu: pre and post-matrimonial investigation, employee background verification, corporate investigation, surveillance, missing person tracing and more.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: ogImage,
  telephone: "+916369052140",
  email: site.emailDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 4, Haridoss Main Road, Kolathur",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600099",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "City", name: "Chennai" },
    ...serviceAreas.map((a) => ({ "@type": "Place", name: `${a}, Chennai` })),
  ],
  knowsAbout: services.map((s) => s.title),
  sameAs: Object.values(socialProfiles).filter(Boolean),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Investigation services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: `${siteUrl}/services/${s.slug}`,
      },
    })),
  },
};

/** Lets the home page FAQ appear as expandable answers in Google results. */
export const faqJsonLd: JsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function serviceJsonLd(service: { title: string; slug: string; description: string }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteUrl}/services/${service.slug}`,
    serviceType: service.title,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "State", name: "Tamil Nadu" },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path}`,
    })),
  };
}
