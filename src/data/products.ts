export type ProductStatus = "Open-source" | "Preview" | "In development";

export type ProductWorkflowStep = {
  title: string;
  detail: string;
};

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
  workflow: ProductWorkflowStep[];
  boundary: string;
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
    summary: "A repeatable literature-intake workflow that screens research, collects institution-authorised full text and supplementary information, and prepares traceable paired source packages.",
    description: "Chem-Literature turns a defined research topic into a curated, locally traceable literature corpus. It combines scholarly discovery, publication-type screening, publisher-aware file acquisition, physical file checks, MAIN/SI pairing, and deterministic preprocessing. The resulting paired CSV is the formal hand-off point for downstream research-data workflows.",
    capabilities: [
      "Topic-based discovery and metadata screening through OpenAlex",
      "Filtering of reviews, perspectives, editorials, and meeting abstracts from the original-research corpus",
      "Publisher-specific full-text and supplementary-file handling for supported routes",
      "File-signature and on-disk integrity checks before MAIN/SI pairing",
      "Deterministic preprocessing of PDF and supported SI materials, with evidence indexes and QC reports",
      "Resumable processing with per-paper status records",
    ],
    inputs: [
      "Research topic, keywords, and year range",
      "User-provided institutional WebVPN session cookies when required",
      "Workflow configuration and local output location",
    ],
    outputs: [
      "literature_candidates.csv with discovery metadata",
      "research_corpus_paired.csv as the curated MAIN/SI corpus boundary",
      "Local full-text PDFs and SI files",
      "Per-paper preprocessing packages with extracted text, tables, figure assets, evidence indexes, and QC reports",
    ],
    workflow: [
      { title: "Define the search scope", detail: "Set the research topic, keywords, and publication-year range for candidate discovery." },
      { title: "Discover and screen", detail: "Collect scholarly metadata and exclude publication types outside the original-research corpus." },
      { title: "Acquire authorised files", detail: "Use supported publisher routes and user-authorised institutional access to retrieve full text and SI." },
      { title: "Verify and pair", detail: "Check physical files and file signatures, then retain only records with a verified MAIN/SI pair in the curated corpus." },
      { title: "Preprocess and report", detail: "Extract searchable text, tables, and figure assets; write evidence indexes, per-paper QC reports, and preprocessing status back to the CSV." },
    ],
    boundary: "Institutional access credentials and publisher permissions must be supplied and authorised by the user. The workflow does not grant subscription access or override publisher terms. Its deterministic preprocessing does not perform OCR; scanned pages are reported as such rather than silently converted into text.",
    stack: ["Python", "OpenAlex", "PyMuPDF", "Headless browser automation", "CSV / JSON"],
    audience: "Chemistry and materials researchers who need a repeatable, auditable literature intake and source-preparation process.",
    repository: "https://github.com/Tuzhidingdong/chem-literature",
    repositoryLabel: "View the public project on GitHub",
    availability: "Preview workflow. Use requires a local Python environment and, where applicable, the user's own authorised institutional access.",
    featured: true,
  },
  {
    slug: "scientific-result-extraction",
    number: "02",
    name: "Scientific Result Extraction",
    category: "Research data intelligence",
    status: "In development",
    summary: "An evidence-centred extraction workflow that converts already parsed literature packages into condition-aware result records and a deduplicated feature dictionary.",
    description: "Feature_create is designed as the structured-result stage after Chem-Literature. It consumes the upstream research_corpus_paired.csv and its existing preprocessing packages; it does not re-parse source PDFs or unpack SI files. Its independent discovery passes and deterministic Python validation are intended to preserve reported values, source evidence, sample identity, and experimental context without collapsing uncertain or non-comparable results.",
    capabilities: [
      "Source-centric discovery and result-value extraction",
      "Independent feature-centric discovery and omission audit",
      "Page-, paragraph-, table-row-, and visual-evidence-aware task chunking",
      "Stable record identifiers, evidence validation, reconciliation, and conflict tracking",
      "Explicit coverage accounting and resumable processing",
      "Deterministic export of the formal records and feature dictionary",
    ],
    inputs: [
      "The upstream chem-literature research_corpus_paired.csv",
      "Existing per-paper preprocessing packages, including main_analysis.md, si_analysis.md, extracted tables, image assets, and evidence_index.json",
      "A research scope and optional feature schema",
    ],
    outputs: [
      "result_feature_records.txt — one evidence-linked record per reported result value",
      "result_feature_list.txt — a deduplicated feature dictionary with definitions, aliases, units, methods, and comparability notes",
      "Supporting Registry, audit, reconciliation, and run records",
    ],
    workflow: [
      { title: "Read the upstream corpus", detail: "Use the CSV and existing preprocessing packages as the source boundary; raw PDFs remain provenance files and are not sent to extraction workers." },
      { title: "Build bounded evidence tasks", detail: "Index parsed text, tables, and linked visual assets into traceable chunks without silently truncating oversized evidence." },
      { title: "Run independent discovery passes", detail: "Separate source-centric extraction from feature-centric discovery and omission auditing; worker models must pass the configured free-price checks." },
      { title: "Validate and reconcile", detail: "Use deterministic checks to bind values to source evidence, retain context, flag conflicts, and preserve unresolved cases." },
      { title: "Export formal deliverables", detail: "Produce result records and a deduplicated feature list with provenance and comparability notes." },
    ],
    boundary: "This project depends on Chem-Literature's parsed output and is not a PDF/SI parser. Its README currently describes an architecture and contract baseline; end-to-end implementation and production readiness have not yet been declared complete. Model availability and free pricing must be verified at runtime, with no paid fallback.",
    stack: ["Agent Skills", "OpenCode Go workers", "Python", "Evidence schemas", "CSV / JSON / TXT"],
    audience: "Research groups building structured, evidence-traceable datasets from chemistry and materials literature.",
    repository: "https://github.com/Tuzhidingdong/Feature_create",
    repositoryLabel: "View the public project on GitHub",
    availability: "Early development preview. Architecture and output contracts are defined; complete end-to-end validation and packaging remain in progress.",
    featured: true,
  },
  {
    slug: "scientific-computing-toolkit",
    number: "03",
    name: "Scientific Computing Toolkit",
    category: "Scientific software",
    status: "Open-source",
    summary: "A modular Python toolkit for scientific data analysis, spectroscopy, battery electrochemistry, simulation setup and parsing, and publication-oriented graphics.",
    description: "chem-scitoolkit brings reusable chemistry and materials-science utilities into a Python package and command-line interface. Its modules cover kinetics, electrochemistry, spectroscopy, selected quantum-chemistry and molecular-simulation helpers, structure and trajectory analysis, and figure production. A lightweight natural-language interface can route requests through a local Ollama endpoint or deterministic offline rules.",
    capabilities: [
      "Kinetics fitting, thermodynamic calculations, and selected reaction models",
      "Battery electrochemistry utilities for cycling, dQ/dV, CV, and EIS visualisation",
      "XRD, FTIR, Raman, XPS, and EPR analysis and plotting helpers",
      "Selected CP2K, VASP, ORCA, Multiwfn, and LAMMPS input builders and output parsers",
      "Structure conversion, crystallographic metrics, and molecular-dynamics trajectory analysis",
      "Nature/JACS-oriented figure styling, dimensions, export, and panel assembly",
      "Python API, command-line tools, and optional local-agent routing",
    ],
    inputs: [
      "Numerical measurements and spectroscopy data",
      "Selected structure files and simulation input/output files",
      "Python analysis scripts or command-line instructions",
    ],
    outputs: [
      "Parsed numerical results and analysis tables",
      "Electrochemistry, spectroscopy, kinetics, and trajectory figures",
      "Selected calculation input files and scheduler scripts",
      "Publication-oriented figures and assembled panels",
    ],
    workflow: [
      { title: "Choose a module", detail: "Select the relevant kinetics, electrochemistry, spectroscopy, simulation, structure, trajectory, or visualisation utility." },
      { title: "Provide data or a structure", detail: "Pass numerical files, structure files, or supported calculation outputs through the Python API or CLI." },
      { title: "Run a defined operation", detail: "Apply a documented analysis, parser, input builder, conversion, or plotting function; optionally use local natural-language routing." },
      { title: "Inspect and export", detail: "Review the numerical result or generated input, table, or figure in the user's own research environment." },
    ],
    boundary: "The toolkit is a software utility layer, not a hosted compute service and not a replacement for CP2K, VASP, ORCA, LAMMPS, or other external engines. Running calculations requires the relevant software, licences, and computational resources in the user's environment. The repository is MIT-licensed; the open-source code is not an exclusive Aequo-owned deliverable.",
    stack: ["Python", "NumPy / SciPy / pandas", "ASE / pymatgen", "MDAnalysis", "Matplotlib"],
    audience: "Researchers who want reusable scientific utilities and consistent analysis and figure workflows in their own Python environments.",
    repository: "https://github.com/Tuzhidingdong/chem-scitoolkit",
    repositoryLabel: "Explore the MIT-licensed source",
    availability: "Public MIT-licensed source repository. Installation and optional dependencies are documented in GitHub; external scientific engines remain separate requirements.",
    featured: true,
  },
  {
    slug: "manuscript-project-workflow",
    number: "04",
    name: "Manuscript Project Workflow",
    category: "Research automation",
    status: "In development",
    summary: "A project-first framework for iterative manuscript development, controlled data intake, evidence-linked revisions, dependency tracking, and journal-readiness checks.",
    description: "The Scientific Manuscript Automation Framework (SMAF) treats a manuscript as a persistent research project rather than a one-shot document-generation task. It is designed to keep author-approved scope, source files, analysis artefacts, claims, figures, revisions, and review records connected across multiple rounds of work.",
    capabilities: [
      "Persistent projects with scoped Change Requests and metadata snapshots",
      "Author-approved manuscript blueprints before writing hand-offs",
      "Immutable registration of original-as-received files and append-only data decisions",
      "Explicit dependency graphs and downstream stale-impact tracking",
      "Separate analysis/writing, critical-review, and journal-compliance responsibilities",
      "Structured task/result hand-offs with role and provenance checks",
    ],
    inputs: [
      "Research files, existing analysis results, and manuscript artefacts supplied by the author",
      "Author-defined task scope and approved manuscript blueprint",
      "New datasets, replacement files, or targeted revision requests",
    ],
    outputs: [
      "Traceable manuscript drafts and scoped revision artefacts",
      "Figure and table files linked to project evidence",
      "Review findings and journal-readiness reports",
      "Project snapshots, data provenance, and change history",
    ],
    workflow: [
      { title: "Register the project", detail: "Inventory author-supplied files, preserve originals, record hashes, and create a persistent project state." },
      { title: "Approve the manuscript plan", detail: "Map available evidence to claims, methods, and proposed figures in a blueprint that requires author approval." },
      { title: "Execute scoped work", detail: "Analyse or draft only the requested part; track dependencies so changed data can flag affected figures, claims, and text." },
      { title: "Review and prepare", detail: "Run separate scientific-review and journal-compliance tasks, then return findings for author decisions." },
    ],
    boundary: "SMAF is a private development framework, not a public self-service product. Its README reports version 0.6 and explicitly identifies unfinished capabilities; it is not presented as a production-validated autonomous manuscript system and it does not submit papers on an author's behalf.",
    stack: ["Antigravity orchestration", "OpenCode execution", "Python", "Structured manifests", "Evidence and dependency records"],
    audience: "Research groups that develop manuscripts iteratively from evolving experimental and computational results.",
    availability: "Private development. Not available as a public download or a production-ready self-service service; enquiries can be discussed through Aequo.",
    featured: true,
  },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
