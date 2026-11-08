export type ProductStatus = "Open-source" | "Preview" | "In development";

export type Product = {
  slug: string;
  number: string;
  name: string;
  category: string;
  status: ProductStatus;
  summary: string;
  description: string;
  capabilities: string[];
  inputs: string[];
  outputs: string[];
  stack: string[];
  audience: string;
  repository?: string;
  repositoryLabel?: string;
  availability: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    slug: "research-literature-pipeline",
    number: "01",
    name: "Research Literature Pipeline",
    category: "Literature intelligence",
    status: "Preview",
    summary: "A publisher-aware workflow for discovering research, collecting authorised full-text and SI files, and preparing paired, traceable source corpora.",
    description: "A structured literature workflow for chemistry and materials research. It connects topic discovery, candidate screening, institution-authorised acquisition, file-integrity checks, MAIN/SI pairing, and deterministic preprocessing into a reusable research input pipeline.",
    capabilities: [
      "Literature candidate discovery and screening",
      "Publisher-aware full-text and supplementary-file handling",
      "MAIN and SI integrity checks and paired-corpus generation",
      "Deterministic text, table, and figure-asset preprocessing",
      "Evidence indexes and preprocessing quality reports",
    ],
    inputs: ["Research topic and year range", "Institution-authorised access where required", "Research corpus configuration"],
    outputs: ["Candidate metadata table", "Paired MAIN/SI corpus CSV", "Preprocessed source packages", "Evidence indexes and QC reports"],
    stack: ["Python", "OpenAlex", "PyMuPDF", "Web automation", "CSV / JSON"],
    audience: "Research groups that need a repeatable literature intake and source-preparation workflow.",
    repository: "https://github.com/Tuzhidingdong/chem-literature",
    repositoryLabel: "View project on GitHub",
    availability: "Preview access; institutional access and publisher terms remain the user's responsibility.",
    featured: true,
  },
  {
    slug: "scientific-result-extraction",
    number: "02",
    name: "Scientific Result Extraction",
    category: "Research data intelligence",
    status: "Preview",
    summary: "An evidence-centred agent workflow for finding, extracting, reconciling, and documenting quantitative results reported in papers and supplementary information.",
    description: "A source-grounded workflow designed to turn already parsed scientific literature into structured result records. It separates reported values from sample identity, experimental conditions, protocols, and comparability notes while retaining links to the source evidence.",
    capabilities: [
      "Source-centric and feature-centric discovery passes",
      "Extraction of reported values with condition context",
      "Evidence-linked records and omission audits",
      "Independent result reconciliation and conflict tracking",
      "Structured feature dictionaries with units and aliases",
    ],
    inputs: ["Prepared literature corpus", "Parsed MAIN/SI text and tables", "Research scope or feature schema"],
    outputs: ["Result feature records", "Deduplicated feature dictionary", "Evidence and reconciliation records"],
    stack: ["Agent Skills", "OpenCode", "Python", "CSV", "JSON"],
    audience: "Researchers building structured datasets from chemistry and materials literature.",
    repository: "https://github.com/Tuzhidingdong/Feature_create",
    repositoryLabel: "View project on GitHub",
    availability: "Development preview; commercial packaging and end-to-end validation are in progress.",
    featured: true,
  },
  {
    slug: "scientific-computing-toolkit",
    number: "03",
    name: "Scientific Computing Toolkit",
    category: "Scientific software",
    status: "Open-source",
    summary: "A modular Python toolkit for chemistry, electrochemistry, spectroscopy, molecular simulation utilities, and publication-oriented visualisation.",
    description: "A reusable scientific Python package that brings common analysis, calculation setup, parsing, and plotting utilities into a coherent toolkit. The repository is released under the MIT License; commercial value can be added through supported workflows, training, integration, and technical services rather than exclusive ownership of the open-source code.",
    capabilities: [
      "Scientific plotting and publication figure styling",
      "Electrochemistry and spectroscopy analysis utilities",
      "Selected CP2K, VASP, ORCA, Multiwfn, and LAMMPS helpers",
      "Structure and molecular-dynamics utilities",
      "Command-line and Python interfaces",
    ],
    inputs: ["Scientific data files", "Selected simulation outputs", "Python analysis workflows"],
    outputs: ["Parsed numerical results", "Analysis tables", "Figures and calculation input files"],
    stack: ["Python", "NumPy", "SciPy", "pandas", "ASE", "pymatgen", "MDAnalysis"],
    audience: "Researchers who want reusable scientific utilities and a consistent analysis workflow.",
    repository: "https://github.com/Tuzhidingdong/chem-scitoolkit",
    repositoryLabel: "Explore the open-source toolkit",
    availability: "Public open-source project. See the repository for its current licence and implementation status.",
    featured: true,
  },
  {
    slug: "manuscript-project-workflow",
    number: "04",
    name: "Manuscript Project Workflow",
    category: "Research automation",
    status: "In development",
    summary: "A governed, iterative research workspace for evidence-linked manuscript development, scoped revisions, data provenance, and journal compliance.",
    description: "A project-first workflow for developing scientific manuscripts over multiple rounds of data intake, analysis, writing, revision, and review. It is designed to report the research that was actually performed, preserve original data, and keep author decisions explicit.",
    capabilities: [
      "Persistent manuscript projects and scoped change requests",
      "Evidence-linked manuscript blueprints",
      "Immutable source-data registration and decision history",
      "Dependency-aware updates to figures, claims, and text",
      "Separate scientific review and journal-compliance workflows",
    ],
    inputs: ["Research project files", "Author-approved scope and manuscript blueprint", "New data and revision requests"],
    outputs: ["Traceable manuscript artefacts", "Figures and tables", "Review reports", "Journal-readiness checks"],
    stack: ["Antigravity", "OpenCode", "Python", "Structured manifests", "Evidence records"],
    audience: "Research groups developing manuscripts from evolving experimental and computational results.",
    availability: "Private development preview. Public product information will be expanded as packaging progresses.",
    featured: true,
  },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
