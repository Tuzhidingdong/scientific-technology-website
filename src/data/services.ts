export type ResearchService = {
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  methods: string[];
  deliverables: string[];
};

export const services: ResearchService[] = [
  {
    number: "01",
    title: "First-Principles Calculations",
    eyebrow: "DFT & electronic structure",
    summary: "Atomistic modelling to examine structures, energetics, charge distribution, adsorption, and reaction pathways.",
    methods: ["DFT structure optimisation", "Electronic structure and density of states", "Charge analysis", "Adsorption and reaction energetics", "Transition-state workflows where appropriate"],
    deliverables: ["Calculation models and input files", "Convergence and method documentation", "Analysed energies and electronic descriptors", "Publication-ready figures and technical report"],
  },
  {
    number: "02",
    title: "Ab Initio Molecular Dynamics",
    eyebrow: "AIMD & enhanced sampling",
    summary: "Finite-temperature atomistic simulations for dynamic interfaces, solvation environments, and activated processes.",
    methods: ["AIMD model construction and equilibration", "Solvation and coordination analysis", "PLUMED collective variables", "Metadynamics and free-energy reconstruction", "Trajectory analysis"],
    deliverables: ["Validated simulation setup", "Trajectory-derived structural descriptors", "Free-energy and coordination analyses", "Reproducible scripts and methods report"],
  },
  {
    number: "03",
    title: "Machine-Learning Interatomic Potentials",
    eyebrow: "MLIP & atomistic machine learning",
    summary: "Machine-learning potentials and data workflows for extending atomistic simulation towards larger systems and longer timescales.",
    methods: ["Training-set design and structure sampling", "MACE and related MLIP workflows", "Model fitting and validation", "Error and extrapolation diagnostics", "Molecular-dynamics deployment"],
    deliverables: ["Curated training and validation datasets", "Model configuration and checkpoints as agreed", "Validation metrics and diagnostics", "Simulation-ready model package and report"],
  },
  {
    number: "04",
    title: "Materials Machine Learning",
    eyebrow: "Data-driven materials research",
    summary: "Structured scientific data and machine-learning workflows for screening, property modelling, and hypothesis generation.",
    methods: ["Literature-derived dataset construction", "Feature engineering and data auditing", "GNN and descriptor-based modelling", "Study-aware validation", "Interpretation and candidate prioritisation"],
    deliverables: ["Traceable dataset and data dictionary", "Model and validation report", "Candidate rankings with uncertainty notes", "Reproducible analysis scripts"],
  },
  {
    number: "05",
    title: "Mechanistic Research Support",
    eyebrow: "Interfacial and reaction mechanisms",
    summary: "Integrated computational analysis to connect atomistic observations with experimentally relevant chemical mechanisms.",
    methods: ["Electrochemical interfaces and ion solvation", "Catalytic reaction pathways", "Environmental transformation chemistry", "Surface adsorption and interfacial interactions", "Cross-analysis of computational and experimental evidence"],
    deliverables: ["Mechanism-focused analysis plan", "Evidence-linked computational findings", "Integrated figures and interpretation", "Methods and limitations documentation"],
  },
];
