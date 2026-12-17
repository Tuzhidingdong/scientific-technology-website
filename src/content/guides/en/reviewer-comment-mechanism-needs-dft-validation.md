---
routeSlug: "reviewer-comment-mechanism-needs-dft-validation"
title: "Reviewer Mechanism Challenge: Minimal DFT/AIMD Revision Plan"
description: "Turn a reviewer challenge to a proposed mechanism into a focused DFT or AIMD plan, with fair comparisons, validation gates, and traceable rebuttal evidence."
category: "manuscript"
lang: "en"
publishedAt: "2026-12-18"
updatedAt: "2026-12-18"
status: "published"
readingTime: "10 min read"
tags:
  - "peer review"
  - "DFT validation"
  - "AIMD"
  - "mechanism"
keywords:
  - "reviewer asks for DFT mechanism validation"
  - "minimal DFT calculations for peer review"
  - "AIMD reviewer response plan"
  - "mechanism evidence rebuttal letter"
  - "DFT reaction pathway validation"
sources:
  - label: "ORCA 6.1 Manual — Nudged Elastic Band Method"
    url: "https://www.faccts.de/docs/orca/6.1/manual/contents/structurereactivity/neb.html"
  - label: "ORCA Manual — Intrinsic Reaction Coordinate"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/structurereactivity/irc.html"
  - label: "CP2K Documentation — Molecular Dynamics and AIMD"
    url: "https://manual.cp2k.org/trunk/methods/sampling/molecular_dynamics.html"
related:
  - "rebuttal-letter-disagreeing-with-reviewer-politely"
  - "reviewer-mechanistic-calculations-minimal-dft"
  - "point-by-point-rebuttal-evidence-chain"
faqs:
  - question: "Should every reviewer request for mechanism calculations be answered with AIMD?"
    answer: "No. AIMD is justified when thermal fluctuations, solvent or interface dynamics, or finite-temperature structural stability are central to the disputed claim. A targeted static DFT comparison may answer a local energetic or electronic question more directly."
  - question: "Is one adsorption-energy calculation enough to establish a catalytic mechanism?"
    answer: "Usually not. It can support a specific adsorption preference, but a mechanistic claim may also require competing sites, intermediates, barriers, spin states, solvent or coverage effects, and a clear link to experimental observations."
  - question: "What if a requested calculation is not feasible during revision?"
    answer: "Explain the technical constraint accurately, provide the strongest available alternative evidence, narrow the claim if needed, and ask the editor for a justified extension when the missing test is essential."
---

## Translate the reviewer sentence into a falsifiable question

A comment such as “the proposed mechanism is speculative” is not yet a computational task. First identify the sentence, figure, or causal claim being challenged. Does the paper assert a particular active site, oxidation-state change, charge-transfer direction, rate-determining step, intermediate, selectivity origin, or stability pathway? Each claim requires a different observable.

Write the concern in a three-column evidence map: (1) claim in the manuscript, (2) credible alternative explanation, and (3) calculation or analysis that could distinguish them. The objective is not to add a decorative energy diagram. It is to design the smallest scientifically adequate test that can strengthen or revise the interpretation.

## 1. Select the model by the scientific question

Use a molecular cluster when the disputed issue is local coordination or a well-defined molecular intermediate and the surrounding environment can be represented without changing the chemistry. Use a periodic slab when surface periodicity, coverage, extended electronic states, reconstruction, or adsorbate interactions are central. Include solvent, counterions, defects, or neighbouring sites only when they matter to the proposed causal mechanism.

The model must preserve the feature being tested. A cluster that removes a neighbouring metal atom or charge-compensating environment may give a numerically clean answer to the wrong question. A small slab may create artificial coverage or magnetic ordering. State boundary conditions and test whether the conclusion changes with a reasonable model enlargement.

## 2. Build a tiered calculation plan

| Tier | Typical calculation | What it can support |
|---|---|---|
| Structural plausibility | Optimized structures, coordination and bond metrics | Whether proposed intermediates are local minima with sensible geometry |
| Electronic evidence | Charge or spin density, projected states, orbital character | Whether electronic redistribution is consistent with the claim |
| Thermodynamic comparison | Adsorption or formation energies, competing sites and states | Relative stability under the stated model and reference conditions |
| Kinetic evidence | Reaction coordinate, transition state and barrier | Whether the proposed elementary step is energetically plausible |
| Dynamic evidence | Targeted AIMD, solvent or thermal sampling | Whether a structure or motif persists under relevant fluctuations |

Do not run every tier by default. Choose the minimum tier that directly tests the claim. A reviewer questioning charge transfer may need a consistent electronic-structure comparison and careful charge-density analysis, not a full AIMD trajectory. A reviewer questioning a hydrated coordination shell may require explicit solvent sampling rather than another gas-phase single point.

## 3. Make every comparison scientifically fair

Keep the exchange-correlation functional, dispersion treatment, basis or plane-wave cutoff, pseudopotential or PAW datasets, U parameters, spin treatment, solvation model, numerical thresholds, and reference states consistent across compared structures. For surfaces, report slab thickness, vacuum, lateral cell, coverage, k-point sampling, dipole correction, and allowed relaxation layers. For clusters, report charge, multiplicity, boundary termination, and checks against edge artefacts.

Compare like with like. Adsorption energies need a clearly defined reference for the isolated molecule and clean surface. Reaction energies and barriers must use the same stoichiometry and reference convention. If a spin-state change is plausible, test relevant alternatives instead of forcing all intermediates into one multiplicity. Converge numerical settings against the energy difference or barrier that supports the conclusion.

## 4. Decide when AIMD adds information

AIMD is appropriate when the disputed mechanism depends on finite-temperature fluctuations, transient coordination, solvent rearrangement, proton shuttling, interface reconstruction, or whether a local motif survives beyond a static optimized geometry. It is not a universal badge of rigor. A short trajectory that never samples the relevant event cannot prove that the process is absent or rare.

Define the target observable before running: coordination persistence, residence time, a bond-distance distribution, solvent occupancy, structural transitions, or a free-energy-related quantity. Choose temperature, cell, ensemble, timestep, equilibration, and production length based on the system and intended timescale. Check SCF stability and energy drift; for Born–Oppenheimer dynamics, a short NVE segment can help assess numerical quality. Rare events may remain inaccessible to ordinary AIMD within practical simulation lengths.

## 5. Put validation gates around the evidence

For a transition state, verify a first-order saddle with the expected reaction-coordinate mode; use IRC or an equivalent path check when connectivity is part of the claim. For charge transfer, state the charge-partitioning definition and its sensitivity, and pair it with another electronic descriptor where possible. For thermodynamic trends, check model-size and numerical convergence against the magnitude of the claimed difference.

Keep negative or ambiguous results. If a candidate intermediate collapses during optimization, an alternative spin state is lower in energy, or AIMD changes the coordination environment, that is evidence that may require narrowing the mechanism. Do not remove inconvenient structures from the comparison without explaining why.

## 6. Convert the calculation into a point-by-point response

The response should mirror the reviewer’s logic. Summarize the concern, state the new calculation or analysis, name the model and key settings, report the result with uncertainty, and point to the exact revised figure, table, SI item, or paragraph. Distinguish what the calculation supports from what it does not establish.

A useful response structure is:

> We agree that the original mechanistic assignment required stronger evidence. We therefore compared [defined alternatives] using [consistent model and method]. The new result shows [specific observation], which supports [bounded claim]. We have added [figure/table/SI item] and revised the text to clarify [remaining limitation].

Replace every bracketed element with real results. Never insert fabricated energies, barriers, charge values, AIMD observations, or citations. If the requested calculation changes the physical model, describe that change transparently.

## 7. Archive a compact evidence package

Keep inputs, geometries, software versions, pseudopotential identifiers, convergence records, output logs, analysis scripts, and figure-generation sources. Link each new value in the rebuttal to the exact raw or processed artifact. A result that cannot be traced to its calculation is difficult for co-authors, reviewers, and future readers to audit.
