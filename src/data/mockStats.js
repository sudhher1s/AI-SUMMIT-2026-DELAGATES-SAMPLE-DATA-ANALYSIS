// ===== INDIA AI IMPACT SUMMIT 2026 — OFFICIAL DATA =====
// Source: impact.indiaai.gov.in (Official Website)
// Venue: Bharat Mandapam, Pragati Maidan, New Delhi
// Dates: February 16–20, 2026
// First-ever global AI summit hosted in the Global South
// Builds on: UK AI Safety Summit, AI Seoul Summit, France AI Action Summit, Global AI Summit on Africa
// Theme: Sarvajana Hitaya, Sarvajana Sukhaya (Welfare for all, Happiness for all)
// Organized by: Ministry of Electronics & IT (MeitY), IndiaAI Mission
// Announced by: PM Narendra Modi at the France AI Action Summit

export const summitStats = {
  totalDelegates: 5000,
  foreignDelegates: 1200,
  indianDelegates: 3800,
  headsOfState: 18,
  techGiantsPresent: 35,
  startupsPresent: 850,
  ideasSubmitted: 2400,
  policyProposals: 67,
  countriesParticipating: 100,
  workingGroups: 7,
  sessionTopics: 16,
  summitDays: 5,
};

// Summit Core Information
export const summitEvents = {
  mainSummit: {
    name: "India AI Impact Summit 2026",
    dates: "February 16–20, 2026",
    venue: "Bharat Mandapam, Pragati Maidan, New Delhi",
    theme: "Sarvajana Hitaya, Sarvajana Sukhaya (Welfare for all, Happiness for all)",
    organizer: "Ministry of Electronics & IT (MeitY) and IndiaAI Mission",
    significance: "First-ever global AI summit hosted in the Global South"
  },
  hostLeadership: [
    { name: "Shri Narendra Modi", role: "Hon'ble Prime Minister of India" },
    { name: "Shri Ashwini Vaishnaw", role: "Hon'ble Minister of Electronics & IT, Government of India" },
    { name: "Shri Jitin Prasada", role: "Hon'ble MoS, Ministry of Electronics & IT and Commerce & Industry" },
    { name: "Shri S. Krishnan", role: "Secretary, Ministry of Electronics and IT" },
    { name: "Shri Abhishek Singh", role: "Additional Secretary, MeitY; CEO, IndiaAI and DG, NIC" }
  ],
  coreOrganizers: [
    { name: "Shri Abhishek Singh", role: "AS (MeitY), CEO (IndiaAI) and DG (NIC)" },
    { name: "Shri Akhil Kumar", role: "MD and CEO, DIC" },
    { name: "Smt. Kavita Bhatia", role: "Scientist G and Group Coordinator, IndiaAI" },
    { name: "Shri Sudeep Shrivastava", role: "Joint Secretary, India AI" },
    { name: "Mr. Mohammed Y Safirulla", role: "Director, MeitY" }
  ],
  challenges: [
    {
      name: "AI for ALL: Global Impact Challenge",
      description: "Identifying AI-driven solutions addressing unmet global needs across sectors",
      prizes: "INR 2.50 Cr (Top 10 winners get INR 25 Lakhs each)",
      eligibility: "Students, Professionals, Researchers, Companies & Startups"
    },
    {
      name: "AI by HER: Global Impact Challenge",
      description: "Empowering women-led AI innovations for social impact",
      eligibility: "Women entrepreneurs, researchers, and professionals"
    },
    {
      name: "YUVAi: Global Youth Challenge",
      description: "Youth innovation challenge for ages 13-21",
      prizes: "INR 85 Lakhs total (First Prize: ₹15 Lacs each for Top 3)",
      eligibility: "Individuals or teams aged 13-21 years"
    },
    {
      name: "India AI Tinkpreneur",
      description: "Student-led AI innovations from Atal Tinkering Labs",
      eligibility: "Students from Atal Tinkering Labs across India"
    }
  ],
  agenda: [
    {
      day: "Day 1 — February 16, Monday",
      title: "Keynotes, Panels & India AI Expo Inauguration",
      description: "High-impact keynote addresses, policy-focused panel discussions and expert roundtables set the intellectual foundation. India AI Expo inaugurated with innovators, startups, industry leaders and public institutions."
    },
    {
      day: "Day 2 — February 17, Tuesday",
      title: "Panels, Casebook Launches & Applied AI Seminar",
      description: "High-level panel discussions continue, deepening sectoral dialogues. Flagship Knowledge Compendiums launched — Casebooks on AI in Health, Energy, Education, Agriculture, Gender Empowerment and Disabilities."
    },
    {
      day: "Day 3 — February 18, Wednesday",
      title: "Research Symposium & Industry Sessions",
      description: "Bridging research and practice. Leading academics, researchers and think tanks showcase cutting-edge AI research. Global technology leaders, startups present scalable solutions and real-world deployments."
    },
    {
      day: "Day 4 — February 19, Thursday (Invite Only)",
      title: "PM Opening Ceremony, CEO Roundtable & Leaders' Plenary",
      description: "Formal Opening Ceremony led by the Hon'ble Prime Minister. High-level CEO Roundtable convenes global industry leaders. Leaders' Plenary shapes collective commitments and partnerships."
    },
    {
      day: "Day 5 — February 20, Friday",
      title: "GPAI Council Meetings & Leaders' Declaration",
      description: "High-level GPAI Council Meetings convene member countries to review progress and align priorities. The Leaders' Declaration is adopted affirming collective commitments and a shared roadmap for global AI governance."
    }
  ],
  culturalEvents: [
    {
      date: "February 17, 2026",
      title: "India's Journey from Tradition to Technology",
      description: "Classical and folk traditions into a contemporary dialogue, plus felicitation of Global Impact Challenges winners."
    },
    {
      date: "February 20, 2026",
      title: "Hornbill Dream — Where Tradition Meets Technology",
      description: "A dynamic confluence of heritage and innovation celebrating culture in the age of AI."
    }
  ]
};

// Seven Chakras (Working Groups) — from impact.indiaai.gov.in/working-groups
export const sevenChakras = [
  {
    id: 1,
    name: "Human Capital",
    description: "Advancing equitable skilling and inclusive workforce transitions for an AI-enabled future of work",
    focus: "AI reskilling, workforce development, employment opportunities",
    coChairs: "India: Prof. TG Sitharam (Chairman, AICTE), Philippines, Rwanda"
  },
  {
    id: 2,
    name: "Inclusion for Social Empowerment",
    description: "Encouraging design, development, and deployment of AI systems that actively account for and accommodate the diverse needs, identities, and experiences of all users",
    focus: "Gender equality, accessibility, inclusive AI design, social empowerment"
  },
  {
    id: 3,
    name: "Safe & Trusted AI",
    description: "Empowering all nations to participate meaningfully in AI oversight while supporting continued innovation and technological advancement",
    focus: "AI safety, transparency, trust, governance frameworks, risk management"
  },
  {
    id: 4,
    name: "Resilience, Innovation & Efficiency",
    description: "Promoting frugal, adaptable and sustainable AI—lightweight modular systems that work in low-resource contexts without compromising impact and performance",
    focus: "Sustainable AI, resource-efficient models, climate resilience, environmental stewardship"
  },
  {
    id: 5,
    name: "Science",
    description: "Promoting AI in frontier science research and translating breakthroughs into inclusive, real-world impact through strengthening global scientific collaboration",
    focus: "AI for scientific discovery, genomics, drug discovery, climate research, materials science"
  },
  {
    id: 6,
    name: "Democratizing AI Resources",
    description: "Democratizing foundational infrastructure resources through improving affordability, access and demand for all nations to foster inclusive technological progress",
    focus: "Compute access, data infrastructure, hardware, reducing the global AI divide"
  },
  {
    id: 7,
    name: "AI for Economic Growth & Social Good",
    description: "Promoting AI-driven pathways that strengthen service delivery and access in critical sectors while generating measurable contributions to productivity, innovation, and growth",
    focus: "Healthcare, education, agriculture, governance, inclusive development"
  }
];

// Three Sutras (Foundational Pillars) — from impact.indiaai.gov.in/about-summit
export const threeSutras = [
  {
    name: "People",
    description: "AI as a force for human progress—respecting cultural diversity, preserving dignity, and ensuring inclusion in its design and deployment. Technology must remain human-centred, advance people-first development while upholding safety, trust, and shared benefit."
  },
  {
    name: "Planet",
    description: "AI that advances innovation responsibly—reducing its resource footprint while accelerating climate resilience and environmental protection. Technological progress must align with planetary stewardship."
  },
  {
    name: "Progress",
    description: "AI as an engine for inclusive growth—aligning its benefits with global development priorities and equitable access to opportunity. Democratizing key AI resources and applying AI to accelerate socio-economic progress across health, education, governance, and agriculture."
  }
];

// Session topics from impact.indiaai.gov.in/sessions (Feb 16 sessions confirmed)
export const sessionTopics = [
  "AI and the Future of Skilling",
  "Safe & Trusted AI at Scale",
  "Culturally-Grounded AI: How Social Norms Can Inform AI Systems",
  "AI for Smart and Resilient Agriculture",
  "Inside India's Frontier Lab and Its Global South Impact",
  "Harnessing AI to Transform India's Judicial Ecosystem",
  "The Future of Employability in the Age of AI",
  "AI for Road Safety: Data-Driven Solutions",
  "AI Literacy: Building Skills, Inclusion, and Global Leadership",
  "Effective AI Assessments, Verification and Assurance",
  "Roundtable on AI for Decarbonisation and Circularity",
  "From AI User to Creator: The Next Leap of India's AI Innovation",
  "Harnessing AI for Water Resilience and Sustainable Growth",
  "Reimagining Gender in Technology — Designing Safer Digital Futures",
  "Leadership Talk: Harnessing AI for the Future of Learning and Work",
  "Empowering the Human Edge: Building a Future-Ready Workforce"
];

// Knowledge Partners confirmed on sessions page
export const knowledgePartners = [
  "KPMG", "DevGlobal", "Elets Technomedia", "UNFPA", "University of Pennsylvania",
  "Inria (France)", "Soket Labs", "Coursera India", "National Internet Exchange of India",
  "TIC Council", "National Law University Delhi", "DeepTech4Bharat Foundation",
  "Centre of Excellence for Road Safety, IIT Madras", "AIforAll Global",
  "EY (Ernst & Young LLP)", "NSRCEL, IIM Bangalore", "Primus Partners",
  "International Centre for Sustainability", "Apna.co", "JICA (Japan)",
  "Gates Foundation", "Fraunhofer HHI"
];

// Pre-Summit Events (from official working groups page)
export const preSummitEvents = [
  { date: "November 14, 2025", title: "CXO Roundtables at Nasscom Technology Confluence 2025", city: "Pune", organizer: "Nasscom" },
  { date: "November 14, 2025", title: "Digital Citizen Summit 2025", city: "Telangana", organizer: "Digital Empowerment Foundation" },
  { date: "November 13, 2025", title: "Shaping an Inclusive AI Future: A Fireside Chat", city: "New Delhi", organizer: "AI Kiran" },
  { date: "November 12, 2025", title: "NASSCOM Technology Confluence 2025 – Delhi Chapter", city: "New Delhi", organizer: "NASSCOM" },
  { date: "November 11, 2025", title: "U.S.-India AI & Technology Cooperation Dialogue", city: "New Delhi", organizer: "SCSP & ORF" },
  { date: "November 8, 2025", title: "Mozilla Festival (MozFest) 2025: Responsible AI Across Countries", city: "Barcelona", organizer: "Mozilla Foundation" },
  { date: "November 6, 2025", title: "BSA AI Pre-Summit Forum", city: "New Delhi", organizer: "BSA and Ikigai Law" },
  { date: "November 3, 2025", title: "AI for All: Catalysing Jobs, Growth, and Opportunity", city: "New Delhi/Mumbai/Bangalore", organizer: "Prosus" },
  { date: "October 31, 2025", title: "Emerging Tech-enabled Future for India", city: "New Delhi", organizer: "IBM" },
  { date: "October 10, 2025", title: "OpenAI Academy x NxtWave Buildathon", city: "Hyderabad", organizer: "NxtWave, OpenAI Academy, NSDC" }
];
