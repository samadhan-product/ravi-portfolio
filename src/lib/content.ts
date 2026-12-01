export const profile = {
  name: "Ravi Sinha",
  role: "Product & Technology Leader",
  focus: "Payments, Intelligent Automation & Applied AI",
  location: "Pune, India",
  email: "ravisinhaengineer@gmail.com",
  linkedin: "https://www.linkedin.com/in/ravi-sinha-8b0a81171/",
  summary:
    "Product and technology leader with 12+ years of experience, including 8+ years in payments and fintech. I lead 8+ direct reports and a portfolio of regulated financial platforms — combining product strategy, engineering depth, partner ecosystems, delivery governance and data-led operations with hands-on RPA and chatbot development.",
};

export const stats = [
  { value: 12, suffix: "+", label: "Years building products", note: "8+ in payments & fintech" },
  { value: 99.5, suffix: "%", decimals: 1, label: "Reconciliation accuracy", note: "On ₹25 Cr reported monthly throughput" },
  { value: 100, suffix: "%", label: "Claims payout success", note: "Reported, via multi-bank infrastructure" },
  { value: 8, suffix: "+", label: "Direct reports", note: "Leading the payments product team" },
] as const;

export const stack = [
  "UPI AutoPay",
  "Card Tokenization",
  "AePS",
  "UPI Lite",
  "Multi-acquirer",
  "Banking APIs",
  "Split Settlements",
  "Dynamic QR",
  "Recurring Mandates",
  "Reconciliation",
  "RBI & NPCI Compliance",
  "RPA",
  "Chatbots",
  "Applied AI",
];

export type Role = {
  company: string;
  title: string;
  place: string;
  period: string;
  context?: string;
  tracks: { name: string; points: string[] }[];
};

export const experience: Role[] = [
  {
    company: "Bajaj Finserv Health",
    title: "Principal Technical Product Manager",
    place: "Pune",
    period: "Jul 2022 — Present",
    context: "HealthPay: QR-based healthcare payments, five instrument categories, T+1 provider settlement.",
    tracks: [
      {
        name: "Portfolio strategy & governance",
        points: [
          "Lead the payments product team (8+ direct reports) across collections, payouts, reconciliation, acceptance and enterprise integrations.",
          "Align Engineering, Finance, Operations and Business on scope, readiness, KPIs and ownership of outcomes.",
          "Drive implementation of applicable RBI and NPCI requirements across the payments portfolio.",
        ],
      },
      {
        name: "Enterprise payouts",
        points: [
          "Built a common payout platform for claims, fees, cashback and vendor payments.",
          "Onboarded multiple banking partners via API integrations to remove single-provider reliance.",
          "Real-time payout success monitoring — reported 100% claims payout success rate.",
        ],
      },
      {
        name: "Recon 360",
        points: [
          "Own the centralised financial processing engine for HealthPay and BFHL pay-ins and payouts.",
          "99.5% reconciliation accuracy on ₹25 Cr reported monthly throughput (₹300 Cr annualised).",
          "Shared financial visibility across Finance, Operations and Business lines.",
        ],
      },
      {
        name: "Acceptance, recurring & loyalty",
        points: [
          "Multi-acquirer support across distinct payment flows.",
          "Automated recurring collections for healthcare and insurance customers within mandate regulations.",
          "Loyalty and sub-wallet acceptance across merchant journeys.",
        ],
      },
    ],
  },
  {
    company: "PhonePe",
    title: "Product Solution Engineer",
    place: "Pune",
    period: "Sep 2021 — Jun 2022",
    context: "350M registered users (Dec 2021, company-wide).",
    tracks: [
      {
        name: "SafeCard tokenization",
        points: [
          "Designed card tokenization flows for RBI-driven stored-card changes across Visa, Mastercard and RuPay.",
          "Contributed to PhonePe's industry-first three-network tokenization milestone (16 Dec 2021).",
        ],
      },
      {
        name: "UPI, AutoPay, AePS & UPI Lite",
        points: [
          "Technical solutioning for NPCI-led UPI initiatives and card network changes.",
          "End-to-end solutioning of UPI AutoPay and AePS; development-stage work on UPI Lite.",
          "Authored SRS, user stories and wireframes for engineering teams.",
        ],
      },
    ],
  },
  {
    company: "PayU",
    title: "Senior Software Engineer",
    place: "Gurugram",
    period: "Nov 2019 — Sep 2021",
    context: "450,000+ merchants and 100+ payment methods (Jun 2021).",
    tracks: [
      {
        name: "Payment technology team lead",
        points: [
          "Led a team across Standing Instructions, UPI, aggregation, QR acceptance and native card flows.",
          "Designed Standing Instruction APIs and dashboard setup for recurring payments.",
        ],
      },
      {
        name: "UPI, splits & checkout",
        points: [
          "UPI Intent and in-app payments across multiple PSPs.",
          "Payment aggregator split-settlement and controlled-release flows.",
          "Static & dynamic QR and native card checkout experiences.",
        ],
      },
    ],
  },
  {
    company: "Paytm",
    title: "Senior Integration Engineer",
    place: "Noida",
    period: "Apr 2018 — Nov 2019",
    context: "11.2M registered merchants (Mar 2019, company-wide).",
    tracks: [
      {
        name: "Merchant onboarding & developer portal",
        points: [
          "Managed the Salesforce-based merchant onboarding project from requirements to UAT.",
          "Built developer portal content — API docs, integration guides and videos.",
          "Turned key-merchant integration feedback into product improvements.",
        ],
      },
    ],
  },
  {
    company: "Wipro",
    title: "Associate Software Engineer",
    place: "New Delhi",
    period: "Nov 2017 — Apr 2018",
    tracks: [
      {
        name: "Enterprise reliability",
        points: [
          "High-availability solutions for mission-critical applications; weekly load testing.",
          "Root-cause analysis from configs and logs; report-generation modules.",
        ],
      },
    ],
  },
  {
    company: "GS Infotech",
    title: "RPA Developer",
    place: "New Delhi",
    period: "Mar 2014 — Nov 2017",
    tracks: [
      {
        name: "Enterprise RPA & chatbots",
        points: [
          "Automation on Automation Anywhere and Blue Prism; reusable MetaBots.",
          "Chatbots for first-level customer queries.",
          "Delivered for Larsen & Toubro, Halliburton and Cairn India.",
        ],
      },
    ],
  },
  {
    company: "Space Tele Services",
    title: "Trainee Engineer",
    place: "New Delhi",
    period: "Jan 2011 — Jun 2011",
    tracks: [
      {
        name: "Telecom infrastructure",
        points: ["BTS installation and RF equipment setup for Airtel, Vodafone and Idea Cellular."],
      },
    ],
  },
];

export const skills = {
  Management: [
    "People Leadership", "Portfolio Strategy", "Roadmaps", "Prioritization", "Budgets", "Delivery Governance",
    "Partner Management", "Product Discovery", "0→1", "Agile / Scrum", "GTM", "Regulatory", "KPI Monitoring", "UAT",
  ],
  Payments: [
    "Recurring Payments", "UPI AutoPay", "AePS", "UPI Lite", "Tokenization", "Multi-acquirer", "Banking APIs",
    "Payouts", "Aggregation", "Split Settlements", "Static / Dynamic QR", "Card Checkout", "Merchant Onboarding",
    "Reconciliation", "Loyalty & Sub-wallets",
  ],
  Technology: [
    "Python", "Django", "SQL", "MongoDB", "Power BI", "Salesforce", "JIRA", "Automation Anywhere", "Blue Prism",
    "MetaBots", "Chatbots", "API Integration", "Backend Architecture", "SRS", "Prototyping", "Performance Testing",
  ],
} as const;

export const aiFocus = {
  useCases: ["AI-assisted exception triage", "Payout failure analysis", "Merchant integration copilots"],
  evaluation: ["Accuracy", "Human oversight", "Auditability", "Processing cost", "Operational impact"],
};

// Written as direct, self-contained answers: search snippets and AI assistants quote these verbatim.
export const faqs = [
  {
    q: "Who is Ravi Sinha?",
    a: "Ravi Sinha is a Pune-based product and technology leader in payments, intelligent automation and applied AI, with 12+ years of experience including 8+ years in payments and fintech. He is Principal Technical Product Manager at Bajaj Finserv Health and previously worked at PhonePe, PayU and Paytm.",
  },
  {
    q: "What does Ravi Sinha do at Bajaj Finserv Health?",
    a: "Since July 2022 he has led the payments product team at Bajaj Finserv Health (8+ direct reports), owning collections, enterprise payouts, multi-acquirer acceptance, recurring payments, loyalty and sub-wallets, and the Recon 360 reconciliation engine for HealthPay.",
  },
  {
    q: "What is Recon 360?",
    a: "Recon 360 is the centralised financial processing and reconciliation engine for HealthPay and Bajaj Finserv Health pay-ins and payouts, owned end to end by Ravi Sinha. It delivers a reported 99.5% reconciliation accuracy on ₹25 crore (INR 250M) of monthly throughput.",
  },
  {
    q: "What did Ravi Sinha work on at PhonePe?",
    a: "As Product Solution Engineer at PhonePe (2021–2022) he designed card tokenization flows across Visa, Mastercard and RuPay for SafeCard, contributing to PhonePe's industry-first three-network tokenization milestone, and worked on UPI AutoPay, AePS and UPI Lite.",
  },
  {
    q: "Which payment technologies is Ravi Sinha experienced in?",
    a: "UPI, UPI AutoPay, UPI Lite, AePS, card network tokenization, recurring payments and mandates, standing instructions, multi-acquirer acceptance, banking API payouts, payment aggregation and split settlements, static and dynamic QR, reconciliation, and RBI and NPCI regulatory implementation.",
  },
  {
    q: "Does Ravi Sinha have AI and automation experience?",
    a: "Yes. He began his career as an RPA developer building Automation Anywhere and Blue Prism bots, MetaBots and customer-service chatbots, and now focuses on applied AI for payments operations such as exception triage, payout failure analysis and merchant integration copilots.",
  },
  {
    q: "How can I contact Ravi Sinha?",
    a: "Email ravisinhaengineer@gmail.com or connect on LinkedIn at linkedin.com/in/ravi-sinha-8b0a81171.",
  },
];

export const education = {
  degree: "B.Tech., Electronics & Instrumentation Engineering",
  school: "International Institute of Telecom and Technology, Punjab",
  period: "2007 — 2011",
  recognition: [
    "NIIT Bhavishya Jyoti Scholarship — Grade A, ₹35,000 award",
    "Presented on Axure at OSSCamp",
  ],
};
