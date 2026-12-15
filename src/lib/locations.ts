// Content for the Coimbatore and Madurai pages and the district pages (/areas/{district}).
//
// Our office is in Kolathur, Chennai. Outside Chennai we are "serving" these places: we
// do not claim a branch there. Keep that wording when editing, and keep each entry specific
// to its place so the pages are not copies of one another.

export const districtSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export type Faq = { q: string; a: string };

export type CityPage = {
  slug: "coimbatore" | "madurai";
  name: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  hero: string;
  intro: string[];
  localities: string[];
  /** Situations where verification or investigation commonly matters in this city. */
  contexts: { title: string; text: string; service: string }[];
  /** How an assignment works for a client based here. */
  howWeWork: { title: string; text: string }[];
  faqs: Faq[];
  /** District slugs shown as "nearby" links. */
  nearby: string[];
};

export const cityPages: CityPage[] = [
  {
    slug: "coimbatore",
    name: "Coimbatore",
    path: "/detective-agency-coimbatore",
    title: "Detective Agency in Coimbatore | TRUE DETECTIVE",
    description:
      "Private detective services for clients in Coimbatore: matrimonial checks, employee verification, fraud and loan tracing. Serving from our Chennai office.",
    h1: "Detective Agency Serving Coimbatore",
    hero: "Confidential matrimonial, employee, business and personal investigations for clients in Coimbatore and the Kongu region, handled by TRUE DETECTIVE from our office in Chennai.",
    intro: [
      "Coimbatore is a city of manufacturing units, textile mills, pump and motor makers, hospitals, colleges and a growing IT belt. Families here are close-knit and business runs on trust, which is exactly why a claim that cannot be checked is so risky: a groom's job in another city, a supplier's credit standing, a new hire's last employer.",
      "TRUE DETECTIVE is a private investigation agency based in Kolathur, Chennai. We serve clients in Coimbatore: we do not have a branch there, and we say so plainly. Consultations take place by phone or WhatsApp, records and online checks are done from our office, and field enquiries in the city are arranged as each assignment requires.",
    ],
    localities: [
      "RS Puram",
      "Gandhipuram",
      "Saibaba Colony",
      "Race Course",
      "Peelamedu",
      "Singanallur",
      "Saravanampatti",
      "Ganapathy",
      "Vadavalli",
      "Podanur",
    ],
    contexts: [
      {
        title: "Hiring for factories, hospitals and IT firms",
        text: "Manufacturing units, hospitals and companies around Peelamedu and Saravanampatti hire in volume. We verify identity, address, education, previous employment and references before an offer, and look into existing staff where there is a specific concern.",
        service: "employment-verification",
      },
      {
        title: "Credit and dealer checks for local businesses",
        text: "Small and mid-sized manufacturers and traders often supply goods on credit. Before you extend it, we can check a buyer's reputation, borrowing and unpaid dues, and trace the person and assets where payment has already stopped.",
        service: "debt-loan-exposure-verification",
      },
      {
        title: "Alliances where the groom or bride works elsewhere",
        text: "Many Coimbatore families arrange marriages with someone working in Bengaluru, Chennai or abroad, where nothing can be seen first-hand. We check the job, income, education, family standing and habits that were described, and report what holds up and what does not.",
        service: "pre-matrimonial-verification",
      },
      {
        title: "Protecting office and workshop information",
        text: "Product designs, price lists and tender details are valuable to a competitor. We inspect offices, workshops, homes and vehicles for concealed cameras, microphones and trackers.",
        service: "hidden-device-detection",
      },
    ],
    howWeWork: [
      {
        title: "Consultation by phone or WhatsApp",
        text: "Tell us what happened and what you need to know. You do not need to travel to Chennai to begin.",
      },
      {
        title: "Desk work from our office",
        text: "Record checks, online research and document verification are carried out remotely, so they do not add travel to your assignment.",
      },
      {
        title: "Field enquiries where needed",
        text: "Where a check must be made on the ground in Coimbatore, we arrange it for that assignment, within the law and with discretion.",
      },
      {
        title: "A written, confidential report",
        text: "Findings reach you in writing, with what was verified, what could not be, and what we were told against what we found.",
      },
    ],
    faqs: [
      {
        q: "Do you have an office in Coimbatore?",
        a: "No. TRUE DETECTIVE is based in Kolathur, Chennai. We serve clients in Coimbatore by phone and WhatsApp, with desk checks done from our office and field enquiries arranged in the city as an assignment needs.",
      },
      {
        q: "Can I begin an assignment without coming to Chennai?",
        a: "Yes. The first confidential consultation, the sharing of details and the delivery of the report can all be done remotely. Original documents, if any are needed, can be handled by courier or scan.",
      },
      {
        q: "How much does an investigation in Coimbatore cost?",
        a: "It depends on the type of assignment, how long it is likely to take and how much fieldwork is needed. We explain the scope and the likely effort during the first consultation, before any work begins.",
      },
      {
        q: "Do you also cover Tiruppur, Erode and Salem?",
        a: "Yes. We serve clients across Tamil Nadu, including the Kongu districts around Coimbatore. See our district pages for each.",
      },
    ],
    nearby: ["tiruppur", "erode", "nilgiris", "salem", "karur", "namakkal"],
  },
  {
    slug: "madurai",
    name: "Madurai",
    path: "/detective-agency-madurai",
    title: "Detective Agency in Madurai | TRUE DETECTIVE",
    description:
      "Private detective services for clients in Madurai: pre and post matrimonial checks, employee verification, insurance and fraud enquiries. Serving from Chennai.",
    h1: "Detective Agency Serving Madurai",
    hero: "Confidential matrimonial, employee, business and personal investigations for clients in Madurai and the southern districts, handled by TRUE DETECTIVE from our office in Chennai.",
    intro: [
      "Madurai is the trading, education and medical centre of the south. Its wholesale markets, jewellery and textile showrooms, hospitals and colleges draw people from Theni, Sivagangai, Virudhunagar, Ramanathapuram and beyond, and families here often arrange marriages and business dealings across several districts, where a claim is hard to check on your own.",
      "TRUE DETECTIVE is a private investigation agency based in Kolathur, Chennai. We serve clients in Madurai: we do not have a branch there, and we say so plainly. You can brief us by phone or WhatsApp, we carry out records and online checks from our office, and field enquiries in the city and nearby districts are arranged as each assignment requires.",
    ],
    localities: [
      "Anna Nagar",
      "KK Nagar",
      "Simmakkal",
      "Tallakulam",
      "Thirunagar",
      "Goripalayam",
      "Villapuram",
      "Mattuthavani",
      "Thiruparankundram",
      "Pasumalai",
    ],
    contexts: [
      {
        title: "Alliances across several districts",
        text: "A match may be proposed through relatives in one district for a groom living in another, or working in Chennai or the Gulf. We verify the age, education, job, income, family background and habits that were described, and report the difference between claims and facts.",
        service: "pre-matrimonial-verification",
      },
      {
        title: "Concerns after the wedding",
        text: "Where a spouse's conduct, finances or undisclosed past cause worry, we carry out lawful, discreet fact-finding and give you a confidential report you can take advice on.",
        service: "post-marriage-investigation",
      },
      {
        title: "Showrooms, hospitals and wholesale trade",
        text: "Retail showrooms, hospitals and wholesale firms around Simmakkal and Anna Nagar handle cash and stock. We verify staff before they are hired and look into discrepancies involving existing employees.",
        service: "employment-verification",
      },
      {
        title: "Accident and insurance claims",
        text: "Madurai sits on busy highways between the southern districts. We provide independent fact-finding on accident circumstances so that genuine claims are supported and doubtful ones are examined fairly.",
        service: "insurance-claim-investigation",
      },
      {
        title: "Land and family disputes",
        text: "Disputes over property and family matters need facts before they reach a lawyer. We support litigation with fact-finding, background on the parties and case-ready findings.",
        service: "litigation-support-fact-finding",
      },
    ],
    howWeWork: [
      {
        title: "Consultation by phone or WhatsApp",
        text: "Describe your situation and what you need to know. There is no need to travel to Chennai to begin.",
      },
      {
        title: "Desk work from our office",
        text: "Record checks, online research and document verification are done remotely, so they add no travel to your assignment.",
      },
      {
        title: "Field enquiries where needed",
        text: "Where something must be checked on the ground in Madurai or a neighbouring district, we arrange it for that assignment, within the law and with discretion.",
      },
      {
        title: "A written, confidential report",
        text: "You receive written findings: what was verified, what could not be, and how it compares with what you were told.",
      },
    ],
    faqs: [
      {
        q: "Do you have an office in Madurai?",
        a: "No. TRUE DETECTIVE is based in Kolathur, Chennai. We serve clients in Madurai by phone and WhatsApp, with desk checks done from our office and field enquiries arranged locally as an assignment needs.",
      },
      {
        q: "Can you check a groom or bride from a village near Madurai?",
        a: "Yes. We take matrimonial verification assignments across the southern districts, including smaller towns and villages. Where the family lives matters for planning the fieldwork, so tell us the place when you contact us.",
      },
      {
        q: "How long will an investigation take?",
        a: "It depends on the assignment. Many verification assignments are completed within days, and we aim to deliver confidential findings within 3 weeks. We give a realistic timeline when we discuss your requirement.",
      },
      {
        q: "Is everything kept confidential?",
        a: "Yes. Confidentiality and discretion are fundamental to our approach, subject to applicable legal requirements. Your details are shared only as appropriate.",
      },
    ],
    nearby: ["theni", "dindigul", "sivagangai", "virudhunagar", "ramanathapuram", "tirunelveli"],
  },
];

export const cityBySlug = (slug: string) => cityPages.find((c) => c.slug === slug);

// ---------------------------------------------------------------------------------------
// Districts
// ---------------------------------------------------------------------------------------

export type Region =
  | "Chennai metropolitan belt"
  | "Northern Tamil Nadu"
  | "Kongu (western) Tamil Nadu"
  | "Cauvery delta and central Tamil Nadu"
  | "Southern Tamil Nadu";

export type DistrictInfo = {
  name: string;
  region: Region;
  /** District headquarters / main town. */
  seat: string;
  /** Towns and localities named on the page. */
  places: string[];
  /** One sentence on what the district is known for. */
  profile: string;
  /** Situations where verification matters here, tied to that profile. */
  angles: { text: string; service: string }[];
};

const d = (
  name: string,
  region: Region,
  seat: string,
  places: string[],
  profile: string,
  angles: [string, string][],
): DistrictInfo => ({
  name,
  region,
  seat,
  places,
  profile,
  angles: angles.map(([text, service]) => ({ text, service })),
});

const CHN: Region = "Chennai metropolitan belt";
const NTH: Region = "Northern Tamil Nadu";
const KON: Region = "Kongu (western) Tamil Nadu";
const DEL: Region = "Cauvery delta and central Tamil Nadu";
const STH: Region = "Southern Tamil Nadu";

export const districtInfo: DistrictInfo[] = [
  d(
    "Ariyalur",
    DEL,
    "Ariyalur",
    ["Ariyalur", "Jayankondam", "Sendurai", "Udayarpalayam"],
    "known for its limestone and cement industry and for farming villages spread across the district.",
    [
      [
        "Cement and mining firms hire contract labour and drivers; we verify identity, address and past work before they join.",
        "employment-verification",
      ],
      [
        "Families in farming villages often arrange alliances through relatives; we check the details of a groom or bride who lives or works elsewhere.",
        "pre-matrimonial-verification",
      ],
    ],
  ),
  d(
    "Chengalpattu",
    CHN,
    "Chengalpattu",
    ["Chengalpattu", "Maraimalai Nagar", "Guduvanchery", "Mahabalipuram", "Madurantakam"],
    "a fast-growing district on Chennai's southern edge, with auto and electronics plants, housing colonies and the Mahabalipuram coast.",
    [
      [
        "Plants at Maraimalai Nagar and nearby estates hire at scale; background checks reduce hiring risk.",
        "employment-verification",
      ],
      [
        "New housing and plot purchases around Guduvanchery involve large sums; we can verify the seller and background of the parties before you pay.",
        "online-research-digital-presence",
      ],
    ],
  ),
  d(
    "Chennai",
    CHN,
    "Chennai",
    ["T. Nagar", "Anna Nagar", "Adyar", "Velachery", "Porur", "Mylapore", "Kolathur"],
    "the state capital and our home base, with the widest mix of corporate, family and personal assignments.",
    [
      [
        "Corporate hiring, vendor and fraud matters are concentrated here; we handle them from our Kolathur office.",
        "corporate-intelligence",
      ],
      [
        "Families across the city's neighbourhoods ask us to verify alliances and look into concerns after marriage.",
        "pre-matrimonial-verification",
      ],
    ],
  ),
  d(
    "Cuddalore",
    NTH,
    "Cuddalore",
    ["Cuddalore", "Chidambaram", "Neyveli", "Panruti", "Virudhachalam"],
    "a coastal district with a port, a chemical industrial estate near Cuddalore and the Neyveli lignite complex.",
    [
      [
        "Industrial and contract employment around Neyveli and the Cuddalore estate calls for identity and previous-employment checks.",
        "employment-verification",
      ],
      [
        "Accident and claim matters on the busy coastal highway can be examined independently.",
        "insurance-claim-investigation",
      ],
    ],
  ),
  d(
    "Dharmapuri",
    NTH,
    "Dharmapuri",
    ["Dharmapuri", "Harur", "Palacode", "Pennagaram", "Hogenakkal"],
    "an agricultural district on the Karnataka border, known for mango growing and the Hogenakkal falls.",
    [
      [
        "Many families have members working in Bengaluru or Hosur; we verify what was said about a job and income there.",
        "pre-matrimonial-verification",
      ],
      [
        "When a family member loses contact after moving for work, we carry out structured tracing alongside the police.",
        "missing-person-tracing",
      ],
    ],
  ),
  d(
    "Dindigul",
    STH,
    "Dindigul",
    ["Dindigul", "Palani", "Kodaikanal", "Oddanchatram", "Natham"],
    "known for its lock-making and leather trades, the Palani temple and the hill town of Kodaikanal.",
    [
      [
        "Hospitality and pilgrim-services businesses at Palani and Kodaikanal take on seasonal staff who should be verified.",
        "employment-verification",
      ],
      [
        "Small manufacturers and traders extend credit routinely; we check a buyer's standing before dues build up.",
        "debt-loan-exposure-verification",
      ],
    ],
  ),
  d(
    "Erode",
    KON,
    "Erode",
    ["Erode", "Bhavani", "Gobichettipalayam", "Perundurai", "Sathyamangalam"],
    "a textile, handloom and turmeric-trading district on the Kaveri.",
    [
      [
        "Textile and turmeric traders work on credit and trust; we check dealers and unpaid dues before and after a dispute.",
        "money-fraud-unpaid-loan-tracing",
      ],
      [
        "Mills and factories around Perundurai hire many workers; verification protects against false credentials.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Kallakurichi",
    NTH,
    "Kallakurichi",
    ["Kallakurichi", "Chinnasalem", "Sankarapuram", "Ulundurpet"],
    "a farming district known for sugarcane, with towns along the Chennai-Salem highway corridor.",
    [
      [
        "Families arrange alliances widely through relatives; we verify a prospective spouse who works in a city.",
        "pre-matrimonial-verification",
      ],
      [
        "Sugar and agro-processing businesses that hire seasonally can check workers' backgrounds.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Kanchipuram",
    CHN,
    "Kanchipuram",
    ["Kanchipuram", "Sriperumbudur", "Kundrathur", "Walajabad"],
    "the temple and silk-saree town, and the home of the Sriperumbudur industrial corridor with its auto and electronics plants.",
    [
      [
        "Silk traders and weavers deal in high-value goods on credit; we check parties and trace unpaid amounts.",
        "money-fraud-unpaid-loan-tracing",
      ],
      [
        "Factories along the Sriperumbudur corridor screen large numbers of hires.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Kanniyakumari",
    STH,
    "Nagercoil",
    ["Nagercoil", "Marthandam", "Thuckalay", "Colachel", "Kanniyakumari"],
    "the southern tip of India, known for rubber and coconut farming, fishing and tourism, with many families having members abroad.",
    [
      [
        "Alliances often involve a groom or bride working in the Gulf or elsewhere abroad, where claims cannot be seen first-hand; we verify them.",
        "pre-matrimonial-verification",
      ],
      [
        "Families with a spouse overseas may need discreet fact-finding about conduct or finances at home.",
        "post-marriage-investigation",
      ],
    ],
  ),
  d(
    "Karur",
    KON,
    "Karur",
    ["Karur", "Kulithalai", "Aravakurichi", "Pugalur"],
    "known for home-textile exports and bus-body building on the Amaravathi and Kaveri.",
    [
      [
        "Exporters and workshops depend on trusted staff and suppliers; we verify both.",
        "corporate-intelligence",
      ],
      [
        "Business partnerships and credit arrangements go wrong when a party's background was misdescribed; we check it first.",
        "online-research-digital-presence",
      ],
    ],
  ),
  d(
    "Krishnagiri",
    NTH,
    "Krishnagiri",
    ["Krishnagiri", "Hosur", "Denkanikottai", "Shoolagiri", "Pochampalli"],
    "a district on the Karnataka border, with the Hosur industrial hub close to Bengaluru and farms producing mango and flowers.",
    [
      [
        "Hosur's factories and its commuter workforce make employee background verification a regular need.",
        "employment-verification",
      ],
      [
        "Hosur sits close to Bengaluru, so alliances and jobs often span two states; we verify across both.",
        "pre-matrimonial-verification",
      ],
    ],
  ),
  d(
    "Mayiladuthurai",
    DEL,
    "Mayiladuthurai",
    ["Mayiladuthurai", "Sirkazhi", "Kuthalam", "Tharangambadi"],
    "a Cauvery delta district of temple towns and paddy farms, created in 2020 from Nagapattinam district.",
    [
      [
        "Delta farming families often arrange alliances with partners in distant cities; we check the claims made.",
        "pre-matrimonial-verification",
      ],
      [
        "Land and inheritance disputes need documented facts before they reach a lawyer.",
        "litigation-support-fact-finding",
      ],
    ],
  ),
  d(
    "Nagapattinam",
    DEL,
    "Nagapattinam",
    ["Nagapattinam", "Velankanni", "Vedaranyam", "Keezhvelur", "Nagore"],
    "a coastal district with a fishing harbour and the Velankanni and Nagore pilgrimage towns, where many families have members working abroad.",
    [
      [
        "Families with a spouse overseas may need discreet, lawful fact-finding at home.",
        "post-marriage-investigation",
      ],
      [
        "Pilgrim hospitality and fishing-related businesses hire and trade on credit; we verify staff and counterparties.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Namakkal",
    KON,
    "Namakkal",
    ["Namakkal", "Rasipuram", "Tiruchengode", "Paramathi Velur", "Kolli Hills"],
    "known for trucking, poultry and egg production and rig and borewell operators.",
    [
      [
        "Transport and trucking firms depend on trustworthy drivers; we verify identity, address and past record.",
        "employment-verification",
      ],
      [
        "Poultry and transport businesses are paid on credit; we check dealers and help trace unpaid dues.",
        "money-fraud-unpaid-loan-tracing",
      ],
    ],
  ),
  d(
    "Nilgiris",
    KON,
    "Udhagamandalam (Ooty)",
    ["Udhagamandalam (Ooty)", "Coonoor", "Kotagiri", "Gudalur"],
    "a hill district of tea estates, tourism and hospitality, bordering Kerala and Karnataka.",
    [
      [
        "Hotels, resorts and estates hire seasonal staff and managers; we verify credentials and references.",
        "employment-verification",
      ],
      [
        "Property and estate dealings in the hills benefit from checking the seller and the parties involved.",
        "online-research-digital-presence",
      ],
    ],
  ),
  d(
    "Perambalur",
    DEL,
    "Perambalur",
    ["Perambalur", "Veppanthattai", "Kunnam", "Alathur"],
    "a small central district known for cotton, small onion farming and the Perambalur-Ariyalur cement belt.",
    [
      [
        "Farming families arrange marriages through wide relative networks; we verify what the other side has said.",
        "pre-matrimonial-verification",
      ],
      [
        "Local businesses that hire a few key staff can check their backgrounds before trusting them with cash or stock.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Pudukkottai",
    DEL,
    "Pudukkottai",
    ["Pudukkottai", "Aranthangi", "Alangudi", "Gandarvakottai"],
    "a central district of villages from which many people work in the Gulf and Southeast Asia.",
    [
      [
        "Overseas workers marry through family contacts; we verify the job, status and background claimed abroad where records allow.",
        "pre-matrimonial-verification",
      ],
      [
        "Families that lose contact with someone working overseas can ask for structured tracing.",
        "missing-person-tracing",
      ],
    ],
  ),
  d(
    "Ramanathapuram",
    STH,
    "Ramanathapuram",
    ["Ramanathapuram", "Rameswaram", "Paramakudi", "Kamuthi", "Mudukulathur"],
    "a coastal district known for the Rameswaram pilgrimage, fishing and its many families working overseas.",
    [
      [
        "Alliances with partners living or working abroad cannot be checked in person; we verify the claims made.",
        "pre-matrimonial-verification",
      ],
      [
        "Pilgrim lodging and trade businesses at Rameswaram hire seasonal workers who can be verified.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Ranipet",
    NTH,
    "Ranipet",
    ["Ranipet", "Arcot", "Walajapet", "Arakkonam", "Sholinghur"],
    "known for leather and tannery units, a SIPCOT industrial estate and the Arakkonam rail junction.",
    [
      [
        "Tanneries and factories hire many workers; we verify identity and past employment.",
        "employment-verification",
      ],
      [
        "Export-linked units buy and sell on credit; we check counterparties and support recovery enquiries.",
        "debt-loan-exposure-verification",
      ],
    ],
  ),
  d(
    "Salem",
    KON,
    "Salem",
    ["Salem", "Attur", "Mettur", "Omalur", "Edappadi", "Yercaud"],
    "known for steel, sago, textiles and silver ornaments, with the Mettur dam and the Yercaud hill station.",
    [
      [
        "Steel and sago businesses extend trade credit; we check dealers before they owe and trace those who have stopped paying.",
        "money-fraud-unpaid-loan-tracing",
      ],
      [
        "Alliances between Salem families and partners in Coimbatore or Bengaluru are common; we verify the claims.",
        "pre-matrimonial-verification",
      ],
    ],
  ),
  d(
    "Sivagangai",
    STH,
    "Sivagangai",
    ["Sivagangai", "Karaikudi", "Devakottai", "Manamadurai", "Thirupathur"],
    "home to Karaikudi and the Chettinad region, known for business families and heritage houses, with many members trading abroad.",
    [
      [
        "Family business partnerships and alliances in Chettinad span countries; we verify the facts of a party's standing.",
        "online-research-digital-presence",
      ],
      [
        "Property and family disputes involving heritage houses and land need documented facts.",
        "litigation-support-fact-finding",
      ],
    ],
  ),
  d(
    "Tenkasi",
    STH,
    "Tenkasi",
    ["Tenkasi", "Courtallam", "Sankarankovil", "Puliyangudi", "Sengottai"],
    "a district at the foot of the Western Ghats on the Kerala border, known for the Courtallam falls, spices and farming.",
    [
      [
        "Alliances with partners across the Kerala border involve two states' records; we verify what was claimed.",
        "pre-matrimonial-verification",
      ],
      [
        "Trade across the border runs on credit; we check counterparties first.",
        "debt-loan-exposure-verification",
      ],
    ],
  ),
  d(
    "Thanjavur",
    DEL,
    "Thanjavur",
    ["Thanjavur", "Kumbakonam", "Pattukkottai", "Papanasam", "Orathanadu"],
    "the rice bowl of Tamil Nadu and a city of temples, with Kumbakonam and the Tanjore painting tradition.",
    [
      [
        "Farming families in rural villages arrange marriages on word of mouth; we have verified a groom's age and health in a Thanjavur-district case, and the same checks are available to you.",
        "pre-matrimonial-verification",
      ],
      [
        "Traders in Kumbakonam and Thanjavur sell on credit; we check a buyer's background first.",
        "debt-loan-exposure-verification",
      ],
    ],
  ),
  d(
    "Theni",
    STH,
    "Theni",
    ["Theni", "Bodinayakanur", "Periyakulam", "Cumbum", "Uthamapalayam"],
    "a district on the Kerala border known for cardamom, grapes and banana, with the Meghamalai and Suruli hills.",
    [
      [
        "Plantation and spice traders work with workers and agents from Kerala; we verify identity and prior work.",
        "employment-verification",
      ],
      [
        "Alliances with families across the border call for verification of claimed jobs and property.",
        "pre-matrimonial-verification",
      ],
    ],
  ),
  d(
    "Thiruvallur",
    CHN,
    "Thiruvallur",
    ["Thiruvallur", "Avadi", "Ponneri", "Gummidipoondi", "Tiruttani", "Poonamallee"],
    "a district on Chennai's northern edge with large industrial estates, defence factories and a long coast.",
    [
      [
        "Industrial estates at Gummidipoondi and Avadi hire at scale and benefit from background checks.",
        "employment-verification",
      ],
      [
        "Suppliers to the estates deal in credit; we check parties and trace unpaid amounts.",
        "money-fraud-unpaid-loan-tracing",
      ],
    ],
  ),
  d(
    "Thiruvarur",
    DEL,
    "Thiruvarur",
    ["Thiruvarur", "Mannargudi", "Needamangalam", "Thiruthuraipoondi"],
    "a Cauvery delta district known for its Thyagaraja temple and paddy farming.",
    [
      [
        "Delta families arrange marriages with partners working far away; we check job, income and background claims.",
        "pre-matrimonial-verification",
      ],
      [
        "Farm-land and inheritance disputes benefit from documented fact-finding.",
        "litigation-support-fact-finding",
      ],
    ],
  ),
  d(
    "Thoothukudi",
    STH,
    "Thoothukudi",
    ["Thoothukudi", "Tiruchendur", "Kovilpatti", "Srivaikuntam", "Kayalpattinam"],
    "a port city with salt pans, shipping and industry, plus the Tiruchendur temple and Kovilpatti's match and farming trade.",
    [
      [
        "Port, shipping and industrial employers hire under pressure and need quick, thorough verification.",
        "employment-verification",
      ],
      [
        "Cargo and trade disputes need independent fact-finding before a claim or case.",
        "insurance-claim-investigation",
      ],
    ],
  ),
  d(
    "Tiruchirappalli",
    DEL,
    "Tiruchirappalli",
    ["Tiruchirappalli", "Srirangam", "Thiruverumbur", "Lalgudi", "Manapparai", "Musiri"],
    "a central hub of education, engineering and the BHEL complex, with the Srirangam temple and a large student population.",
    [
      [
        "Colleges, hostels and institutes at Trichy involve young people far from home; we handle lost-contact and welfare enquiries.",
        "missing-person-tracing",
      ],
      [
        "Engineering and service employers hire graduates whose degrees should be confirmed.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Tirunelveli",
    STH,
    "Tirunelveli",
    ["Tirunelveli", "Palayamkottai", "Ambasamudram", "Nanguneri", "Cheranmahadevi"],
    "a southern city of education and banking, known for Tirunelveli halwa and wind energy in the nearby hills.",
    [
      [
        "Colleges and coaching centres in Palayamkottai draw students from several districts; we help with lost-contact enquiries.",
        "missing-person-tracing",
      ],
      [
        "Alliances between Tirunelveli families and partners working in Chennai or Bengaluru call for verification of jobs and income.",
        "pre-matrimonial-verification",
      ],
    ],
  ),
  d(
    "Tirupattur",
    NTH,
    "Tirupattur",
    ["Tirupattur", "Ambur", "Vaniyambadi", "Jolarpet", "Natrampalli"],
    "known for leather, tanning and footwear in Ambur and Vaniyambadi.",
    [
      [
        "Leather and footwear units hire skilled and contract labour; we verify identity and prior employment.",
        "employment-verification",
      ],
      [
        "Export-linked trade runs on credit; we check counterparties and help trace unpaid dues.",
        "debt-loan-exposure-verification",
      ],
    ],
  ),
  d(
    "Tiruppur",
    KON,
    "Tiruppur",
    ["Tiruppur", "Avinashi", "Palladam", "Dharapuram", "Udumalpet"],
    "the knitwear and garment export hub, with a large migrant and local workforce.",
    [
      [
        "Garment units hire many workers, including migrants; we verify identity, address and previous employers.",
        "employment-verification",
      ],
      [
        "Exporters and job-workers trade on credit; we check buyers and agents before dues build up.",
        "debt-loan-exposure-verification",
      ],
    ],
  ),
  d(
    "Tiruvannamalai",
    NTH,
    "Tiruvannamalai",
    ["Tiruvannamalai", "Arani", "Cheyyar", "Polur", "Vandavasi"],
    "a temple district drawing large pilgrim crowds, with Arani silk weaving and an industrial estate at Cheyyar.",
    [
      [
        "Hospitality and lodging businesses around the temple take on seasonal staff who should be verified.",
        "employment-verification",
      ],
      [
        "Silk weavers and traders deal in valuable goods on credit; we check parties and trace unpaid amounts.",
        "money-fraud-unpaid-loan-tracing",
      ],
    ],
  ),
  d(
    "Vellore",
    NTH,
    "Vellore",
    ["Vellore", "Katpadi", "Gudiyatham", "Sathuvachari", "Bagayam"],
    "a city known for CMC Hospital and VIT University, with a large student and patient population.",
    [
      [
        "Students and patients' families travel from afar; we assist with lost-contact tracing.",
        "missing-person-tracing",
      ],
      [
        "Hospitals and institutions hire clinical, administrative and support staff who should be verified.",
        "employment-verification",
      ],
    ],
  ),
  d(
    "Viluppuram",
    NTH,
    "Viluppuram",
    ["Viluppuram", "Tindivanam", "Gingee", "Vikravandi", "Marakkanam"],
    "a large district reaching from the coast to the interior, bordering Puducherry and including part of Auroville.",
    [
      [
        "Alliances with partners in Puducherry or Chennai cross jurisdictions; we verify the claims made.",
        "pre-matrimonial-verification",
      ],
      [
        "Land and family disputes around fast-growing coastal land need documented fact-finding.",
        "litigation-support-fact-finding",
      ],
    ],
  ),
  d(
    "Virudhunagar",
    STH,
    "Virudhunagar",
    ["Virudhunagar", "Sivakasi", "Rajapalayam", "Srivilliputhur", "Aruppukkottai"],
    "the Sivakasi fireworks, match and printing hub, with textile mills at Rajapalayam.",
    [
      [
        "Fireworks and printing units hire workers where identity and previous employment matter for safety; we verify both.",
        "employment-verification",
      ],
      [
        "Insurance and accident claims involving industrial units benefit from independent fact-finding.",
        "insurance-claim-investigation",
      ],
    ],
  ),
];

export const districtInfoBySlug = (slug: string) =>
  districtInfo.find((x) => districtSlug(x.name) === slug);

/** Coimbatore and Madurai have their own pages; district links point there. */
export const districtPath = (name: string) => {
  const slug = districtSlug(name);
  if (slug === "coimbatore") return "/detective-agency-coimbatore";
  if (slug === "madurai") return "/detective-agency-madurai";
  return `/areas/${slug}`;
};
