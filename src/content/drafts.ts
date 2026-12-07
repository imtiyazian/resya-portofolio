import "server-only";

/** Editorial working notes. Never import into a public page or client component. */
export const drafts = {
  naturalFarm: {
    status: "pending-owner-confirmation",
    responsibilities: [
      "Supporting accounts receivable administration.",
      "Monitoring outstanding receivables.",
      "Performing account reconciliation.",
      "Supporting financial record accuracy.",
      "Assisting with payment documentation and financial reporting.",
      "Coordinating with relevant departments on receivable-related matters.",
    ],
  },
  auditor: {
    status: "pending-owner-confirmation",
    responsibilities: [
      "Supporting financial audit engagements.",
      "Reviewing financial records and supporting documents.",
      "Assisting in audit working paper preparation.",
      "Supporting financial data analysis.",
      "Assisting in the verification of accounting records and documentation.",
    ],
  },
  additionalCompetencies: {
    status: "pending-owner-confirmation",
    accountingSoftware: [] as string[],
    microsoftExcel: null as string | null,
    certifications: [] as { name: string; issuer: string; date?: string; url?: string }[],
    technicalSkills: [] as string[],
  },
  assets: {
    cv: "awaiting-approved-pdf",
    professionalEmail: "awaiting-confirmation",
  },
};
