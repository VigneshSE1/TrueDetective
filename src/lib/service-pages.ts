// Detail-page content for each service. `slug` matches the entry in `services`
// (src/lib/site.ts) and is used in the URL: /services/<slug>.

// Text in double asterisks is rendered as a highlighted key phrase.
export type ServicePage = {
  slug: string;
  headline: string;
  intro: string[];
  covers: { title: string; text: string }[];
  deliverables: string[];
  forWhom: string[];
  note?: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "pre-matrimonial-verification",
    headline: "Know the Person Before You Commit to the Family",
    intro: [
      "Marriage is one of the biggest decisions a family makes, and the information shared during alliance talks is often incomplete. Our pre-matrimonial verification confirms what has been told to you, quietly and respectfully.",
      "We verify claims about a prospective bride or groom and their family, so that the decision is made on facts and not only on introductions.",
    ],
    covers: [
      { title: "Identity & age", text: "Confirming name, age, marital status and that the person is who they say they are." },
      { title: "Education", text: "Checking claimed degrees, institutions and years of study." },
      { title: "Employment & income", text: "Verifying the employer, designation, work history and general financial standing." },
      { title: "Family background", text: "Understanding the family's standing, reputation and circumstances in their community." },
      { title: "Character & habits", text: "Discreet enquiries about lifestyle, habits and conduct among people who know them." },
      { title: "Previous relationships", text: "Looking for undisclosed earlier marriages, relationships or legal disputes." },
      { title: "Residence", text: "Confirming the current and permanent address and living situation." },
    ],
    deliverables: [
      "A clear written report of verified, unverified and contradicting information",
      "A plain-language summary highlighting any concerns",
      "A confidential discussion of the findings with your family",
    ],
    forWhom: [
      "Parents arranging a marriage for a son or daughter",
      "Individuals who have met someone through matrimonial sites or introductions",
      "Families of NRI or out-of-town alliances who cannot check locally",
    ],
  },
  {
    slug: "post-marriage-investigation",
    headline: "Clarity When Something in Your Marriage Does Not Add Up",
    intro: [
      "When a spouse's behaviour changes, or facts that were promised before marriage turn out to be untrue, the stress can be overwhelming. We help you establish what is actually happening, with complete discretion.",
      "Our work is limited to lawful enquiry and observation, and findings are shared only with you.",
    ],
    covers: [
      { title: "Suspected infidelity", text: "Lawful observation and fact-finding where there is concern about a spouse's conduct." },
      { title: "Undisclosed relationships", text: "Identifying who a spouse is in regular contact or meeting with." },
      { title: "Hidden finances", text: "Establishing undisclosed income, spending or assets within the limits of the law." },
      { title: "Misrepresentation", text: "Checking whether facts given before marriage about job, status or past were false." },
      { title: "Lifestyle & whereabouts", text: "Documenting routines, movements and time spent away from home." },
      { title: "Support for custody & family matters", text: "Fact-finding that can support discussions with your lawyer in custody or separation matters." },
    ],
    deliverables: [
      "A dated, factual written report of observations and findings",
      "Supporting documentation where lawfully obtained",
      "Guidance on how the findings may be shared with your legal adviser",
    ],
    forWhom: [
      "Spouses who suspect infidelity or dishonesty",
      "Individuals preparing for a separation, divorce or custody discussion",
      "Families who discovered that important information was concealed",
    ],
    note: "We do not access private accounts or devices, and we do not carry out unlawful surveillance.",
  },
  {
    slug: "employment-verification",
    headline: "Hire With Confidence, Not Assumption",
    intro: [
      "A résumé tells you what a candidate wants you to know. Employment verification confirms it. We help companies of every size check the people they are about to trust with money, data and customers.",
      "Verification can be done before hiring, and also later where there are concerns about an existing employee.",
    ],
    covers: [
      { title: "Identity & address", text: "Confirming identity documents and the current and permanent address." },
      { title: "Education & certificates", text: "Verifying degrees, diplomas and professional certificates with the issuing bodies." },
      { title: "Previous employment", text: "Checking designations, tenure, salary range and reason for leaving." },
      { title: "Reference checks", text: "Speaking with former supervisors and colleagues about conduct and performance." },
      { title: "Criminal & litigation record", text: "Checking publicly available records for relevant history, within legal limits." },
      { title: "Gaps & inconsistencies", text: "Explaining career gaps and flagging details that do not match the résumé." },
      { title: "Post-hire concerns", text: "Fact-finding on suspected moonlighting, misconduct or policy breaches." },
    ],
    deliverables: [
      "A structured verification report, item by item",
      "Clear status for each claim: verified, not verified or discrepancy found",
      "Quick turnaround options for urgent hiring",
    ],
    forWhom: [
      "HR teams and recruiters",
      "Small businesses hiring for sensitive roles",
      "Families hiring domestic staff, drivers or caregivers",
    ],
  },
  {
    slug: "missing-person-tracing",
    headline: "A Careful, Lawful Search for Someone Who Has Lost Contact",
    intro: [
      "When someone goes missing or cuts off contact, every day matters. We plan a structured search that works alongside the police and your family, never in place of them.",
      "Our focus is on tracing the person's whereabouts through lawful enquiry and informing you of what we find.",
    ],
    covers: [
      { title: "Case assessment", text: "Reviewing the circumstances, last known contact and any warning signs." },
      { title: "Background mapping", text: "Understanding the person's routine, relationships, workplace and likely destinations." },
      { title: "Public record enquiries", text: "Checking available records and information sources lawfully." },
      { title: "Field enquiries", text: "Speaking with neighbours, friends, colleagues and others who may know something." },
      { title: "Location checks", text: "Visiting and discreetly observing places the person may frequent or stay." },
      { title: "Lost-contact cases", text: "Tracing relatives, tenants, debtors or friends with whom touch has been lost." },
      { title: "Coordination", text: "Supporting your communication with the police and relevant authorities." },
    ],
    deliverables: [
      "Regular progress updates during the search",
      "A written account of leads followed and findings",
      "Immediate notification of any significant development",
    ],
    forWhom: [
      "Families of missing or untraceable relatives",
      "Parents worried about a young person who has left home",
      "Individuals trying to re-establish contact with someone",
    ],
    note: "Where a person is found and does not wish to be contacted, we confirm their safety and respect their legal right to privacy.",
  },
  {
    slug: "surveillance",
    headline: "Evidence You Can Rely On, Gathered Discreetly",
    intro: [
      "Some questions can only be answered by observing what actually happens. Our surveillance assignments are planned in advance, carried out by trained personnel, and documented in a way that is clear and factual.",
      "We work within applicable laws and avoid anything that would put the client or the case at risk.",
    ],
    covers: [
      { title: "Movement surveillance", text: "Discreet following on foot or by vehicle to establish routines and destinations." },
      { title: "Static observation", text: "Observing a location, residence or premises from a fixed vantage point." },
      { title: "Photo & video documentation", text: "Time-stamped photographs and video of relevant activity in public places." },
      { title: "Activity verification", text: "Confirming whether a person is where and doing what they claim." },
      { title: "Corporate surveillance", text: "Observing suspected misuse of time, leaked information or unauthorised activity." },
      { title: "Route & pattern analysis", text: "Understanding regular patterns that explain behaviour or timing." },
    ],
    deliverables: [
      "A detailed, time-stamped surveillance log",
      "Photographs and video from lawful observation in public places",
      "A summarised report that is easy to understand and share with your lawyer",
    ],
    forWhom: [
      "Individuals needing facts about a spouse, partner or family member",
      "Businesses investigating misuse of time or resources",
      "Legal professionals seeking supporting observations for a client",
    ],
    note: "Surveillance is carried out in public places only. We do not enter private property or use illegal tracking.",
  },
  {
    slug: "insurance-claim-investigation",
    headline: "Independent Facts Behind the Claim",
    intro: [
      "Insurance claims can involve large sums and conflicting accounts. We provide an independent, factual investigation that helps genuine claims move forward and doubtful ones be examined properly.",
      "Our reports are balanced, so that decisions are made on evidence and not on assumption.",
    ],
    covers: [
      { title: "Accident circumstances", text: "Reconstructing how, where and when a vehicle or other accident took place." },
      { title: "Site visits", text: "Visiting the location and recording conditions, distances and evidence." },
      { title: "Witness enquiries", text: "Speaking with witnesses, neighbours and others connected to the incident." },
      { title: "Claim consistency", text: "Comparing statements, documents and timelines for inconsistencies." },
      { title: "Injury & loss claims", text: "Checking the activities and circumstances connected to an injury or loss claim." },
      { title: "Document verification", text: "Verifying bills, reports and certificates submitted with the claim." },
    ],
    deliverables: [
      "A fact-based investigation report with photographs and findings",
      "A clear timeline of events",
      "A neutral conclusion on whether the account is supported by the evidence",
    ],
    forWhom: [
      "Insurance companies and claims teams",
      "Businesses with large or repeated claims",
      "Individuals who need independent evidence to support a genuine claim",
    ],
  },
  {
    slug: "undercover-operations",
    headline: "Discreet Observation Where Open Enquiry Is Not Possible",
    intro: [
      "Some workplace or business problems, such as leakage, theft or misconduct, cannot be understood by asking questions openly. Undercover operations allow us to observe what is really happening, without alerting those involved.",
      "Every assignment is carefully planned with the client, with clear limits on what will and will not be done.",
    ],
    covers: [
      { title: "Workplace observation", text: "Placing a trained person inside a workplace, with the client's authorisation, to observe operations." },
      { title: "Theft & pilferage", text: "Identifying where and how stock, materials or cash are going missing." },
      { title: "Information leakage", text: "Finding the source of leaks of designs, pricing or customer data." },
      { title: "Misconduct & policy breaches", text: "Documenting misuse of time, bribery or breaches of company rules." },
      { title: "Competitor activity", text: "Understanding unfair practices that are affecting your business." },
      { title: "Planning & exit", text: "Defining objectives, duration, safeguards and a safe withdrawal plan." },
    ],
    deliverables: [
      "A written operation plan agreed before work starts",
      "Regular confidential briefings to a single point of contact",
      "A final report of observations and findings",
    ],
    forWhom: [
      "Factories, warehouses and retail businesses",
      "Owners and senior management of companies",
      "Organisations facing repeated unexplained losses",
    ],
    note: "All operations are lawful, and we do not undertake anything involving impersonation of officials, entrapment or illegal access.",
  },
  {
    slug: "fingerprint-handwriting-analysis",
    headline: "Evidence on Whether a Document Is What It Claims to Be",
    intro: [
      "Disputed signatures, altered documents and anonymous notes are common in family, property and business disagreements. We compare handwriting and fingerprints with known samples to help you understand whether a document is authentic.",
      "Where an opinion is required for court, we coordinate with qualified forensic examiners.",
    ],
    covers: [
      { title: "Signature comparison", text: "Comparing a disputed signature against genuine specimens." },
      { title: "Handwriting comparison", text: "Comparing letters, notes, wills and agreements against known writing." },
      { title: "Anonymous letters", text: "Helping narrow down the likely writer of threatening or anonymous notes." },
      { title: "Altered or forged documents", text: "Looking for additions, overwriting and other signs of tampering." },
      { title: "Fingerprint comparison", text: "Comparing lifted prints with those of known individuals." },
      { title: "Sample collection", text: "Properly collecting and preserving samples so they remain usable." },
    ],
    deliverables: [
      "A comparison report setting out observations and conclusions",
      "Enlarged illustrations showing matching and differing features",
      "Referral to a qualified forensic examiner where court evidence is needed",
    ],
    forWhom: [
      "Families in property, will or inheritance disputes",
      "Businesses dealing with forged contracts or cheques",
      "Lawyers who need a preliminary opinion on a document",
    ],
  },
  {
    slug: "corporate-intelligence",
    headline: "See the Risks and Relationships Behind Your Business",
    intro: [
      "Business decisions are only as good as the information behind them. Corporate intelligence gives leadership a clear picture of the people, partners and risks around the business, before they become losses.",
      "We gather, verify and analyse information so that you can act with confidence.",
    ],
    covers: [
      { title: "Partner & vendor checks", text: "Understanding the background, reputation and track record of those you do business with." },
      { title: "Due diligence", text: "Checking a company, promoter or investment target before an agreement is signed." },
      { title: "Fraud & misconduct enquiries", text: "Fact-finding on suspected financial irregularities, white-collar crime, theft and bribery." },
      { title: "Asset & property verification", text: "Verifying ownership and standing of declared assets and property." },
      { title: "Brand & counterfeit protection", text: "Tracing fake or duplicate products and unauthorised use of your brand." },
      { title: "Market & competitor insight", text: "Understanding the business environment you are operating in." },
      { title: "Relationship mapping", text: "Identifying undisclosed links between people and companies." },
    ],
    deliverables: [
      "A clear intelligence report with sources and confidence levels",
      "A summary of key risks and recommended next steps",
      "A confidential briefing for management",
    ],
    forWhom: [
      "Company owners, directors and senior management",
      "Businesses planning partnerships, acquisitions or investments",
      "Brands facing counterfeiting or reputational threats",
    ],
  },
  {
    slug: "litigation-support-fact-finding",
    headline: "Facts That Help Your Case Stand on Firm Ground",
    intro: [
      "Strong legal arguments depend on facts that can be shown and supported. We assist lawyers and their clients by gathering and organising factual information relevant to a dispute.",
      "We work under the direction of the legal team and keep our findings confidential.",
    ],
    covers: [
      { title: "Locating people", text: "Tracing witnesses, defendants and parties whose address is unknown." },
      { title: "Background of parties", text: "Understanding the background and standing of the other side." },
      { title: "Asset enquiries", text: "Lawful enquiries on assets relevant to recovery or settlement." },
      { title: "Evidence gathering", text: "Collecting documents, photographs and witness information." },
      { title: "Site & incident documentation", text: "Visiting and recording places relevant to the matter." },
      { title: "Serving & delivery support", text: "Supporting delivery of notices where parties are hard to reach." },
      { title: "Case-ready organisation", text: "Presenting findings in a clear, organised form for your advocate." },
    ],
    deliverables: [
      "A structured fact-finding report for the legal team",
      "Supporting documents, photographs and witness details",
      "Availability to clarify findings for your advocate",
    ],
    forWhom: [
      "Advocates and law firms",
      "Individuals and businesses involved in disputes",
      "In-house legal teams",
    ],
  },
  {
    slug: "hidden-device-detection",
    headline: "Find Out Whether You Are Being Watched or Overheard",
    intro: [
      "If private conversations seem to reach people they should not, or you have found something unfamiliar in your office, home or car, you need a calm and careful check. We inspect the space and tell you plainly what is, and is not, there.",
      "The work is defensive: it protects your privacy and confidential business discussions. It is carried out only on premises and vehicles that you own or control.",
    ],
    covers: [
      { title: "Concealed cameras", text: "Looking for small cameras hidden in rooms, fixtures, electronics and everyday objects." },
      { title: "Listening devices", text: "Checking for audio recorders and transmitters placed to overhear conversations." },
      { title: "Vehicle trackers", text: "Inspecting cars and two-wheelers for tracking devices fitted without your knowledge." },
      { title: "Boardrooms & offices", text: "Checking meeting rooms and cabins before sensitive discussions." },
      { title: "Homes & rented spaces", text: "Checking bedrooms, bathrooms and living areas where privacy is a concern." },
      { title: "Physical and electronic inspection", text: "A room-by-room visual search together with electronic checks for active transmitting devices." },
      { title: "Advice on next steps", text: "What to do with anything found, including preserving it for a complaint." },
    ],
    deliverables: [
      "A written account of the areas inspected and what was found",
      "Photographs of any device found, where it is lawful to take them",
      "Practical advice on securing the space and on reporting the matter",
    ],
    forWhom: [
      "Business owners and senior managers protecting confidential discussions",
      "Individuals worried about privacy at home, in a rented place or in a vehicle",
      "Families dealing with a suspected hidden camera in a hostel, hotel room or rented flat",
    ],
    note: "We inspect only places and vehicles that you own or are entitled to control, and we do not install any monitoring device ourselves.",
  },
  {
    slug: "online-research-digital-presence",
    headline: "What Public Information Says About a Person or Company",
    intro: [
      "A great deal about a person or business is visible online: profiles, posts, listings, mentions in the news and public records. Put together carefully, it can confirm or contradict what you have been told.",
      "We search only publicly available sources, cross-check what we find, and report it in a clear, organised form. We do not break into accounts or devices.",
    ],
    covers: [
      { title: "Public profiles", text: "Identifying and reviewing social media and professional profiles that belong to the person." },
      { title: "Consistency check", text: "Comparing what is shown online with the claims made about job, status and background." },
      { title: "Company and business footprint", text: "Reviewing websites, listings, reviews and public mentions of a business or its promoters." },
      { title: "News and public mentions", text: "Looking for press coverage, complaints and reports connected to the subject." },
      { title: "Fake or duplicate profiles", text: "Spotting profiles that appear to impersonate a person or business." },
      { title: "Linking identities", text: "Working out whether different online names or contact details belong to the same person." },
      { title: "Support to other enquiries", text: "Adding online findings to a matrimonial, employee, corporate or legal enquiry." },
    ],
    deliverables: [
      "A written summary of what was found, with the source of each point",
      "A clear line between confirmed facts and unconfirmed material",
      "Screenshots and references where they help your decision or your lawyer",
    ],
    forWhom: [
      "Families checking an alliance found through a matrimonial site or social media",
      "Employers screening candidates for sensitive roles",
      "Businesses looking at a new partner, vendor or competitor",
      "Individuals dealing with a suspected fake profile",
    ],
    note: "We use only publicly available information. We do not access private accounts, messages or devices.",
  },
  {
    slug: "debt-loan-exposure-verification",
    headline: "Know What a Person or Business Owes Before You Commit",
    intro: [
      "Before you lend money, sell on credit, buy a property or enter a partnership, it helps to know whether the other side is already carrying heavy debt or has a history of not paying.",
      "We gather what can be lawfully established from public records, documents the subject provides and careful enquiries. We do not obtain anyone's private bank or credit data without proper authority.",
    ],
    covers: [
      { title: "Borrowing and dues", text: "Establishing, from lawful sources, what loans and unpaid dues a person or business appears to carry." },
      { title: "Charges on property", text: "Checking whether property or business assets are mortgaged or otherwise encumbered." },
      { title: "Court and recovery cases", text: "Looking at publicly available cases involving cheques, recovery suits and insolvency." },
      { title: "Payment reputation", text: "Careful enquiries about how reliably the subject pays suppliers, landlords and lenders." },
      { title: "Lifestyle versus declared means", text: "Noting where visible spending does not match what has been declared." },
      { title: "Guarantor and partner standing", text: "Checking the background of the people standing behind a loan or deal." },
      { title: "Documents provided to you", text: "Reviewing statements and papers given to you for signs that they do not match." },
    ],
    deliverables: [
      "A written summary of the debts, charges and cases that could be established",
      "A clear note of what could not be verified and why",
      "A plain-language view of the risk to help your decision",
    ],
    forWhom: [
      "Individuals and businesses about to lend or sell on credit",
      "Buyers and investors checking a seller or promoter",
      "Families checking the finances of a prospective match, where the family asks us to",
      "Companies reviewing a new vendor, dealer or distributor",
    ],
    note: "We do not access private bank accounts or credit records without proper legal authority, and we do not make credit-rating claims.",
  },
  {
    slug: "money-fraud-unpaid-loan-tracing",
    headline: "When Money Has Been Taken by Deception or Simply Not Returned",
    intro: [
      "Losing money to a cheat, a false investment, a fake business deal or a borrower who has gone silent is distressing. What helps most is facts: who the person really is, where they are, and what they hold.",
      "We carry out lawful fact-finding to trace the person and the trail, and we organise the findings so you and your lawyer can decide on the next step.",
    ],
    covers: [
      { title: "Identity of the person", text: "Establishing who is behind a deal, scheme or false claim." },
      { title: "Locating a borrower", text: "Tracing a person who has stopped responding or has moved." },
      { title: "Following the money trail", text: "Piecing together, from documents and lawful sources, what happened to the funds." },
      { title: "Assets for recovery", text: "Lawful enquiries into property and business interests relevant to recovery." },
      { title: "Cheque and loan disputes", text: "Fact-finding to support your case on bounced cheques and unpaid loans." },
      { title: "Investment and deal scams", text: "Checking whether a scheme, firm or promoter is what it claims to be." },
      { title: "Insider and employee cases", text: "Fact-finding where money has gone missing inside a business." },
    ],
    deliverables: [
      "A structured report of the facts established and the evidence behind each",
      "Details of the person, addresses and assets that could be identified",
      "Findings arranged so they can be handed to your lawyer or placed before the police",
    ],
    forWhom: [
      "Individuals who lent money and cannot reach the borrower",
      "People who lost money to a false investment or business offer",
      "Business owners dealing with unpaid dues or suspected internal fraud",
      "Lawyers who need facts for a recovery or fraud matter",
    ],
    note: "We do not collect money, threaten or harass anyone, and we do not obtain private financial records unlawfully. Recovery proceedings are for your lawyer and the authorities.",
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}
