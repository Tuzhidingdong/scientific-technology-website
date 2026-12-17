---
routeSlug: "orca-transition-state-imaginary-frequency"
title: "ORCA Transition State Optimization: How to Diagnose Imaginary Frequencies"
description: "Validate an ORCA transition state with the right Hessian, one reaction-coordinate imaginary mode, and forward and reverse IRC checks."
category: computational
categoryLabel: "Computational chemistry"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 8
status: published
readingTime: "8 min"
summary: "A transition-state workflow covering starting structures, OptTS settings, frequency-mode interpretation, numerical artefacts, and IRC connectivity."
tags:
  - "ORCA transition state imaginary frequency"
  - "ORCA OptTS"
  - "ORCA IRC validation"
  - "DFT transition state frequency"
keywords:
  - "ORCA transition state imaginary frequency"
  - "ORCA OptTS"
  - "ORCA IRC validation"
  - "DFT transition state frequency"
sources:
  - label: "ORCA 6.1.1 Manual — Transition-state searches"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/structurereactivity/optimizations_TS.html"
  - label: "ORCA 6.1.1 Manual — Intrinsic Reaction Coordinate"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/structurereactivity/irc.html"
  - label: "ORCA 6.1.1 Manual — Troubleshooting imaginary frequencies"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/quickstartguide/troubleshooting.html"
related:
  - "orca-scf-convergence-open-shell"
  - "reviewer-mechanistic-calculations-minimal-dft"
  - "computational-methods-reproducibility-checklist"
faqs:
  - question: "How many imaginary frequencies should a transition state have?"
    answer: "For a conventional first-order transition state, one significant imaginary mode is expected. Its displacement pattern must match the reaction coordinate."
  - question: "Does one imaginary frequency prove that the proposed reaction is connected to the expected product?"
    answer: "No. The mode is a local diagnostic. Forward and reverse IRC calculations, followed by endpoint verification, test connectivity."
---

<a id="good-guess"></a>
## 1. A transition-state search needs a chemically informed starting point

OptTS is not a blind search for any saddle point. It is most useful when the starting geometry already resembles the expected transition structure. A relaxed coordinate scan, a constrained optimization near the bond-forming or bond-breaking region, or a carefully constructed reaction-path image can provide a better starting guess than an arbitrary interpolation.

Record which bond distances, angles, coordination changes, and proton-transfer coordinates define the reaction. Check that the atom mapping is identical between reactant, product, and transition-state candidates. A calculation can converge mathematically to a saddle point that belongs to an unintended rearrangement.

<a id="opt-ts"></a>
## 2. Optimize with a Hessian strategy appropriate to a saddle point

Use ORCA's transition-state optimization options with a justified Hessian treatment. The ORCA manual notes that TS optimization requires an exact Hessian, a hybrid Hessian, or selected second-derivative modifications; a minimum-search optimization alone is not equivalent. If the starting guess is poor, improve the geometry or generate a better scan before repeatedly tightening thresholds.

Converge the electronic structure reliably at every optimization step. For open-shell reactions, preserve the intended charge and multiplicity and inspect whether the electronic state changes as the geometry moves. A state switch can produce an apparently erratic optimization even when the nuclear optimizer is behaving as designed.

<a id="interpret-modes"></a>
## 3. Interpret the imaginary mode by its displacement pattern

A first-order saddle point for a conventional elementary reaction should have one chemically meaningful imaginary vibrational mode. The eigenvector should describe motion along the proposed reaction coordinate: for example, the expected bond formation and bond cleavage, rather than an unrelated ligand rotation or whole-fragment drift. Visualize the mode with ORCA's vibrational-mode tools or another viewer that reads the Hessian output.

Do not treat every small negative frequency as proof of a valid transition state. Very low-frequency modes can arise from soft torsions, weakly bound fragments, incomplete optimization, integration-grid effects, or numerical noise. Tighten optimization and SCF thresholds, improve the grid, and re-evaluate the Hessian when a small imaginary value appears. If multiple substantial imaginary modes remain, the structure is not a validated first-order transition state.

- One significant imaginary mode should align with the proposed reaction coordinate.
- A tiny negative mode should be interpreted with its eigenvector and numerical sensitivity, not by its sign alone.
- Multiple significant imaginary modes usually indicate a higher-order saddle point or an unconverged structure.

<a id="irc"></a>
## 4. Use IRC to test whether the saddle point connects the intended minima

Frequency analysis is a local test. An intrinsic reaction coordinate calculation follows downhill paths away from the transition structure and helps determine which minima are connected to it. Run both directions, then inspect the endpoints and confirm that they relax to the intended reactant and product basins.

Use the same method and basis set for the transition-state optimization, frequency calculation, and IRC unless there is a clearly justified reason otherwise. Compare endpoint structures chemically rather than relying only on a trajectory filename. If the IRC reaches an unexpected minimum, revisit the proposed mechanism or the transition-state guess.

<a id="reporting"></a>
## 5. What to report in a defensible transition-state assignment

Keep the optimized transition-state coordinates, Hessian, full frequency list, normal-mode visualisation, IRC input and trajectories, and endpoint optimizations. Report the method, basis set, dispersion treatment, solvent model, charge, multiplicity, convergence criteria, and the value and character of the imaginary mode. State how the endpoint connectivity was established.

A useful final audit asks three separate questions: did the geometry optimization converge; does the Hessian identify the expected first-order saddle; and do the forward and reverse paths connect the intended minima? A positive answer to only the first question is not enough.
