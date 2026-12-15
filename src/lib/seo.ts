import { faqs, serviceAreas, services, site, socialProfiles } from "@/lib/site";

// Public address of the website. Used for canonical links, social previews,
// the sitemap and structured data. Change it here if the domain is different.
export const siteUrl = "https://www.truedetective.co.in";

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
// `h1` is the on-page heading when it should differ from the (shorter) search title.
export const serviceSeo: Record<
  string,
  { title: string; description: string; h1?: string; scopeH2?: string }
> = {
  "pre-matrimonial-verification": {
    title: "Pre-Matrimonial Investigation | Chennai, Coimbatore, Madurai",
    scopeH2: "What our pre-matrimonial investigation in Chennai includes",
    h1: "Pre-Matrimonial Investigation in Chennai, Coimbatore & Madurai",
    description:
      "Confidential pre-matrimonial investigation from Chennai, serving Coimbatore and Madurai: we verify age, education, job, income and family background.",
  },
  "post-marriage-investigation": {
    title: "Post-Matrimonial Investigation | Chennai, Coimbatore, Madurai",
    scopeH2: "What our post-matrimonial investigation includes",
    h1: "Post-Matrimonial Investigation in Chennai, Coimbatore & Madurai",
    description:
      "Discreet post-matrimonial investigation from Chennai, serving Coimbatore and Madurai: lawful fact-finding on a spouse's conduct, with a confidential report.",
  },
  "employment-verification": {
    title: "Employee Background Check | Chennai, Coimbatore, Madurai",
    scopeH2: "What our employee background verification in Chennai includes",
    h1: "Employee Background Verification in Chennai, Coimbatore & Madurai",
    description:
      "Employee background verification from Chennai, serving Coimbatore and Madurai: identity, address, education, past jobs, references and litigation checks.",
  },
  "corporate-intelligence": {
    title: "Corporate Investigation | Chennai, Coimbatore, Madurai",
    scopeH2: "What our corporate investigation services in Chennai include",
    h1: "Corporate Investigation Services in Chennai, Coimbatore & Madurai",
    description:
      "Corporate investigation from Chennai, serving Coimbatore and Madurai: due diligence, fraud and misconduct enquiries, vendor checks and asset verification.",
  },
  "missing-person-tracing": {
    title: "Missing Person Investigation | Chennai, Coimbatore, Madurai",
    scopeH2: "What our missing person investigation in Chennai includes",
    h1: "Missing-Person Investigation in Chennai, Coimbatore & Madurai",
    description:
      "Missing-person investigation from Chennai, serving Coimbatore and Madurai: lawful, structured tracing of missing and lost-contact people, with the police.",
  },
  surveillance: {
    title: "Surveillance Services | Chennai, Coimbatore, Madurai",
    scopeH2: "What our surveillance services in Chennai include",
    h1: "Surveillance Services in Chennai, Coimbatore & Madurai",
    description:
      "Lawful surveillance services from Chennai, serving Coimbatore and Madurai, with documented findings handled discreetly for individuals, families and businesses.",
  },
  "insurance-claim-investigation": {
    title: "Insurance Claim Investigation in Chennai | TRUE DETECTIVE",
    scopeH2: "What our insurance claim investigation in Chennai includes",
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
      "Litigation support and fact-finding in Chennai for clients and lawyers: evidence gathering, background of parties and case-ready findings.",
  },
  "hidden-device-detection": {
    title: "Hidden Camera & Bug Detection in Chennai | TRUE DETECTIVE",
    scopeH2: "What our hidden camera detection in Chennai includes",
    description:
      "Hidden camera and listening device detection: inspection of offices, homes and vehicles for concealed cameras, bugs and trackers.",
  },
  "online-research-digital-presence": {
    title: "Online Background Research | TRUE DETECTIVE",
    description:
      "Online background research: public profiles, news and records on a person or company, checked against what you have been told.",
  },
  "debt-loan-exposure-verification": {
    title: "Debt & Loan Verification | TRUE DETECTIVE",
    description:
      "Debt and loan verification: lawful checks on a person's or business's borrowing, charges and unpaid dues before you lend or deal.",
  },
  "money-fraud-unpaid-loan-tracing": {
    title: "Financial Fraud Investigation in Tamil Nadu | TRUE DETECTIVE",
    scopeH2: "What our financial fraud investigation in Tamil Nadu includes",
    description:
      "Financial fraud and unpaid loan investigation: tracing the person, the money trail and assets, within the law, for you and your lawyer.",
  },
};

type JsonLd = Record<string, unknown>;

/** Standard head tags for one page: title, description, canonical, social cards, optional JSON-LD. */
export function pageHead({
  title,
  description,
  path,
  jsonLd = [],
  alternates = [],
  ogType = "website",
}: {
  title: string;
  description: string;
  path: string;
  jsonLd?: JsonLd[];
  /** Language versions of this page (hreflang). Include the page itself. */
  alternates?: { hreflang: string; path: string }[];
  ogType?: "website" | "article";
}) {
  const url = `${siteUrl}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: ogType },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: url },
      ...alternates.map((a) => ({
        rel: "alternate",
        hrefLang: a.hreflang,
        href: `${siteUrl}${a.path}`,
      })),
    ],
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
    "Private detective agency in Chennai, Tamil Nadu: matrimonial investigation, employee background checks, corporate investigation, surveillance and missing person tracing.",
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
    { "@type": "City", name: "Coimbatore" },
    { "@type": "City", name: "Madurai" },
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

export function serviceJsonLd(service: {
  title: string;
  slug: string;
  description: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteUrl}/services/${service.slug}`,
    serviceType: service.title,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: [
      { "@type": "City", name: "Chennai" },
      { "@type": "City", name: "Coimbatore" },
      { "@type": "City", name: "Madurai" },
      { "@type": "State", name: "Tamil Nadu" },
    ],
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

/** FAQ rich results for any page with its own questions. */
export function faqPageJsonLd(items: { q: string; a: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A service delivered to a place (city or district page), by our business. */
export function placeServiceJsonLd({
  name,
  path,
  description,
  place,
  placeType = "City",
}: {
  name: string;
  path: string;
  description: string;
  place: string;
  placeType?: "City" | "AdministrativeArea";
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteUrl}${path}`,
    serviceType: "Private investigation",
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": placeType, name: place },
  };
}

/** Blog post markup. */
export function articleJsonLd(post: {
  title: string;
  description: string;
  slug: string;
  published: string;
  updated?: string;
}): JsonLd {
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    image: ogImage,
    author: { "@id": `${siteUrl}/#business` },
    publisher: { "@id": `${siteUrl}/#business` },
  };
}
