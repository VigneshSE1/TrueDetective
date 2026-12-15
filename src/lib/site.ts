export const site = {
  name: "TRUE DETECTIVE",
  descriptor: "Private Investigation & Corporate Intelligence",
  tagline: "When Facts Matter, We Investigate.",
  whatsappNumber: "916369052140",
  phoneDisplay: "+91 63690 52140",
  emailDisplay: "enquiry@truedetective.co.in",
  addressDisplay: "No 4, Haridoss Main Road, Kolathur, Chennai 600099, Tamil Nadu, India",
  regions: ["Tamil Nadu"],
};

// Reply shown after someone sends the contact form. For an automatic reply inside
// WhatsApp itself, paste this same text into WhatsApp Business > Business tools >
// Greeting message / Away message (the website cannot send WhatsApp replies).
export const autoReplyMessage =
  "Thank you for trusting True Detective. Please send the WhatsApp message that has opened, and our team will contact you confidentially.";

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  "Hello TRUE DETECTIVE, I would like to discuss a confidential requirement.",
)}`;

// Embeddable map centred on the Chennai office area.
export const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  site.addressDisplay,
)}&z=13&output=embed`;

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "From Our Cases", to: "/cases" },
  { label: "Blog", to: "/blog" },
  { label: "Testimonials", to: "/", hash: "testimonials" },
  { label: "Contact", to: "/contact" },
] as const;

export const services = [
  {
    title: "Pre-Matrimonial Verification",
    slug: "pre-matrimonial-verification",
    icon: "matrimonial",
    description:
      "Discreet verification of a prospective partner's background, education, employment, family standing and reputation before a marriage is finalised.",
  },
  {
    title: "Post-Marriage Investigation",
    slug: "post-marriage-investigation",
    icon: "post-marriage",
    description:
      "Confidential fact-finding where there are concerns of infidelity, concealed finances or undisclosed circumstances, including evidence support for custody matters.",
  },
  {
    title: "Employment Verification",
    slug: "employment-verification",
    icon: "employment",
    description:
      "Pre-employment and post-hire checks on work history, education, credentials, references and conduct to support confident hiring decisions.",
  },
  {
    title: "Missing Person Tracing",
    slug: "missing-person-tracing",
    icon: "missing",
    description:
      "Structured, lawful search efforts using public records, enquiries and field observation to help trace missing or lost-contact individuals.",
  },
  {
    title: "Surveillance",
    slug: "surveillance",
    icon: "surveillance",
    description:
      "Professional observation assignments with documented findings, conducted within applicable laws and ethical boundaries.",
  },
  {
    title: "Insurance Claim Investigation",
    slug: "insurance-claim-investigation",
    icon: "insurance",
    description:
      "Independent fact verification of claims, including accident circumstances, to support fair settlement or to question doubtful claims.",
  },
  {
    title: "Undercover Operations",
    slug: "undercover-operations",
    icon: "undercover",
    description:
      "Carefully planned, lawful discreet assignments to observe and report on workplace or business concerns that cannot be assessed openly.",
  },
  {
    title: "Fingerprint & Handwriting Analysis",
    slug: "fingerprint-handwriting-analysis",
    icon: "fingerprint",
    description:
      "Comparison of handwriting, signatures and fingerprints against disputed documents to support questions of authenticity.",
  },
  {
    title: "Corporate Intelligence",
    slug: "corporate-intelligence",
    icon: "network",
    description:
      "Information gathering and analysis designed to help organizations understand potential risks, relationships and business environments.",
  },
  {
    title: "Litigation Support & Fact Finding",
    slug: "litigation-support-fact-finding",
    icon: "legal",
    description:
      "Investigation and fact-finding support for clients and legal professionals dealing with disputes and litigation.",
  },
  {
    title: "Hidden Device & Eavesdropping Detection",
    slug: "hidden-device-detection",
    icon: "sweep",
    description:
      "Inspection of rooms, offices and vehicles for concealed cameras, listening devices and trackers, with a written account of what was found.",
  },
  {
    title: "Online Research & Digital Presence Review",
    slug: "online-research-digital-presence",
    icon: "digital",
    description:
      "Structured research on publicly available online information to build a clear picture of a person's or company's digital presence.",
  },
  {
    title: "Debt & Loan Exposure Verification",
    slug: "debt-loan-exposure-verification",
    icon: "credit",
    description:
      "Lawful checks on the borrowing, charges and unpaid dues of a person or business, so you know what they owe before you lend, buy or partner.",
  },
  {
    title: "Money Fraud & Unpaid Loan Tracing",
    slug: "money-fraud-unpaid-loan-tracing",
    icon: "fraud",
    description:
      "Fact-finding where money has been lost to deception or a borrower has stopped paying: tracing the person, the trail and the assets, within the law.",
  },
];

export const approachSteps = [
  {
    number: "01",
    title: "Understand",
    description: "We understand the client's concerns, objectives and available information.",
  },
  {
    number: "02",
    title: "Assess",
    description: "We assess the nature and scope of the requirement.",
  },
  {
    number: "03",
    title: "Investigate",
    description:
      "Appropriate investigation, verification, surveillance and enquiry methods are considered.",
  },
  {
    number: "04",
    title: "Verify",
    description: "Relevant information is cross-checked and analysed.",
  },
  {
    number: "05",
    title: "Report",
    description: "Findings are presented clearly and confidentially to the client.",
  },
];

export const faqs = [
  {
    q: "Are investigations confidential?",
    a: "Yes. Confidentiality and discretion are fundamental to our approach, subject to applicable legal requirements.",
  },
  {
    q: "What locations do you cover?",
    a: "We primarily serve clients across Tamil Nadu. Assignments in other locations may be considered depending on the requirement.",
  },
  {
    q: "Do you provide corporate investigations?",
    a: "Yes. We provide corporate intelligence, employment verification, undercover operations, insurance claim investigation and litigation support, along with fraud-related fact finding as part of corporate intelligence.",
  },
  {
    q: "Do you handle matrimonial investigations?",
    a: "Yes. We provide discreet matrimonial and personal investigation services.",
  },
  {
    q: "Do you provide litigation support?",
    a: "We provide fact-finding and investigation support for legal and litigation-related requirements, subject to applicable laws.",
  },
  {
    q: "Can you help trace a missing person?",
    a: "Yes. We carry out lawful, structured searches for missing or lost-contact individuals, working alongside your family and the police. If a person is found and does not wish to be contacted, we confirm their safety and respect their right to privacy.",
  },
  {
    q: "Do you handle insurance claim investigations?",
    a: "Yes. We provide independent fact-finding on claims, including accident circumstances, so that genuine claims are supported and doubtful ones are examined fairly.",
  },
  {
    q: "Can I speak to someone before hiring?",
    a: "Yes. Clients can request an initial confidential consultation to explain their situation and understand the possible next steps.",
  },
  {
    q: "Is surveillance legal?",
    a: "Surveillance must be conducted within applicable laws and regulations. Each assignment is assessed accordingly.",
  },
  {
    q: "Do you offer private detective services in Chennai?",
    a: "Yes. TRUE DETECTIVE is a private detective agency based in Chennai. We take assignments across the city, including areas such as T. Nagar, Anna Nagar, Adyar, Velachery, Tambaram, OMR, Porur, Mylapore, Chromepet and Nungambakkam.",
  },
  {
    q: "How much does a private investigation cost in Chennai?",
    a: "The cost depends on the type of assignment, how long it is likely to take and how much fieldwork it needs. We explain the scope and the likely effort during the first confidential consultation, before any work begins.",
  },
  {
    q: "How long does an investigation take?",
    a: "It depends on the assignment. Many verification assignments are completed within days, and we aim to deliver confidential findings within 3 weeks. We will give you a realistic timeline when we discuss your requirement.",
  },
  {
    q: "What is included in a pre-matrimonial investigation?",
    a: "We verify the identity and age, education, employment and income, family background, character and habits, previous relationships and residence of the prospective bride or groom, and give you a clear written report.",
  },
  {
    q: "Can you verify an employee's background in Chennai?",
    a: "Yes. We verify identity, address, education, previous employment, references and any criminal or litigation record, for pre-employment screening and for existing employees where there are concerns.",
  },
];

// Neighbourhoods of Chennai where we take assignments (shown on the Service Areas page).
export const serviceAreas = [
  "T. Nagar",
  "Anna Nagar",
  "Adyar",
  "Velachery",
  "Tambaram",
  "OMR",
  "Porur",
  "Mylapore",
  "Chromepet",
  "Nungambakkam",
  "Kolathur",
];

export const legalDisclaimer =
  "Investigation services are provided subject to applicable laws and regulations. TRUE DETECTIVE does not undertake unlawful surveillance, unauthorized access to accounts or devices, hacking, impersonation, harassment, or activities intended to violate an individual's legal rights or privacy.";

export const aboutContent = {
  eyebrow: "About TRUE DETECTIVE",
  strapline: "Experience. Discretion. Intelligence. Results.",
  paragraphs: [
    "TRUE DETECTIVE is a professional private investigation and intelligence services firm providing discreet, reliable, and fact-based investigative support to individuals, businesses, and legal professionals.",
    "Our team brings over 10 years of experience in the investigation and intelligence industry. Over the years, we have successfully handled a wide range of assignments involving personal matters, lifestyle concerns, business-related issues, and corporate investigations.",
    "Every assignment has given us an opportunity to face new challenges, understand different situations, and develop practical knowledge. Through these experiences, we have built strong skills in gathering information, conducting surveillance, verifying details, performing background checks, researching individuals and businesses, and uncovering facts.",
    "We understand that every case is different and requires careful attention, patience, and the right approach. Our team takes the time to understand each client's needs and works towards finding accurate and useful information.",
    "With our years of hands-on experience, we aim to provide reliable information, clear findings, and practical support to help our clients make informed decisions. We handle every assignment with professionalism, confidentiality, and responsibility.",
  ],
};

// Auto-rotating gallery (About page and home page). Illustrated slides, one per
// service theme; captions describe the assignment type shown.
export const aboutGallery = [
  {
    image: "matrimonial",
    alt: "Illustration of wedding rings with background verification checks",
    caption: "Pre-matrimonial verification",
  },
  {
    image: "case-board",
    alt: "Illustration of an investigation case board linking people and evidence",
    caption: "Discreet investigation & fact-finding",
  },
  {
    image: "corporate-investigation",
    alt: "Illustration of a ledger with flagged entries under a magnifying glass",
    caption: "Corporate & fraud investigations",
  },
  {
    image: "surveillance",
    alt: "Illustration of a camera lens and viewfinder over a city skyline",
    caption: "Surveillance & discreet photo evidence",
  },
  {
    image: "corporate-intelligence",
    alt: "Illustration of a network of connected entities with one flagged risk",
    caption: "Corporate intelligence & risk mapping",
  },
  {
    image: "employment",
    alt: "Illustration of an ID card and résumé with a verified stamp",
    caption: "Employment verification",
  },
  {
    image: "missing-person",
    alt: "Illustration of a map with a tracked route and location pin",
    caption: "Missing person tracing",
  },
  {
    image: "documents",
    alt: "Illustration of a document, handwriting sample and fingerprint under a magnifier",
    caption: "Fingerprint & handwriting analysis",
  },
] as const;

// Client testimonials shown on the home page. The section is hidden while this
// list is empty. Add ONLY real feedback that the client has agreed to publish
// (initials or first name are fine for confidentiality), e.g.:
//   { quote: "…", name: "R. S.", detail: "Chennai", service: "Pre-Matrimonial Verification" }
export type Testimonial = {
  quote: string;
  name: string;
  detail?: string;
  service?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Before finalizing my sister's marriage, we wanted to verify a few important details. The team handled our request professionally and discreetly. Their detailed report helped our family make a more informed decision. Thank you for your support.",
    name: "R. Karthikeyan",
    detail: "Coimbatore, Tamil Nadu",
    service: "Pre-Matrimonial Investigation",
  },
  {
    quote:
      "I was going through a difficult personal situation and needed clarity. The team listened patiently, understood my concerns and handled the investigation with sensitivity. Their professional approach gave me the information I needed.",
    name: "S. Priyanka",
    detail: "Puducherry",
    service: "Personal Investigation",
  },
  {
    quote:
      "We approached the agency for a discreet surveillance assignment. The team understood our requirements, maintained professionalism throughout the process and provided a structured report. We appreciated their attention to detail and confidentiality.",
    name: "M. Saravanan",
    detail: "Tindivanam, Tamil Nadu",
    service: "Surveillance",
  },
  {
    quote:
      "Professional, trustworthy and discreet. From the initial consultation to the final report, the team handled everything with care and clarity. I would recommend their investigation services to anyone looking for professional assistance.",
    name: "Ayesha",
    detail: "Trichy",
  },
  {
    quote:
      "We wanted to ensure everything was genuine before proceeding with my daughter's marriage proposal. The team verified the important details discreetly and provided a comprehensive report. Their professionalism gave our family greater confidence.",
    name: "S. Kavitha",
    detail: "Chennai",
    service: "Pre-Matrimonial Investigation",
  },
  {
    quote:
      "I was looking for a reliable agency to verify a matrimonial profile. They understood my concerns, maintained complete confidentiality and communicated their findings clearly. Very professional service.",
    name: "R. Pradeep",
    detail: "Tambaram",
    service: "Pre-Matrimonial Investigation",
  },
  {
    quote:
      "Before making an important life decision, we wanted some clarity about the background and professional details shared by the prospective groom. The investigation was handled systematically and discreetly.",
    name: "M. Revathi",
    detail: "Anna Nagar",
    service: "Pre-Matrimonial Investigation",
  },
  {
    quote:
      "As parents, we wanted to make sure we had verified the necessary details before proceeding further. The team was approachable, patient and professional throughout the process.",
    name: "K. Suresh",
    detail: "Velachery",
    service: "Pre-Matrimonial Investigation",
  },
  {
    quote:
      "I approached the agency during a difficult phase of my married life. They listened without making assumptions and handled my concerns with sensitivity. Their professional approach helped me get better clarity.",
    name: "V. Arun",
    detail: "Chennai",
    service: "Post-Matrimonial Investigation",
  },
  {
    quote:
      "Confidentiality was my biggest concern when approaching a detective agency. The team respected my privacy throughout the investigation and kept communication professional. I appreciate their support.",
    name: "D. Priya",
    detail: "OMR",
    service: "Post-Matrimonial Investigation",
  },
  {
    quote:
      "I needed professional assistance to verify certain concerns regarding my spouse's activities. The team understood the sensitive nature of the matter and handled the assignment discreetly.",
    name: "A. Karthik",
    detail: "Porur",
    service: "Post-Matrimonial Investigation",
  },
];

// Anonymised real cases shown on the home page. Keep them free of names,
// employers, addresses and other details that could identify anyone, and only
// publish cases the client has agreed to share.
export type CaseExample = {
  service: string;
  situation: string;
  /** Further paragraphs shown under `situation`. */
  details?: string[];
  /** Optional team members who worked on the case, with what each one handled. */
  team?: { role: string; focus: string }[];
  /** Optional one-line result shown as a success banner under the findings. */
  outcome?: string;
  /** Optional "how we verified it" work steps, shown as a numbered list. */
  steps?: { title: string; text: string }[];
  image?: string;
  /** Panel headings; default to the family wording used for matrimonial cases. */
  toldLabel?: string;
  foundLabel?: string;
  told: string[];
  found: string[];
};

export const caseExamples: CaseExample[] = [
  {
    service: "Pre-Matrimonial Verification",
    situation:
      "A father arranging his daughter's marriage asked us to verify the prospective groom before the alliance went further.",
    details: [
      "On paper, everything looked right. During the alliance talks, the groom's side said he worked as a game developer at a Chennai-based company and earned ₹80,000 a month.",
      "The family had no easy way to check any of this themselves, because the details had only been shared in conversation. We verified the claimed employment, income and education discreetly.",
      "What we found did not match what the family had been told. The groom had been out of work for the past 5 months, was looking for opportunities overseas, and had not completed his degree. The family had the verified facts in hand before taking the alliance any further.",
    ],
    steps: [
      {
        title: "Mapped every claim",
        text: "We listed each statement made during the alliance talks (employer, role, salary and education) so that every one could be checked separately.",
      },
      {
        title: "Verified the employment",
        text: "We made discreet enquiries to confirm whether the groom held the role he described at the company he named, and since when.",
      },
      {
        title: "Tested the income claim",
        text: "We compared the claimed ₹80,000 monthly salary with his actual work status and employment history.",
      },
      {
        title: "Checked the education",
        text: "We checked the claimed degree with the records of the institution to see whether it had been completed.",
      },
      {
        title: "Established his present status",
        text: "We confirmed through further enquiries that he had been out of work for 5 months and was exploring opportunities overseas.",
      },
      {
        title: "Cross-checked and reported",
        text: "We set what we were told against what we verified and gave the father a clear summary of what held up and what did not.",
      },
    ],
    image: "pre-matrimonial",
    told: [
      "Worked as a game developer at a Chennai-based company",
      "Earned a salary of ₹80,000 per month",
    ],
    found: [
      "Had been unemployed for the past 5 months",
      "Was looking for opportunities overseas",
      "Had not completed his degree",
    ],
  },
  {
    service: "Pre-Matrimonial Verification",
    situation:
      "A client in a rural part of Thanjavur district was arranging his daughter's marriage and had been given the groom's details. Because the groom was marrying late, the client wanted everything confirmed first.",
    details: [
      "The groom's family lived in a village in Thanjavur district. We carried out a complete verification of the groom, covering his background, finances, education, employment and personal affairs.",
      "The investigation showed that the groom's family had given his age as 34, but his actual age was 46. We also found that he has some medical problems. The client could now make his decision on the facts.",
    ],
    steps: [
      {
        title: "Mapped every detail given",
        text: "We listed everything the groom's family had stated about him (age, education, employment, finances and family) so that each point could be tested on its own.",
      },
      {
        title: "Verified identity and age",
        text: "We checked his identity and age against records instead of relying on what was said. This is where the 34 turned out to be 46.",
      },
      {
        title: "Made village-level enquiries",
        text: "We made discreet enquiries in and around his village about the family's standing, reputation and living situation, without alerting anyone.",
      },
      {
        title: "Checked education and employment",
        text: "We confirmed the claimed education and work history so that nothing rested on the family's word alone.",
      },
      {
        title: "Reviewed finances",
        text: "We looked at his general financial standing and obligations within the limits of the law.",
      },
      {
        title: "Looked into personal affairs and health",
        text: "Through careful enquiries about his personal life, we established that he has some medical problems.",
      },
      {
        title: "Cross-checked and reported",
        text: "We set every claim against what we had verified and gave the client a clear, confidential summary of what held up and what did not.",
      },
    ],
    outcome:
      "Assignment completed successfully: the real age and the health concerns were verified and handed to the client before any decision was made.",
    image: "age-claim",
    told: [
      "The groom's family, from a village in Thanjavur district, said he was 34 years old",
      "He was being proposed as a match for the client's daughter",
      "No other details about him had been independently checked",
    ],
    found: ["His actual age was 46", "He has some medical problems"],
  },
  {
    service: "Employee Investigation",
    situation:
      "A pharma company asked us to look into one of its employees, a sales and development manager who handled the Chennai region. The company had no office of its own in Chennai, so the manager was the only person running the region.",
    details: [
      "Business in the region had dipped below its usual level, and talk within the Chennai team had reached the regional head, who sat in another city. With no one on the ground to check, the company needed facts, not assumptions.",
      "We kept the employee under surveillance for 5 days, following him from morning to night. On Friday, he visited an unusual place that had a godown.",
      "The next day we made discreet enquiries there and uncovered that he was a silent partner in another pharma unit and was managing it alongside his job, all within a week. The company now had verified facts to act on.",
    ],
    team: [
      {
        role: "Surveillance lead",
        focus:
          "Planned and ran the 5-day observation, following the employee from morning to night and recording his movements and timings each day.",
      },
      {
        role: "Field enquiry investigator",
        focus:
          "Picked up the unusual location on Friday and made the discreet enquiries there the next day, without drawing any attention.",
      },
      {
        role: "Case coordinator and analyst",
        focus:
          "Briefed the regional head, reviewed the pattern behind the dip in business, cross-checked each finding and prepared the confidential report.",
      },
    ],
    steps: [
      {
        title: "Briefed the regional head",
        text: "We agreed the scope, the limits of the enquiry and who inside the company could know about it, so that the Chennai team would not be alerted.",
      },
      {
        title: "Profiled the role and routine",
        text: "We built a picture of the manager's territory, working hours and normal movements, so that anything unusual would stand out.",
      },
      {
        title: "Reviewed the business pattern",
        text: "We looked at when and how the Chennai numbers had dipped, to see what the surveillance needed to find.",
      },
      {
        title: "Ran coordinated surveillance",
        text: "Three of us worked in shifts for 5 days, from morning to night, rotating positions so that the employee never noticed the same face twice.",
      },
      {
        title: "Flagged the unusual location",
        text: "On Friday he went somewhere that had no connection to his role: a place with a godown. We recorded it and planned the next move.",
      },
      {
        title: "Made discreet enquiries there",
        text: "The next day we made quiet enquiries at the location, without revealing who we were or who had asked.",
      },
      {
        title: "Confirmed before concluding",
        text: "We cross-checked what we heard against what we had seen, until we were certain that he was a silent partner in another pharma unit and was managing it.",
      },
      {
        title: "Reported in confidence",
        text: "We gave the regional head a clear, documented summary within the week, so that the company could act on facts.",
      },
    ],
    image: "pharma",
    toldLabel: "What the company saw",
    foundLabel: "What we found",
    told: [
      "Sales in the Chennai region were lower than usual",
      "Inside talk in the Chennai team had reached the regional head",
    ],
    found: [
      "Followed for 5 days, from morning to night",
      "On Friday, he visited an unusual place that had a godown",
      "Discreet enquiries the next day confirmed that he was a silent partner in another pharma unit",
      "He was managing that unit alongside his job",
    ],
  },
  {
    service: "Post-Marriage Investigation",
    situation:
      "A husband came to us because of unusual changes in his wife's behaviour. He had no proof, only a strong instinct that something was wrong.",
    details: [
      "Through the husband, we learned her daily routine, including her office timings, her bike and other details. We then kept her under discreet surveillance.",
      "For more than a week, we found nothing unusual, except that she was almost always on her phone.",
      "Then, one day, we saw a person pick her up in a car, and the two seemed closer than usual. This gave us our first real lead.",
      "We followed that lead with further discreet observation and were able to identify the affair. We documented what we observed and presented the findings to the husband in a confidential report, so that he could decide his next step on the basis of facts.",
    ],
    image: "post-marriage",
    toldLabel: "What the husband noticed",
    foundLabel: "What we observed",
    told: [
      "Unusual changes in his wife's behaviour",
      "A strong instinct that something was wrong",
    ],
    found: [
      "More than a week of surveillance with nothing unusual at first",
      "She was almost always on her phone",
      "One day, a person picked her up in a car",
      "The two seemed closer than usual",
      "Further observation identified the affair",
      "Findings documented and reported to the husband in confidence",
    ],
  },
];

// Social media profiles. Paste each full profile URL between the quotes; icons
// with an empty address are not shown. WhatsApp is always shown.
export const socialProfiles = {
  instagram: "https://www.instagram.com/we_truedetective",
  facebook: "",
  linkedin: "",
  youtube: "",
  x: "",
};
