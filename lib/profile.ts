/**
 * Single source of truth for everything shown on the site.
 * Compiled from Manoj's résumés and cover letters (2025–2026).
 * Edit this file to update the site; components only render it.
 */

export const profile = {
  name: "Manoj Arora",
  role: "Policy Advisor & Data Analyst",
  org: "IOSCO",
  orgLong: "International Organization of Securities Commissions",
  location: "Madrid, Spain",
  email: "manojarorawrites@gmail.com",
  linkedin: "https://www.linkedin.com/in/themanojarora",
  github: "https://github.com/themanojarora",
  resume: "/resume.pdf",
  photo: "/indian-businessman-headshot.jpg",
  tagline:
    "Securities regulator who builds. I bring policy judgement and hands-on data and AI engineering to financial supervision. I am an Assistant General Manager at SEBI, India's securities regulator, currently on secondment to IOSCO in Madrid.",
  intro: [
    "I have spent more than eight years in banking and capital-markets regulation, and most of that time building the tools regulators use. I am an Assistant General Manager at the Securities and Exchange Board of India (SEBI), in the Technology and Data Analytics Division of the Corporation Finance Department. There I have written policy for primary markets, REITs, InvITs and green debt, and built the AI and data systems that supervisors use every day.",
    "My work sits between two groups that rarely share a room: the people who write the rules and the people who write the code. I have taken LLM systems from requirements gathering to production on several-hundred-page IPO prospectuses. I have built Python pipelines across India's listed-company universe and helped cut India's issue-to-listing timeline from six working days to three.",
    "I am currently on secondment from SEBI to IOSCO, the global standard-setter for securities regulation, as a Policy Advisor & Data Analyst at its General Secretariat in Madrid.",
  ],
  focus: [
    "Capital-markets regulation & policy",
    "SupTech & RegTech",
    "Applied AI & LLM systems",
    "Data engineering & analytics",
    "ESG & sustainable finance",
    "FinTech & digital assets",
  ],
} as const

export const heroStats = [
  { value: "8+", label: "years across securities regulation and banking" },
  { value: "6→3", label: "working days, IPO issue-to-listing after the UPI/API reform", accent: true },
  { value: "6", label: "AI & SupTech applications built and deployed at SEBI" },
  { value: "100s", label: "of pages per prospectus, read end to end by LLM review" },
]

/* ------------------------------------------------------------------ */
/* Career                                                              */
/* ------------------------------------------------------------------ */

export type Role = {
  id: string
  title: string
  org: string
  orgShort: string
  unit?: string
  location: string
  start: string
  end: string
  current?: boolean
  /** Short status shown next to the dates, e.g. "On secondment". */
  status?: string
  summary: string
  groups: { heading: string; points: string[] }[]
}

export const roles: Role[] = [
  {
    id: "iosco",
    title: "Policy Advisor & Data Analyst",
    org: "International Organization of Securities Commissions",
    orgShort: "IOSCO",
    unit: "General Secretariat",
    location: "Madrid, Spain",
    start: "2026",
    end: "Present",
    current: true,
    status: "Secondment from SEBI",
    summary:
      "I am on secondment from SEBI to IOSCO's General Secretariat in Madrid, working on international securities policy and data. IOSCO brings together the world's securities regulators and sets the global standards for the sector.",
    groups: [
      {
        heading: "What I bring to the role",
        points: [
          "Seven years of hands-on securities regulation at SEBI, covering primary markets, disclosures, REITs and InvITs, green debt and market-infrastructure reform.",
          "Practical experience designing, deploying and governing AI and SupTech in a supervisory setting, with human review and validation built in.",
          "Prior work with IOSCO: speaker at the Asia-Pacific Regional Committee Plenary (2025) and contributor to the APRC Working Group report on RegTech and SupTech.",
        ],
      },
    ],
  },
  {
    id: "sebi",
    title: "Assistant General Manager",
    org: "Securities and Exchange Board of India",
    orgShort: "SEBI",
    unit: "Technology & Data Analytics Division · Corporation Finance Department",
    location: "Mumbai, India",
    start: "May 2019",
    end: "Present",
    current: true,
    status: "On secondment to IOSCO",
    summary:
      "My substantive role, which I keep while on secondment to IOSCO. At SEBI I lead AI, data and process-automation work across departments while contributing to regulatory policy, approvals and market-infrastructure reform for India's primary markets.",
    groups: [
      {
        heading: "Applied AI & SupTech",
        points: [
          "Led AI and process-automation initiatives across departments, taking internal applications from requirements gathering through design, deployment and ongoing production support.",
          "Designed LLM systems that process voluminous regulatory filings (draft offer documents often run to several hundred pages), news, exchange disclosures and social-media video, extracting structured findings at a scale manual review cannot reach.",
          "Established human-in-the-loop validation. Model observations are benchmarked against findings analysts verified in earlier documents, and extracted facts are corroborated against independent public sources before reaching a decision-maker.",
          "Monitored deployed tools and retuned them as document formats, regulations and business needs changed.",
        ],
      },
      {
        heading: "Data engineering & integration",
        points: [
          "Built end-to-end Python pipelines covering extraction from exchange and disclosure APIs and web sources, then cleaning, normalisation, analysis and storage.",
          "Ingested and analysed BRSR sustainability disclosures across India's listed-company universe, published through a Tableau dashboard used across teams.",
          "Developed API integrations that pull disclosure data from multiple stock exchanges into internal analytical systems.",
          "Designed the SQL databases and digital workflows behind digitised inspections and the ESG Rating Provider registration process.",
        ],
      },
      {
        heading: "Policy, supervision & market reform",
        points: [
          "Contributed to policy across equity and debt primary markets, REITs, InvITs, green debt securities and listed-entity disclosures. This included REIT rights-issue and unitholder requirements and widening the definition of green debt securities.",
          "Managed registration, approvals, fundraising applications and supervision of REITs and InvITs, India's asset-monetisation vehicles.",
          "Vetted offer documents for equity issuers, REITs, InvITs and municipal debt securities.",
          "Contributed to market-infrastructure reforms, including ASBA in debt-market IPOs and UPI/API-enabled primary-market processes that cut issue-to-listing timelines from six working days to three.",
        ],
      },
      {
        heading: "Leadership & external engagement",
        points: [
          "Led the cross-functional team that won SEBI's inaugural Codeathon (2024).",
          "Delivered internal training on AI and supervisory technology and gave day-to-day technical guidance to colleagues adopting these tools.",
          "Worked with the Reserve Bank of India, the Ministry of Finance, NPCI, stock exchanges and industry bodies on data sharing, market reform and technology initiatives.",
        ],
      },
    ],
  },
  {
    id: "sbi",
    title: "Assistant Manager",
    org: "State Bank of India",
    orgShort: "SBI",
    location: "Kerala, India",
    start: "Dec 2017",
    end: "Apr 2019",
    summary:
      "Front-line banking at India's largest bank: credit, operations and bringing digital banking to semi-urban and rural communities.",
    groups: [
      {
        heading: "Credit & risk",
        points: [
          "Handled credit assessment, underwriting and portfolio monitoring for MSME and retail borrowers, alongside branch operations, internal controls and operational compliance.",
          "Assessed borrower risk using financial statements, business models and repayment-capacity analysis.",
        ],
      },
      {
        heading: "Digital & financial inclusion",
        points: [
          "Supported digital-banking rollouts, including EMV chip-card migration and the move to internet and mobile banking across semi-urban branches.",
          "Ran financial-literacy workshops at colleges and community centres in rural and underbanked communities.",
        ],
      },
    ],
  },
]

/** Bars for the "career at a glance" chart. Years are fractional (month / 12). */
export const timeline = {
  from: 2012,
  to: 2027,
  lanes: [
    {
      lane: "Work",
      items: [
        { label: "SBI", start: 2017.92, end: 2019.33, tone: "muted", roleId: "sbi" },
        { label: "SEBI", start: 2019.33, end: 2027, tone: "ink", open: true, roleId: "sebi" },
        { label: "IOSCO secondment", start: 2026.75, end: 2027, tone: "accent", open: true, row: 1, roleId: "iosco" },
      ],
    },
    {
      lane: "Study",
      items: [
        { label: "B.E. Electrical", start: 2012.5, end: 2016.5, tone: "muted" },
        { label: "Diploma", start: 2025.25, end: 2025.66, tone: "muted", row: 1 },
        { label: "MBA", start: 2025.0, end: 2026.99, tone: "muted" },
      ],
    },
    {
      lane: "Milestones",
      points: [
        { label: "Codeathon win", at: 2024.5 },
        { label: "IOSCO APRC talk", at: 2025.12 },
        { label: "Madrid", at: 2026.75 },
      ],
    },
  ],
} as const

/* ------------------------------------------------------------------ */
/* Impact & approach                                                   */
/* ------------------------------------------------------------------ */

export const approach = [
  {
    step: "01",
    title: "Start from the supervisor's question",
    body: "Requirements come from the teams who will use the tool. I sit with analysts to understand what a good finding looks like before writing any code.",
  },
  {
    step: "02",
    title: "Engineer the data first",
    body: "Exchange APIs, scraped disclosures and unstructured filings are cleaned, normalised and stored so every output can be traced to its source.",
  },
  {
    step: "03",
    title: "Validate before it reaches a decision",
    body: "LLM observations are benchmarked against findings analysts verified in earlier documents, and extracted facts are corroborated against independent sources.",
  },
  {
    step: "04",
    title: "Keep it working in production",
    body: "Deployed tools are monitored and retuned as formats and regulations change, and colleagues are trained to use them well.",
  },
]

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory = "AI & LLMs" | "Data & Dashboards" | "Automation" | "Data Engineering"

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  context: string
  summary: string
  problem: string
  approach: string[]
  outcome: string
  stack: string[]
  image?: string
  /** Public links: live app, source code, write-up. Add yours here; the card and case study show them. */
  links?: { href: string; label: string; kind: "live" | "code" | "writeup" }[]
  /** System diagram drawn on every card: sources → engine (→ human review) → outputs. */
  arch: { sources: string[]; engine: string[]; review?: string; outputs: string[] }
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: "ipo-review",
    arch: { sources: ["DRHP filings", "News & web", "Past findings"], engine: ["LLM extraction", "Irregularity checks"], review: "Analyst review", outputs: ["Processing notes", "Observations"] },
    title: "AI-assisted review of IPO offer documents",
    category: "AI & LLMs",
    context: "SEBI · Corporation Finance",
    summary:
      "LLM due diligence for draft red herring prospectuses: it flags known irregularity patterns, cross-checks news and drafts processing notes.",
    problem:
      "Draft offer documents filed for IPOs often run to several hundred pages, and each one has to be checked against regulations, past findings and public information before SEBI issues observations.",
    approach: [
      "LLMs check each filing against irregularity patterns identified in past documents.",
      "Litigation and background information on the company, promoters, directors and KMPs is gathered from news sources and compared with the company's own disclosures.",
      "Internal processing notes are drafted automatically from the extracted information.",
      "Human review and corroboration are built into every step before a finding is used.",
    ],
    outcome:
      "Shorter turnaround for analysing filings and issuing observations. The system is now being extended to other high-volume document types.",
    stack: ["Python", "LLMs", "Prompt engineering", "Long-document retrieval", "NLP"],
    image: "/drhp.png",
    featured: true,
  },
  {
    id: "offsite-supervision",
    arch: { sources: ["Exchange APIs", "Disclosures"], engine: ["Ingestion pipeline", "LLM queries"], outputs: ["Compliance flags", "Reused by other depts"] },
    title: "Offsite supervision of listed entities",
    category: "AI & LLMs",
    context: "SEBI · adopted across departments",
    summary:
      "Pulls disclosures from multiple stock exchanges through APIs and makes them queryable with LLMs for compliance monitoring.",
    problem:
      "Listed companies disclose across several exchanges in different formats, which makes continuous compliance checking slow and manual.",
    approach: [
      "API integrations aggregate disclosure data from multiple exchanges into one internal store.",
      "LLMs query and analyse the disclosures against regulatory requirements.",
      "Built for repeat use, so other teams can apply it to their own supervised entities.",
    ],
    outcome:
      "Other SEBI departments later adopted it for debt-listed entities and other intermediaries.",
    stack: ["Python", "REST APIs", "LLMs", "SQL"],
    featured: true,
  },
  {
    id: "text-to-sql",
    arch: { sources: ["Plain-English question", "Regulatory DBs"], engine: ["LLM → SQL", "Learns from feedback"], outputs: ["Query results"] },
    title: "Adaptive text-to-SQL interface",
    category: "AI & LLMs",
    context: "SEBI Codeathon 2024 · winning entry",
    summary:
      "A self-learning natural-language query layer over internal regulatory databases, so non-technical staff can query data directly.",
    problem:
      "Supervisory data sat in databases that only technical staff could query, which created a bottleneck for everyday questions.",
    approach: [
      "Natural-language questions are translated into SQL against internal regulatory schemas.",
      "The system adapts as users correct and confirm queries.",
      "Delivered as part of a three-tool Codeathon submission alongside AI document processing and document intelligence.",
    ],
    outcome: "Part of the entry that won SEBI's inaugural Codeathon in 2024.",
    stack: ["LLMs", "Text-to-SQL", "SQL", "Python"],
  },
  {
    id: "video-fraud",
    arch: { sources: ["Transcripts", "Engagement stats", "Thumbnails"], engine: ["LLM vs. SEBI guidelines"], review: "Human review", outputs: ["Flagged videos"] },
    title: "Detecting fraudulent financial content in video",
    category: "AI & LLMs",
    context: "SEBI · investor protection",
    summary:
      "Analyses social-media videos for fraudulent claims and unregistered investment advice.",
    problem:
      "Unregistered investment advice and misleading financial claims spread quickly on video platforms, faster than manual monitoring can follow.",
    approach: [
      "Collects transcripts, engagement statistics, thumbnails, descriptions and comments for each video.",
      "LLMs assess the content against SEBI's guidelines for investment advisers.",
      "Flags potential violations for human review.",
    ],
    outcome: "Gives investor-protection teams a scalable first pass over online financial content.",
    stack: ["Python", "LLMs", "Multimodal analysis", "APIs"],
  },
  {
    id: "brsr",
    arch: { sources: ["BRSR filings"], engine: ["Python ETL", "Normalise & store"], outputs: ["Tableau dashboard"] },
    title: "BRSR ESG disclosure analytics",
    category: "Data & Dashboards",
    context: "SEBI · sustainability reporting",
    summary:
      "A Python ingestion pipeline and Tableau dashboard for Business Responsibility & Sustainability Reporting across India's listed companies.",
    problem:
      "BRSR filings hold rich ESG data, but in a form that is hard to compare across companies and sectors.",
    approach: [
      "Python pipelines ingest, clean and structure BRSR disclosures across the listed universe.",
      "A Tableau dashboard surfaces company-wise ESG metrics, sector breakdowns, trends and outliers.",
      "Shared with stakeholders across teams for supervisory analysis.",
    ],
    outcome: "A shared, interactive view of sustainability disclosures used across teams.",
    stack: ["Python", "pandas", "Tableau", "ESG data"],
    image: "/brsr.png",
    links: [{ href: "https://public.tableau.com/app/profile/themanojarora/viz/brsr/Overview", label: "Open the Tableau dashboard", kind: "live" }],
    featured: true,
  },
  {
    id: "investment-funds",
    arch: { sources: ["2024 fund statistics"], engine: ["pandas", "Plotly Dash"], outputs: ["Live dashboard"] },
    title: "Investment funds statistics dashboard",
    category: "Data & Dashboards",
    context: "Personal project · public data",
    summary:
      "A Plotly Dash dashboard of 2024 hedge-fund metrics across jurisdictions: NAV, leverage, asset exposure and strategy mix.",
    problem:
      "Cross-jurisdiction fund statistics are usually published as static tables, which makes comparisons slow.",
    approach: [
      "Interactive jurisdiction-level comparisons and filters.",
      "Dynamic charts for NAV, leverage ratios and asset-class exposure.",
      "Strategy-wise breakdowns of investment approaches.",
    ],
    outcome: "A live, explorable view of global investment-fund data.",
    stack: ["Python", "Plotly Dash", "pandas"],
    image: "/iosco.png",
    links: [{ href: "https://investment-funds-statistics-dashboard-1.onrender.com/", label: "Open the live dashboard", kind: "live" }],
    featured: true,
  },
  {
    id: "takeover-automation",
    arch: { sources: ["Shareholding", "Trading data", "Disclosures"], engine: ["Python + JS checks"], outputs: ["Processing notes"] },
    title: "Substantial-acquisition application automation",
    category: "Automation",
    context: "SEBI · takeover regulations",
    summary:
      "Automates regulatory processing of applications from acquirers of significant stakes in listed companies.",
    problem:
      "Each application needed past shareholding, trading volumes and corporate disclosures gathered and checked by hand.",
    approach: [
      "Extracts shareholding and trading data from stock exchanges through APIs.",
      "Analyses compliance with Python and JavaScript.",
      "Generates internal processing notes from corporate disclosures.",
    ],
    outcome:
      "Cut handling time considerably. Similar tools are being built for open offers and schemes of arrangement.",
    stack: ["Python", "JavaScript", "Web scraping", "APIs"],
  },
  {
    id: "company-profile",
    arch: { sources: ["BSE / NSE", "Market data sites"], engine: ["Scrapers & APIs"], outputs: ["Company profile", "Excel export"] },
    title: "Company profile data extractor",
    category: "Data Engineering",
    context: "Internal tool",
    summary:
      "Builds a one-page profile of any listed company from exchange and market data sources, with export to Excel.",
    problem:
      "Analysts were assembling company profiles by hand from BSE, NSE and third-party sites.",
    approach: [
      "Automated extraction of basic data, market prices, charts and financials from official exchange sources.",
      "Shareholding patterns, directors and ratio analysis from trusted financial platforms.",
      "Date-range filters and one-click export to Excel.",
    ],
    outcome: "A full company profile in seconds instead of a manual research task.",
    stack: ["Python", "Web scraping", "APIs", "Excel"],
    image: "/profile.png",
  },
  {
    id: "sql-workflows",
    arch: { sources: ["Inspection needs", "Registration needs"], engine: ["Relational model", "Workflow logic"], outputs: ["Digitised workflows"] },
    title: "Inspection & ESG rating provider workflows",
    category: "Data Engineering",
    context: "SEBI · process digitisation",
    summary:
      "Relational databases and digital workflows behind SEBI's digitised inspections and ESG Rating Provider registrations.",
    problem:
      "Inspection and registration processes ran on paper and spreadsheets, which made tracking and reporting hard.",
    approach: [
      "Turned operational requirements into structured data models.",
      "Designed the SQL databases and workflow logic.",
      "Supported roll-out and production use.",
    ],
    outcome: "Digitised, trackable processes for inspections and a new class of regulated entity.",
    stack: ["SQL", "Database design", "Workflow automation"],
  },
]

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skills = [
  {
    group: "Applied AI & LLMs",
    items: [
      "LLM application design",
      "Prompt engineering",
      "Retrieval over long documents",
      "NLP & text extraction",
      "Human-in-the-loop evaluation",
      "Text-to-SQL",
      "Machine learning",
    ],
  },
  {
    group: "Data engineering",
    items: [
      "ETL pipeline design",
      "REST API ingestion",
      "Web scraping",
      "Unstructured → structured data",
      "Data quality checks",
      "Relational schema design",
    ],
  },
  {
    group: "Languages & tools",
    items: ["Python", "pandas", "NumPy", "scikit-learn", "SQL", "JavaScript", "Advanced Excel"],
  },
  {
    group: "Analytics & visualisation",
    items: ["Tableau", "Power BI", "Plotly Dash", "Cognos", "Trend & outlier analysis", "Dashboards for non-technical audiences"],
  },
  {
    group: "Financial markets",
    items: [
      "Equity & debt primary markets",
      "Listed-entity disclosures",
      "REITs & InvITs",
      "Green debt securities",
      "ESG data",
      "Banking & credit risk",
    ],
  },
  {
    group: "Policy & delivery",
    items: [
      "Policy formulation",
      "SupTech & RegTech",
      "Requirements analysis",
      "Cross-agency coordination",
      "Training & mentoring",
      "Production support",
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Recognition, education, certifications, languages                   */
/* ------------------------------------------------------------------ */

export const recognition = [
  {
    date: "Feb 2025",
    kind: "Speaker",
    title: "IOSCO Asia-Pacific Regional Committee Plenary",
    place: "Vietnam",
    body: "Presented on generative AI in financial supervision to securities regulators from across the Asia-Pacific.",
  },
  {
    date: "2025",
    kind: "Contributor",
    title: "IOSCO APRC Working Group report on RegTech & SupTech",
    place: "IOSCO",
    body: "Contributed to the regional working group's internal report on how regulators adopt RegTech and SupTech.",
  },
  {
    date: "Jan 2025",
    kind: "Presenter",
    title: "SMART 2025",
    place: "Mumbai",
    body: "Presented SupTech innovations at SEBI's securities-market technology symposium.",
  },
  {
    date: "2024",
    kind: "Winner",
    title: "SEBI's inaugural Codeathon",
    place: "Mumbai",
    body: "Led the cross-functional team that delivered three production tools: AI document processing, document intelligence and adaptive text-to-SQL.",
  },
  {
    date: "2024",
    kind: "Participant",
    title: "International FinTech & RegTech forum",
    place: "Budapest",
    body: "Took part in international discussions on financial innovation and regulatory technology.",
  },
]

export const education = [
  {
    degree: "MBA, Data Science",
    school: "Amity University",
    period: "Jan 2025 – Dec 2026 (expected)",
    note: "",
  },
  {
    degree: "Diploma in International Banking & Finance",
    school: "Indian Institute of Banking & Finance",
    period: "Apr 2025 – Aug 2025",
    note: "",
  },
  {
    degree: "B.E., Electrical Engineering",
    school: "Gujarat Technological University · Government Engineering College, Palanpur",
    period: "2012 – 2016",
    note: "CGPA 9.54 / 10",
  },
]

export const certifications = [
  {
    group: "Data & AI",
    items: [
      { name: "Applied Data Science Lab", issuer: "WorldQuant University", year: "2025" },
      { name: "IBM Data Analyst Specialization", issuer: "IBM", year: "2023" },
      { name: "Machine Learning with Python", issuer: "IBM" },
      { name: "ETL and Data Pipelines with Airflow and Kafka", issuer: "IBM" },
      { name: "Databases and SQL for Data Science with Python", issuer: "IBM" },
      { name: "Fundamentals of Visualization with Tableau", issuer: "UC Davis" },
      { name: "Fundamentals of Data Governance", issuer: "Edureka" },
      { name: "Power Platform Fundamentals (PL-900)", issuer: "Microsoft" },
      { name: "Power BI & Power Virtual Agents", issuer: "Microsoft" },
    ],
  },
  {
    group: "FinTech, digital assets & regulation",
    items: [
      { name: "Blockchain Specialization", issuer: "University at Buffalo (SUNY)" },
      { name: "Decentralized Finance (DeFi): Opportunities and Risks", issuer: "Duke University" },
      { name: "FinTech Security and Regulation", issuer: "HKUST" },
      { name: "FinTech: Foundations, Payments and Regulations", issuer: "University of Pennsylvania" },
      { name: "Financial Regulation in Emerging Markets and the Rise of FinTech", issuer: "University of Cape Town" },
      { name: "Regulatory Landscape of Alternative Investments", issuer: "University of Illinois Urbana-Champaign" },
    ],
  },
  {
    group: "Markets & sustainable finance",
    items: [
      { name: "Global Financial Markets and Instruments", issuer: "Rice University" },
      { name: "Sustainable Finance: Products, Instruments and Future Trends", issuer: "Oxford Saïd" },
    ],
  },
]

/** level: 1–5 */
export const languages = [
  { name: "English", level: 5, label: "Full professional" },
  { name: "Hindi", level: 5, label: "Native" },
  { name: "Gujarati", level: 5, label: "Native" },
  { name: "Punjabi", level: 3, label: "Intermediate" },
  { name: "Malayalam", level: 3, label: "Intermediate" },
  { name: "Spanish", level: 3, label: "Intermediate" },
]

export const stakeholders = [
  "Reserve Bank of India",
  "Ministry of Finance",
  "NPCI",
  "Stock exchanges",
  "Industry bodies",
  "IOSCO APRC",
]

/** The path that led to IOSCO, shown in the "Now" section. */
export const journey = [
  { year: "2017", place: "Kerala", text: "Joins State Bank of India: credit, operations and digital inclusion." },
  { year: "2019", place: "Mumbai", text: "Joins SEBI's Corporation Finance Department." },
  { year: "2024", place: "Mumbai · Budapest", text: "Leads the Codeathon-winning team and joins an international FinTech & RegTech forum." },
  { year: "2025", place: "Vietnam", text: "Speaks on generative AI in supervision at the IOSCO APRC Plenary." },
  { year: "2026", place: "Madrid", text: "Seconded from SEBI to IOSCO as Policy Advisor & Data Analyst." },
]

/** Public facts about IOSCO (source: iosco.org). */
export const ioscoFacts = [
  { value: "1983", label: "Established" },
  { value: "130+", label: "Member jurisdictions" },
  { value: "95%+", label: "Share of the world's securities markets its members regulate" },
  { value: "Madrid", label: "Home of the General Secretariat" },
]
