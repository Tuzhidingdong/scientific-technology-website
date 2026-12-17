export type SpecialistService = {
  id: "computational" | "manuscript";
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  scope: string[];
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  guideLabel: string;
  guideHref: string;
};

export const services: SpecialistService[] = [
  {
    id: "computational",
    number: "01",
    title: "Custom quantum-chemical calculations",
    eyebrow: "COMPUTATIONAL SCIENCE / DFT & ATOMISTIC MODELLING",
    summary: "Scoped first-principles and atomistic modelling support for a defined scientific question. Work begins with the system, target observable, software environment, and evidence needed to justify the model.",
    scope: [
      "DFT model design, charge and spin-state assessment",
      "Geometry, energetics, adsorption, and electronic-structure workflows",
      "Convergence diagnosis and controlled method comparisons",
      "AIMD, reaction-pathway, and selected atomistic analysis planning",
      "Reproducible inputs, provenance, and result interpretation",
    ],
    deliverables: [
      "Agreed calculation plan and model assumptions",
      "Input files, convergence records, and execution notes",
      "Analysed results with uncertainty and limitation notes",
      "Reproducible scripts, figures, and a technical handover",
    ],
    ctaLabel: "Discuss computational support",
    ctaHref: "/contact/?topic=computational-support",
    guideLabel: "Read the SCF troubleshooting guide",
    guideHref: "/guides/scf-convergence-troubleshooting/",
  },
  {
    id: "manuscript",
    number: "02",
    title: "Scientific editing & peer-review revision",
    eyebrow: "MANUSCRIPT SUPPORT / DEEP EDITING",
    summary: "Substantive manuscript support for scientific argument, technical consistency, and point-by-point reviewer responses. Authors retain ownership of the claims and approve all substantive changes.",
    scope: [
      "Argument structure, abstract, results, and discussion editing",
      "Point-by-point reviewer response planning and revision tracking",
      "Methods, figures, tables, terminology, and data consistency checks",
      "Human-centred language editing that preserves technical meaning",
      "Journal instruction and submission-package checks",
    ],
    deliverables: [
      "Edited manuscript with a change record",
      "Reviewer-response matrix and response-letter draft",
      "Consistency and submission-readiness checklist",
      "Open questions and author-verification notes",
    ],
    ctaLabel: "Discuss manuscript support",
    ctaHref: "/contact/?topic=manuscript-support",
    guideLabel: "Read the peer-review revision guide",
    guideHref: "/guides/peer-review-revision-human-centred-editing/",
  },
];
