export type CreditProgram = {
  state: string;
  type: "Transferable tax credit" | "Refundable tax credit" | "Tax credit allocation" | "Cash grant";
  baseRate: string;
  planningNote: string;
};

export const creditPrograms: CreditProgram[] = [
  {
    state: "Georgia",
    type: "Transferable tax credit",
    baseRate: "20% base, possible 10% uplift",
    planningNote:
      "Useful for planning, but the uplift, audit timing, transfer price, and certification path need confirmation before financing against it.",
  },
  {
    state: "New York",
    type: "Refundable tax credit",
    baseRate: "30% base, program-specific uplifts may apply",
    planningNote:
      "Strong headline rate, but facility rules, qualified expense tests, and application timing can materially change the usable amount.",
  },
  {
    state: "California",
    type: "Tax credit allocation",
    baseRate: "20% to 25% depending on category",
    planningNote:
      "Allocation-driven. Do not treat it as available capital until the project has a real award path.",
  },
  {
    state: "Texas",
    type: "Cash grant",
    baseRate: "Up to 31% depending on qualifying factors",
    planningNote:
      "A grant can be cleaner than a credit, but residency thresholds, content review, and appropriation availability still matter.",
  },
  {
    state: "New Mexico",
    type: "Refundable tax credit",
    baseRate: "25% base, possible uplifts to 35%",
    planningNote:
      "Often attractive for production planning, but uplift eligibility and qualified spend treatment need project-specific review.",
  },
];
