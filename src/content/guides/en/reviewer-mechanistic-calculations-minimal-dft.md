---
routeSlug: "reviewer-mechanistic-calculations-minimal-dft"
title: "Reviewer Says Mechanistic Calculations Are Missing: A Minimal DFT Validation Plan"
description: "Turn a reviewer request for mechanistic evidence into the smallest defensible DFT calculation set that tests the paper's central claim."
category: manuscript
categoryLabel: "Peer review and manuscripts"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 10
status: published
readingTime: "10 min"
summary: "A decision-led plan for choosing adsorption energies, charge analysis, electronic structure, or reaction barriers without adding decorative calculations."
tags:
  - "reviewer asks mechanistic calculations"
  - "DFT calculations for mechanism validation"
  - "minimal mechanistic DFT calculations"
  - "response to reviewer mechanism"
keywords:
  - "reviewer asks mechanistic calculations"
  - "DFT calculations for mechanism validation"
  - "minimal mechanistic DFT calculations"
  - "response to reviewer mechanism"
sources:
  - label: "ORCA manual — Transition-state searches"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/structurereactivity/optimizations_TS.html"
  - label: "CP2K manual — Electrostatics and boundary conditions"
    url: "https://manual.cp2k.org/trunk/methods/dft/electrostatics/index.html"
related:
  - "orca-transition-state-imaginary-frequency"
  - "point-by-point-rebuttal-evidence-chain"
  - "major-revision-triage"
faqs:
  - question: "Should I calculate a full reaction pathway whenever a reviewer asks for mechanism?"
    answer: "Not automatically. First identify the disputed mechanistic claim. A targeted site comparison, charge analysis, or adsorption-energy test may answer it; a pathway is needed when the claim is kinetic or connectivity-dependent."
  - question: "Can a charge-density-difference plot prove a mechanism?"
    answer: "No single plot proves a complete mechanism. It can support a specific electronic interaction when the reference, sign convention, and model are well defined."
---

<a id="translate-comment"></a>
## 1. Translate the reviewer comment into a testable question

“The mechanism is not sufficiently supported” is not yet a calculation specification. Identify the exact claim that carries the paper's conclusion: a proposed active site, a rate-determining step, charge transfer, an intermediate, a selectivity trend, or a structure–property relationship. Then ask what alternative explanation the reviewer thinks remains possible.

Write the calculation objective as a contrast between hypotheses. For example: does a proposed binding site stabilise the intermediate more than a competing site; does a charge redistribution support the proposed activation; or is the proposed reaction pathway lower in free energy than a plausible alternative? A calculation that does not discriminate between alternatives is unlikely to resolve the reviewer's concern.

<a id="choose-minimum"></a>
## 2. Choose the smallest model that can answer that question

Use the minimum model that preserves the chemistry relevant to the claim. A molecular cluster can be appropriate for a local coordination question; a periodic slab may be necessary for surface coverage, extended electronic states, or surface reconstruction. A small model is not automatically better: if it removes the neighbouring atoms, solvent, charge compensation, or surface periodicity that control the proposed mechanism, it may answer a different question.

Match the evidence type to the claim. Adsorption energies can compare candidate binding configurations; charge-density differences or population analyses can support a charge-transfer interpretation; projected density of states can reveal orbital contributions; and a transition-state search or nudged elastic band can test a proposed barrier. Do not add every available analysis when one targeted comparison is sufficient.

- Binding claim → compare plausible adsorption geometries with consistent reference states.
- Electronic interaction claim → inspect charge-density differences and relevant orbital projections.
- Kinetic claim → calculate a defensible transition state or minimum-energy path, not only endpoint energies.
- Selectivity claim → compare competing pathways or intermediates under the same thermodynamic assumptions.

<a id="calculation-design"></a>
## 3. Design the calculation so the comparison is fair

Use consistent computational settings for every structure in the comparison: functional, basis or plane-wave cutoff, pseudopotentials, dispersion treatment, spin state, solvent or implicit environment, and convergence criteria. For a surface model, check cell size, slab thickness, vacuum, coverage, and k-point sampling. For a molecular cluster, check boundary effects, total charge, multiplicity, and whether the chosen cluster preserves the active-site geometry.

State which corrections are included and why. Zero-point energy, thermal contributions, solvation, entropy, and electrode potential can matter for a reaction free-energy claim; they are not interchangeable post-processing decorations. If a full free-energy treatment is beyond scope, report the computed quantity accurately and avoid calling a raw electronic-energy difference a complete activation free energy.

<a id="quality-gates"></a>
## 4. Put quality gates around the result

Converge the numerical settings against the energy difference or barrier that supports the conclusion, not merely the absolute total energy. Check alternative initial geometries and spin states when relevant. For a transition state, inspect the expected reaction-coordinate imaginary mode and use IRC or another path check when needed to establish connectivity.

Keep the input files, optimized structures, raw outputs, analysis scripts, and convergence tests. A figure showing charge accumulation or a density-of-states peak is not self-validating: define the sign convention, isosurface level, projection scheme, and reference state. Make the evidence reproducible enough that a reviewer can see exactly which claim the calculation supports.

<a id="write-response"></a>
## 5. Integrate the evidence without overstating the mechanism

In the revised manuscript, explain the calculation's question, model, method, key comparison, and limitation in that order. Tie each figure or table to one mechanistic statement. Distinguish direct evidence from interpretation: a charge-density difference may be consistent with charge redistribution, but it does not by itself prove a unique reaction pathway.

If the calculation does not support the original claim, narrow the claim. A carefully bounded conclusion is stronger than a visually impressive but ambiguous calculation. In the rebuttal, quote the reviewer's concern, state the new evidence, point to the exact revised section and figure, and describe what uncertainty remains.
