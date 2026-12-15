// Blog posts. Add a new object to the top of `blogPosts` to publish; the page, the blog list,
// the structured data and the sitemap entry all follow from it.
//
// Body blocks: h2, p, ul, ol. Text may include links written as [label](/path).
// `updated` should only change when the text is really revised: it feeds the sitemap lastmod.

export type Block =
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** Search title (with brand) when it should differ from the on-page heading. */
  seoTitle?: string;
  description: string;
  published: string;
  updated?: string;
  readMinutes: number;
  /** Slugs of service pages to link at the end of the post. */
  services: string[];
  body: Block[];
  /** Optional FAQs shown after the article and marked up for search results. */
  faqs?: { q: string; a: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-pre-matrimonial-background-verification-is-important",
    title: "Why Pre-Matrimonial Background Verification Is Important Before Marriage",
    seoTitle: "Pre-Matrimonial Background Verification | Why It Matters",
    description:
      "Why pre-matrimonial background verification matters for Tamil Nadu families: what is checked, warning signs, how the process works and how to choose an agency.",
    published: "2026-12-15",
    readMinutes: 6,
    services: ["pre-matrimonial-verification", "online-research-digital-presence"],
    body: [
      {
        t: "p",
        text: "A marriage in Tamil Nadu joins two families, not only two people. Yet much of what families decide on is conversation: a job described over tea, a salary mentioned by a broker, a degree no one has seen. Pre-matrimonial background verification is the careful, lawful checking of those claims before the wedding is fixed. This guide explains why it matters, what it covers, what to watch for and how the process works, so you can decide whether it is right for your family.",
      },
      { t: "h2", text: "Why matrimonial background verification matters before marriage" },
      { t: "h3", text: "Alliances often rest on word of mouth" },
      {
        t: "p",
        text: 'Most alliances come through relatives, brokers, temples, community groups or matrimonial websites. Each source passes on what it was told, and each retelling can soften or inflate the facts. A groom\'s "IT job" may be short-term contract work, and a bride\'s "completed degree" may be a course still in progress. This is not always deliberate, but a marriage built on wrong information can become painful for both sides.',
      },
      { t: "h3", text: "Distance makes claims hard to check" },
      {
        t: "p",
        text: "Families in Coimbatore, Madurai or a village in Thanjavur district often arrange marriages with someone working in Chennai, Bengaluru or abroad. You cannot walk into the workplace or ask the neighbours yourself. Verification replaces guesswork with checked facts, and it is far easier to do before the wedding than after it.",
      },
      { t: "h3", text: "Facts are easier to act on before commitments are made" },
      {
        t: "p",
        text: "Before an engagement, a family can ask questions, pause or step back without damage to relationships or finances. After the wedding, the same discovery arrives with money already spent, social pressure and far harder choices. Verifying early is not a sign of distrust. It is a sensible step that protects both the bride and the groom, and it treats marriage as the serious decision it is.",
      },
      { t: "h2", text: "What matrimonial background verification covers" },
      {
        t: "p",
        text: "A proper check takes each claim made during the alliance talks and tests it separately. It typically includes:",
      },
      {
        t: "ul",
        items: [
          "Identity and age, checked against records and not only the horoscope.",
          "Education: the degree, the institution and whether it was completed.",
          "Employment and income: the employer, the role, the time in service and whether the salary quoted is realistic.",
          "Family background and reputation in the locality.",
          "Habits and character, including alcohol, gambling and debts.",
          "Previous relationships or marriages, and any legal disputes.",
          "Residence and living arrangements.",
        ],
      },
      { t: "h3", text: "What lawful verification does not include" },
      {
        t: "p",
        text: "A responsible agency does not tap phones, obtain call or bank records without lawful authority, hack accounts or impersonate officials. If an agency offers any of these, walk away. Our guide on [whether hiring a private detective is legal in India](/blog/is-hiring-private-detective-legal-india) explains why this matters to you as well as to the agency.",
      },
      { t: "h2", text: "Warning signs that call for a closer look" },
      {
        t: "ul",
        items: [
          "Reluctance to share a workplace, an address or a document.",
          "Details that change between conversations.",
          "Pressure to fix the wedding quickly.",
          "A broker who discourages any enquiry.",
          "A job abroad or in another city that no relative has seen.",
          "A large gap between the age on paper and the person you meet.",
        ],
      },
      {
        t: "p",
        text: "None of these proves anything on its own. Together, they are a reason to verify rather than assume.",
      },
      {
        t: "h2",
        text: "How pre matrimonial investigation in Chennai works with TRUE DETECTIVE",
      },
      {
        t: "p",
        text: "TRUE DETECTIVE is a private detective agency in Chennai, based in Kolathur. We also serve families in [Coimbatore](/detective-agency-coimbatore), [Madurai](/detective-agency-madurai) and across Tamil Nadu, without a branch outside Chennai. Our process is straightforward:",
      },
      {
        t: "ol",
        items: [
          "A confidential consultation by phone or WhatsApp, where you tell us what you have been told.",
          "We list every claim, so that each one can be checked separately.",
          "We verify through lawful means: institutions, employers, public records and discreet enquiries.",
          "You receive a written report that sets what you were told against what we found, and notes anything we could not confirm.",
        ],
      },
      { t: "h3", text: "How long it takes" },
      {
        t: "p",
        text: "Many verification assignments are completed within days, depending on how many claims there are and how much fieldwork is needed. We aim to deliver confidential findings within three weeks, and we give a realistic timeline once we know your requirement.",
      },
      { t: "h3", text: "Confidentiality" },
      {
        t: "p",
        text: "Enquiries are made discreetly so that neither family is alarmed or embarrassed. Your details are shared only as appropriate, subject to applicable law.",
      },
      { t: "h2", text: "What to do with the findings" },
      {
        t: "p",
        text: "A mismatch is not always deceit. People sometimes exaggerate out of nervousness or family pressure. Use the report to ask direct questions, give the other side a chance to explain, and talk it through within your family. The decision stays with you: verification gives you facts, and it does not make the choice. You can read anonymised examples on our [cases page](/cases).",
      },
      { t: "h2", text: "Choosing a private detective agency in Chennai" },
      {
        t: "p",
        text: "Look for a clear scope, lawful methods, a written report and honesty about where the agency is based. Avoid anyone who guarantees a result or offers to get phone records. Our guide to [choosing the right detective agency](/blog/how-to-choose-the-right-detective-agency) lists the questions to ask, and our checklist for [verifying a groom or bride](/blog/how-to-verify-groom-bride-before-marriage-tamil-nadu) shows what you can safely check yourself.",
      },
      { t: "h2", text: "Speak to us in confidence" },
      {
        t: "p",
        text: "If you are considering an alliance and want the facts checked first, talk to TRUE DETECTIVE. Tell us what you have been told, and we will explain what we can verify, how, and what it would involve before any work begins. Read about our [pre-matrimonial verification service](/services/pre-matrimonial-verification) or our [matrimonial investigation overview](/matrimonial-investigation), or [contact us](/contact) for a confidential conversation. தமிழில் படிக்க: [திருமணத்திற்கு முன் விசாரணை](/ta/pre-matrimonial-investigation).",
      },
    ],
    faqs: [
      {
        q: "Is pre-matrimonial background verification legal?",
        a: "Yes, when it relies on lawful methods such as verifying with institutions and employers, public records and discreet enquiries. It should never involve phone tapping, hacking or obtaining private records without lawful authority. This is general information, not legal advice.",
      },
      {
        q: "Will the other family know we are checking?",
        a: "Enquiries are made discreetly, and we take care not to alarm or embarrass either family. No one can promise that nothing will ever be noticed, but discretion is part of how we plan each assignment.",
      },
      {
        q: "Can you verify someone who lives or works in another city or abroad?",
        a: "We can check what is checkable through records and enquiries, including in other cities. Some claims about work abroad cannot always be confirmed, and where that is so, our report says clearly what could not be verified.",
      },
      {
        q: "How much does a pre-matrimonial investigation cost?",
        a: "It depends on how many claims need checking and how much fieldwork is involved. We explain the scope and likely effort during the first consultation, before any work begins.",
      },
      {
        q: "Can the bride's family also ask for verification?",
        a: "Yes. Either side can ask for the other to be verified, and families often do so for their own peace of mind before agreeing to an alliance.",
      },
    ],
  },
  {
    slug: "how-to-choose-the-right-detective-agency",
    title: "How to Choose the Right Detective Agency in Tamil Nadu",
    seoTitle: "How to Choose a Detective Agency | TRUE DETECTIVE",
    description:
      "A step-by-step guide to choosing a private detective agency: what to look for, the questions to ask, how to compare agencies, and what to agree before you start.",
    published: "2026-11-25",
    readMinutes: 6,
    services: ["pre-matrimonial-verification", "employment-verification", "corporate-intelligence"],
    body: [
      {
        t: "p",
        text: "Choosing a detective is harder than choosing most services, because you cannot see the work until it is done, and the matter is usually private and urgent. The right choice depends less on how impressive an agency sounds and more on whether it is clear, lawful and a good fit for your matter. Here is a simple way to decide. If you want the warning signs first, read [how to spot a fake detective agency](/blog/how-to-spot-a-fake-detective-agency).",
      },
      { t: "h2", text: "1. Start with your own question" },
      {
        t: "p",
        text: 'Before you call anyone, write down what you want to know in one or two sentences, and what you will do with the answer. "Is the groom\'s job as described?" is a clear question. "Find out everything about him" is not. A clear question lets you compare agencies fairly and keeps the cost down.',
      },
      { t: "h2", text: "2. Look for experience that matches your matter" },
      {
        t: "ul",
        items: [
          "Matrimonial checks, employee verification, corporate fraud and surveillance are different skills. Ask which of these the agency does regularly.",
          "Ask how it would approach your kind of matter, step by step. A good answer is specific and lawful.",
          "Look for anonymised examples of real work, with what was found. Our [cases page](/cases) shows what that looks like.",
        ],
      },
      { t: "h2", text: "3. Check it is real and reachable" },
      {
        t: "ul",
        items: [
          "A real address, a working phone number and a named person to speak to.",
          "Honesty about where it is based. An agency in Chennai that serves clients in Coimbatore or Madurai should say whether it has a branch there. We do not, and say so on our [Coimbatore](/detective-agency-coimbatore) and [Madurai](/detective-agency-madurai) pages.",
          "Reviews with detail, from more than one place, not a wall of identical praise.",
        ],
      },
      { t: "h2", text: "4. Ask about methods and the law" },
      {
        t: "p",
        text: "Ask which methods the agency will use and which it refuses to use. A trustworthy agency will say plainly that it does not tap phones, obtain call or bank records without lawful authority, hack accounts or impersonate officials. Our overview of [what is lawful for a detective in India](/blog/is-hiring-private-detective-legal-india) explains why this matters to you as well as to the agency.",
      },
      { t: "h2", text: "5. Compare scope, not only price" },
      {
        t: "p",
        text: "Two quotes are only comparable if they cover the same work. Ask each agency to write down what it will do, for how long, what the report will contain and what is charged extra. A much lower quote often means less work or hidden extras, and a guaranteed result is a warning sign. See [what affects the cost of an investigation](/blog/private-investigation-cost-chennai).",
      },
      { t: "h2", text: "6. Judge the first conversation" },
      {
        t: "ul",
        items: [
          "Did they listen before they sold?",
          "Did they tell you what cannot be done, not only what can?",
          "Did they explain the scope and likely effort before asking for money?",
          "Did they explain how your information will be kept confidential?",
          "Did they leave you room to decide, without pressure?",
        ],
      },
      { t: "h2", text: "7. Agree these things in writing" },
      {
        t: "ol",
        items: [
          "The question to be answered and the scope of work.",
          "The fee, what it covers, and what would be charged extra.",
          "The timeline you can reasonably expect.",
          "What you will receive, such as a written report.",
          "How your information will be handled.",
        ],
      },
      {
        t: "p",
        text: "If you would like to see how this works in practice, [contact us](/contact) for a confidential conversation. We will explain what we would do for a [pre-matrimonial check](/services/pre-matrimonial-verification), an [employee verification](/services/employment-verification) or a [corporate matter](/services/corporate-intelligence), and what it would involve, before any work begins.",
      },
    ],
  },
  {
    slug: "why-hire-a-private-detective-when-is-it-needed",
    title: "Why Hire a Private Detective? When It Makes Sense, and When It Does Not",
    description:
      "What a private detective is for: the situations where families and businesses need one, what a detective can and cannot do, and when to go to the police or a lawyer instead.",
    published: "2026-11-11",
    readMinutes: 6,
    services: [
      "pre-matrimonial-verification",
      "employment-verification",
      "missing-person-tracing",
      "money-fraud-unpaid-loan-tracing",
    ],
    body: [
      {
        t: "p",
        text: "People often picture detectives from films, following someone through crowded streets. In real life, most of the work is quieter: checking whether what you have been told is true. A private detective is useful when you need facts you cannot easily get yourself, when you need them handled discreetly, and when a wrong decision would be costly. This post explains where that applies, and where it does not.",
      },
      { t: "h2", text: "Why people hire a detective" },
      {
        t: "p",
        text: "The common thread is a gap between what you have been told and what you can check. A detective closes that gap lawfully and documents what was found.",
      },
      { t: "h2", text: "Common situations" },
      {
        t: "ul",
        items: [
          "Before a marriage: the family wants to confirm a groom or bride's age, education, job, income and background. See [pre-matrimonial verification](/services/pre-matrimonial-verification) and our guide to [verifying a groom or bride](/blog/how-to-verify-groom-bride-before-marriage-tamil-nadu).",
          "After a marriage: there are concerns about a spouse's conduct, hidden finances or undisclosed facts, and you want facts before you decide what to do. See [post-marriage investigation](/services/post-marriage-investigation).",
          "Before hiring: a business wants to confirm a candidate's identity, education and past employment. See [employment verification](/services/employment-verification).",
          "When someone is missing or has lost contact: a family needs a structured search alongside the police. See [missing person tracing](/services/missing-person-tracing).",
          "Money problems: a loan is unpaid, a payment was made to someone who has disappeared, or you want to check a person's borrowing before you lend. See [money fraud and unpaid loan tracing](/services/money-fraud-unpaid-loan-tracing).",
          "Business concerns: suspected fraud, leaks, vendor problems or misconduct inside a company. See [corporate intelligence](/services/corporate-intelligence).",
          "Insurance claims and accidents, where the circumstances are unclear.",
          "Worries about hidden cameras or listening devices in a home, office or vehicle. See [hidden device detection](/services/hidden-device-detection).",
          "Legal disputes, where a lawyer needs documented facts. See [litigation support](/services/litigation-support-fact-finding).",
        ],
      },
      { t: "h2", text: "What a detective adds" },
      {
        t: "ul",
        items: [
          "Time and reach: checks that need visits, enquiries and record searches you cannot do yourself.",
          "Distance: someone who can check facts in another city or district, which matters when a groom lives far away.",
          "Objectivity: a person with no stake in the answer, who reports what was found rather than what you hope to hear.",
          "Discretion: enquiries made quietly, so that families and workplaces are not alarmed.",
          "A written record: a report you can show your family or your lawyer.",
        ],
      },
      { t: "h2", text: "What a detective cannot do" },
      {
        t: "ul",
        items: [
          "Guarantee a result. The facts are what they are.",
          "Act with police powers. A detective cannot arrest, search or compel anyone to answer.",
          "Use unlawful methods, such as tapping phones or obtaining bank records without authority. A lawful agency will refuse, and so should you.",
          "Replace the police or a lawyer.",
        ],
      },
      { t: "h2", text: "When to go to the police or a lawyer first" },
      {
        t: "p",
        text: "If someone is in danger, is missing, or a crime has happened, call the police first (100 or 112). A detective can then work alongside, but cannot stand in for a complaint. If your main need is legal advice, such as about a divorce or a recovery suit, start with a lawyer. A detective's role there is to gather documented facts that your lawyer can use.",
      },
      { t: "h2", text: "Is it worth it?" },
      {
        t: "p",
        text: "It is worth asking when the cost of being wrong is high and the facts cannot be checked by you. Marrying on false information, hiring the wrong person, or lending to someone with a history of unpaid dues are costly to undo. It is not worth it when a simple conversation, a document or a public record would answer the question. A good agency will tell you which case you are in.",
      },
      {
        t: "p",
        text: "If you are not sure, [contact us](/contact) for a confidential conversation, and read [how to choose the right detective agency](/blog/how-to-choose-the-right-detective-agency) before you decide.",
      },
    ],
  },
  {
    slug: "how-to-verify-groom-bride-before-marriage-tamil-nadu",
    title: "How to Verify a Groom or Bride Before Marriage in Tamil Nadu",
    seoTitle: "How to Verify a Groom Before Marriage | TRUE DETECTIVE",
    description:
      "A practical checklist for families in Tamil Nadu: what to verify about a prospective groom or bride, the warning signs, and what you can safely check yourself.",
    published: "2026-10-28",
    readMinutes: 6,
    services: ["pre-matrimonial-verification", "online-research-digital-presence"],
    body: [
      {
        t: "p",
        text: "Most alliances in Tamil Nadu are arranged through relatives, brokers or matrimonial sites, and most of what you learn arrives as conversation: he works at a software firm, she has finished her degree, the family owns land. A marriage is a decision for life, but the facts it rests on are usually unchecked. This guide sets out what is worth verifying, what you can safely do yourself, and when it is time to ask for help.",
      },
      { t: "h2", text: "List every claim before you check any" },
      {
        t: "p",
        text: "Write down everything the other side has told you, in their words and with who said it. Verification is much easier when each claim is a separate line, because each one is either confirmed, contradicted or impossible to confirm. Do this early, before the families grow close and questions begin to feel rude.",
      },
      { t: "h2", text: "What to verify about a groom or bride" },
      {
        t: "ul",
        items: [
          "Age and identity: the date of birth on a school or government record, not only on the horoscope.",
          "Education: the degree, the institution and whether it was actually completed.",
          "Job and income: the employer, the role, since when, and whether the salary quoted is realistic for that role.",
          "Family background and reputation: how the family is regarded in its own locality, and whether the household is as described.",
          "Habits and character: alcohol, gambling, debts, anger, and how the person treats others.",
          "Previous relationships or marriages, and any legal disputes.",
          "Health, where it bears on the marriage and the family has not disclosed it.",
        ],
      },
      { t: "h2", text: "Warning signs" },
      {
        t: "ul",
        items: [
          "A reluctance to share a workplace, an address or a document, or answers that change between conversations.",
          "Pressure to fix the wedding quickly, or to skip meetings with relatives.",
          "A job abroad or in another city that no one in the family has seen.",
          "A large gap between the age on paper and how the person appears.",
          "A broker who discourages any enquiry.",
        ],
      },
      { t: "h2", text: "What you can check yourself" },
      {
        t: "p",
        text: "Ask for documents the family would normally have, and ask to meet the person in a normal setting. Speak to neighbours and relatives of both families, not only those suggested by the other side. Search for the person's name and workplace in public sources, and compare what you find with what you were told. Keep to lawful ways: do not obtain someone's phone records or bank details, and do not follow them.",
      },
      { t: "h2", text: "When to get a professional" },
      {
        t: "p",
        text: "Verification becomes hard when the person lives in another city or abroad, when the family will not cooperate, or when you simply cannot judge the answers you are getting. A professional can check an employer, an institution or a locality discreetly, and compare what was claimed with what holds up. Our [pre-matrimonial investigation service](/services/pre-matrimonial-verification) does exactly this, and our [online research](/services/online-research-digital-presence) can check public profiles and records. We serve families in Chennai, [Coimbatore](/detective-agency-coimbatore) and [Madurai](/detective-agency-madurai) and across Tamil Nadu, and we explain the scope before any work begins.",
      },
      {
        t: "p",
        text: "One example: in a case from rural Thanjavur district, the groom's family had given his age as 34, but verification found he was 46 and had some medical problems. The father could decide on the facts. You can read it and other cases on our [cases page](/cases).",
      },
    ],
  },
  {
    slug: "is-hiring-private-detective-legal-india",
    title: "Is Hiring a Private Detective Legal in India?",
    seoTitle: "Is Hiring a Private Detective Legal? | TRUE DETECTIVE",
    description:
      "What is lawful when you hire a private detective in India, what is not, and how to tell a lawful investigator from one who puts you at legal risk.",
    published: "2026-10-14",
    readMinutes: 6,
    services: ["surveillance", "post-marriage-investigation", "litigation-support-fact-finding"],
    body: [
      {
        t: "p",
        text: "Short answer: yes, hiring a private detective is generally lawful in India, but what the detective does must also be lawful. A client who asks for, or knowingly benefits from, an unlawful method can face legal trouble along with the detective. This post gives a plain overview and is not legal advice. For your own situation, speak to a lawyer.",
      },
      { t: "h2", text: "Is there a law that licenses detectives?" },
      {
        t: "p",
        text: "To our knowledge, there is no central law in India that licenses or regulates private investigators as such. The Private Security Agencies (Regulation) Act, 2005 governs private security guard agencies, which is a different business. Because of this, a licence for security services should not be mistaken for permission to investigate. You should ask any agency how it operates, who is responsible for its work, and what its written terms are.",
      },
      { t: "h2", text: "What is generally lawful" },
      {
        t: "ul",
        items: [
          "Verifying identity, education and employment with institutions and employers.",
          "Researching public records, court records and information that is openly available online.",
          "Observing a person in a public place, when it is done without harassment.",
          "Interviewing people who are willing to speak.",
          "Inspecting your own home, office or vehicle for hidden cameras and listening devices.",
          "Preparing a clear, factual report for you or your lawyer.",
        ],
      },
      { t: "h2", text: "What is not lawful" },
      {
        t: "ul",
        items: [
          "Tapping phones or obtaining call records, messages or bank statements without lawful authority.",
          "Hacking into email, social media or devices.",
          "Entering private property, or following someone in a way that amounts to stalking.",
          "Secretly recording someone in a place where they have a reasonable expectation of privacy.",
          "Impersonating a police officer, bank employee or other official to extract information.",
        ],
      },
      {
        t: "p",
        text: "The Supreme Court has held privacy to be a fundamental right, and the law now has specific provisions on stalking, voyeurism, unauthorised access to computers and the handling of personal data. An agency that offers to get call details or bank details for a fee is offering something that is likely to be illegal, however it is described.",
      },
      { t: "h2", text: "Can a detective's report be used in court?" },
      {
        t: "p",
        text: "A report is usually not evidence on its own. A court generally needs the people who gathered facts to be examined as witnesses, and unlawfully obtained material can hurt your case. Lawful, well-documented fact-finding is far more useful to your lawyer. Our [litigation support and fact-finding](/services/litigation-support-fact-finding) work is built around that.",
      },
      { t: "h2", text: "Questions to ask before you hire" },
      {
        t: "ol",
        items: [
          "Which methods will you use, and which will you refuse to use?",
          "Will the terms, scope and fees be in writing?",
          "How will my information be kept confidential?",
          "What will the report contain, and will it be suitable for my lawyer?",
        ],
      },
      {
        t: "p",
        text: "We work within the law: our [surveillance service](/services/surveillance) and [post-marriage investigation](/services/post-marriage-investigation) are assessed against applicable laws for each assignment, and we do not undertake unlawful surveillance, unauthorised access to accounts or devices, hacking or impersonation.",
      },
    ],
  },
  {
    slug: "private-investigation-cost-chennai",
    title: "What Affects the Cost of a Private Investigation in Chennai?",
    seoTitle: "Private Detective Cost in Chennai | TRUE DETECTIVE",
    description:
      "What decides the cost of a private investigation in Chennai, how to compare quotes fairly, and which questions to ask before you pay anything.",
    published: "2026-09-23",
    readMinutes: 5,
    services: ["pre-matrimonial-verification", "employment-verification", "surveillance"],
    body: [
      {
        t: "p",
        text: "The first question most people ask is how much an investigation costs. The honest answer is that it depends, and that a fixed price quoted before anyone has understood your matter should make you cautious. We do not publish a price list, because two assignments with the same name can need very different amounts of work. This post explains what moves the cost, so you can compare quotes sensibly.",
      },
      { t: "h2", text: "What decides the cost of a private detective in Chennai" },
      {
        t: "ul",
        items: [
          "The type of assignment. A verification of a single document or employer is a different job from a multi-week surveillance.",
          "The number of claims or people to be checked.",
          "How much fieldwork is needed, including time on the ground and travel to other districts.",
          "Where the work is. Matters in Chennai differ from those that need enquiries in another district such as Coimbatore, Madurai or a village.",
          "How quickly you need findings.",
          "The detail and format of the report you need, for example if it must support a lawyer.",
        ],
      },
      { t: "h2", text: "Desk work and fieldwork are not the same" },
      {
        t: "p",
        text: "Many verification assignments, such as an [employment background check](/services/employment-verification), rely largely on record checks and enquiries with institutions, and many are finished within days. A [surveillance assignment](/services/surveillance) needs people on the ground for hours, and its scope can change as facts emerge. Ask whether a quote is for the whole assignment or for a limited period.",
      },
      { t: "h2", text: "How to compare quotes fairly" },
      {
        t: "ol",
        items: [
          "Ask each agency to describe the scope in writing: what will be done, for how long and what you will receive.",
          "Check whether travel and other expenses are included or charged separately.",
          "Ask what happens if the matter needs more work than planned, and who decides.",
          "Be careful of any quote that is far below the others, or that guarantees a result.",
          "Do not pay the whole amount before anyone has understood your matter.",
        ],
      },
      { t: "h2", text: "What a good first conversation looks like" },
      {
        t: "p",
        text: "A reliable agency will listen to your situation, tell you what can and cannot be done lawfully, and explain the likely scope and effort before beginning. That is how we work: the first confidential consultation is for understanding your requirement, and we explain the scope before any work begins. For a matter such as a [pre-matrimonial verification](/services/pre-matrimonial-verification), we list each claim you want checked so the scope is clear from the start.",
      },
      {
        t: "p",
        text: "If you would like a conversation about your matter, [contact us](/contact) and we will explain what we would do and what it would involve.",
      },
    ],
  },
  {
    slug: "how-to-spot-a-fake-detective-agency",
    title: "How to Spot a Fake Detective Agency",
    description:
      "Warning signs of an unreliable or fake detective agency, from guaranteed results to illegal methods, and what a trustworthy agency does differently.",
    published: "2026-09-09",
    readMinutes: 5,
    services: [
      "pre-matrimonial-verification",
      "post-marriage-investigation",
      "money-fraud-unpaid-loan-tracing",
    ],
    body: [
      {
        t: "p",
        text: "People who need a detective are often worried, in a hurry and unwilling to ask for proof, and that is the situation unreliable agencies rely on. Directory listings and search results mix good and bad providers, and impressive claims cost nothing to write. Here are the warning signs we would look for if we were the client.",
      },
      { t: "h2", text: "Ten red flags" },
      {
        t: "ol",
        items: [
          "A guaranteed result. No honest investigator can promise what the facts will show.",
          "An offer to get call records, bank statements or location data of another person. That is likely to be illegal, and you may be exposed along with the agency.",
          "No written agreement, no scope and no clear fee terms.",
          "A demand for the full fee in advance, in cash, before anyone has understood your matter.",
          "Vague claims of government recognition, awards or certifications that cannot be checked, or certificates that contradict one another.",
          "No real office address, or a business that exists only as a listing or a phone number.",
          "Pressure to decide today, or fear used to close the deal.",
          "Reviews that are all five stars with no detail, or testimonials that look copied from other sites.",
          "No explanation of how information will be kept confidential.",
          "A report that is only an oral account, with no written findings or sources.",
        ],
      },
      { t: "h2", text: "What a trustworthy agency does" },
      {
        t: "ul",
        items: [
          "Listens first and explains what can and cannot be done within the law.",
          "Explains the scope and the likely effort before work begins.",
          "Is open about where it is based and how it serves other cities. For instance, we are based in Kolathur, Chennai, and we serve clients in [Coimbatore](/detective-agency-coimbatore) and [Madurai](/detective-agency-madurai) without a branch there, and we say that plainly.",
          "Gives you a written, factual report that separates what was verified from what could not be.",
          "States what it will not do.",
        ],
      },
      { t: "h2", text: "A quick check you can do in ten minutes" },
      {
        t: "ol",
        items: [
          "Search the agency's name with the word reviews, and read beyond the first page.",
          "Look for a real address and visit or video-call if you can.",
          "Ask for the terms and scope in writing.",
          "Ask which methods it will not use. A good answer is specific.",
          "Ask how it would approach your matter, for example a [post-marriage concern](/services/post-marriage-investigation) or an [unpaid loan](/services/money-fraud-unpaid-loan-tracing), and see whether the answer is clear and lawful.",
        ],
      },
      {
        t: "p",
        text: "If something feels wrong, trust that, and take time. A trustworthy agency will not mind. Our guide to [choosing the right detective agency](/blog/how-to-choose-the-right-detective-agency) sets out what to look for instead. If you want to talk through your situation with us, [contact us](/contact) for a confidential conversation.",
      },
    ],
  },
];

export const blogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);

/** "15 December 2026", fixed to UTC so server and browser print the same date. */
export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
