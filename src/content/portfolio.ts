/** Public, reviewed portfolio content. Unconfirmed information belongs in drafts.ts. */
export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  icon: "accounting" | "audit" | "analytical";
  skills: readonly string[];
};

export const portfolio = {
  name: "Resya Zahrani Yulian",
  initials: "RY",
  title: "Finance & Accounting Professional",
  professionalTitle: "Finance & Accounting Professional | Accounts Receivable | Auditing",
  tagline: "Driven by accuracy, integrity, and a commitment to financial excellence.",
  introduction:
    "An accounting graduate with professional experience in accounts receivable and financial auditing, with a focus on accuracy, analytical thinking, and continuous professional development.",
  linkedin: "https://www.linkedin.com/in/resya-zahrani-yulian-9a8786281/",
  // Add a verified email or a real PDF in public/ when available.
  email: null as string | null,
  cv: null as { href: string; filename: string } | null,
  portrait: {
    src: "/images/resya-portrait.webp",
    alt: "Graduation portrait of Resya Zahrani Yulian",
  } as { src: string; alt: string } | null,
  about: [
    "I am an accounting graduate with professional experience in finance, accounts receivable, and auditing. My background has provided me with an understanding of financial operations, account reconciliation, and analytical processes.",
    "With a strong interest in financial accuracy and professional integrity, I am committed to continuously developing my expertise and contributing to efficient and reliable financial management.",
    "I value attention to detail, responsibility, adaptability, and continuous learning in every professional opportunity.",
  ],
  highlights: [
    { title: "Finance & Accounting", icon: "accounting", caption: "A foundation in financial clarity" },
    { title: "Accounts Receivable", icon: "receivables", caption: "A detail-oriented approach" },
    { title: "Financial Auditing", icon: "audit", caption: "An evidence-led perspective" },
    { title: "Analytical Thinking", icon: "analytical", caption: "A thoughtful view of the numbers" },
  ],
  experience: [
    {
      id: "natural-farm",
      role: "Accounts Receivable Staff",
      company: "Natural Farm",
      period: "May 2025 — November 2026",
      periodLabel: "Employment period",
      field: "Finance & Accounting",
      tags: ["Accounts Receivable", "Finance", "Accounting"],
      logo: "/images/logos/natural-farm.webp" as string | null,
      responsibilities: [] as string[],
    },
    {
      id: "suganda-akna-suhri",
      role: "Junior Auditor",
      company: "KAP Suganda Akna Suhri",
      period: "February 2024 — August 2024",
      periodLabel: "Employment period",
      field: "Accounting & Auditing",
      tags: ["Financial Auditing", "Accounting"],
      logo: "/images/logos/kap-suganda-akna-suhri.webp" as string | null,
      responsibilities: [] as string[],
    },
  ],
  organizations: [
    {
      id: "bpm-feb-external",
      organization: "Badan Perwakilan Mahasiswa FEB Universitas Budi Luhur",
      role: "External Staff",
      period: "January 2024 — January 2025",
      association: "Universitas Budi Luhur",
    },
    {
      id: "hima-accounting-research-manager",
      organization: "Himpunan Mahasiswa Akuntansi Universitas Budi Luhur",
      role: "Manager of Research and Development Division",
      period: "January 2023 — January 2024",
      association: "Universitas Budi Luhur",
    },
    {
      id: "hima-accounting-research-staff",
      organization: "Himpunan Mahasiswa Akuntansi Universitas Budi Luhur",
      role: "Staff of Research and Development Division",
      period: "January 2022 — January 2023",
      association: "Universitas Budi Luhur",
    },
  ],
  education: {
    university: "Universitas Budi Luhur",
    degree: "Bachelor’s Degree in Accounting",
    field: "Accounting",
    location: "Jakarta, Indonesia",
    logo: "/images/logos/universitas-budi-luhur.webp" as string | null,
    focus: [
      "Financial Accounting",
      "Auditing",
      "Financial Management",
      "Accounting Information Systems",
      "Business and Financial Analysis",
    ],
  },
  skills: [
    {
      id: "finance",
      title: "Finance & Accounting",
      description: "Bringing structure and attention to financial information.",
      icon: "accounting",
      skills: ["Accounts Receivable", "Account Reconciliation"],
    },
    {
      id: "auditing",
      title: "Auditing",
      description: "An analytical approach to records and financial documentation.",
      icon: "audit",
      skills: ["Financial Auditing", "Financial Documentation"],
    },
    {
      id: "professional",
      title: "Analytical & Professional",
      description: "The considered, collaborative mindset behind the work.",
      icon: "analytical",
      skills: [
        "Analytical Thinking",
        "Attention to Detail",
        "Problem Solving",
        "Time Management",
        "Teamwork",
        "Professional Communication",
      ],
    },
  ] satisfies SkillGroup[],
  // Only reviewed competencies are added here. Draft proposals live in drafts.ts.
  additionalCompetencies: [] as SkillGroup[],
  publications: [
    {
      id: "firm-value-2025",
      verified: true,
      topic: "Factors Influencing Firm Value",
      title:
        "The Effect of Financing Decisions, Profitability, Solvency, and Company Size on Firm Value",
      subtitle:
        "An empirical study of manufacturing companies in the industrial sector listed on the Indonesia Stock Exchange, 2019–2023.",
      originalTitle:
        "Pengaruh Keputusan Pendanaan, Profitabilitas, Solvabilitas dan Ukuran Perusahaan terhadap Nilai Perusahaan: (Studi Empiris pada Perusahaan Manufaktur Sektor Industri yang Terdaftar di Bursa Efek Indonesia periode 2019-2023)",
      journal: "Jurnal Mutiara Ilmu Akuntansi",
      published: "2025-03-15",
      displayDate: "March 15, 2025",
      authors: ["Resya Zahrani Yulian", "Desy Anggraeni"],
      volume: "3",
      issue: "2",
      pages: "109–131",
      category: "Accounting & Financial Management",
      description:
        "Academic research exploring factors that influence firm value within the context of accounting and financial management.",
      doi: "10.55606/jumia.v3i2.3819",
      url: "https://scientivapress.org/index.php/jumia/article/view/3819",
      verificationSource: "https://api.crossref.org/works/10.55606/jumia.v3i2.3819",
    },
  ],
  values: [
    { title: "Accuracy", icon: "accuracy", description: "Commitment to maintaining precision and reliability in financial information." },
    { title: "Integrity", icon: "integrity", description: "Upholding ethical standards and professional responsibility." },
    { title: "Continuous Learning", icon: "learning", description: "Consistently developing knowledge and professional capabilities." },
    { title: "Accountability", icon: "accountability", description: "Taking responsibility for the quality and reliability of professional work." },
  ],
  contact: {
    heading: "Let’s Connect.",
    description: "Open to professional networking, collaboration, and opportunities in finance, accounting, and auditing.",
  },
} as const;

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "organizations", label: "Organizations" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "publications", label: "Publications" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];
