---
routeSlug: scf-convergence-troubleshooting
title: "Diagnosing SCF Convergence Failures in DFT Calculations"
description: "A practical, evidence-led workflow for separating electronic, geometry, input, and resource failures before changing DFT settings."
category: computational
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
status: published
readingTime: "12 min read"
tags:
  - DFT
  - SCF
  - troubleshooting
  - computational chemistry
faqs:
  - question: "Should I increase the maximum number of SCF cycles first?"
    answer: "Not automatically. First identify whether the residual is decreasing, oscillating, or stagnant. More cycles help only when the calculation is making meaningful progress toward a stable solution."
  - question: "Can a geometry optimisation fail because SCF did not converge?"
    answer: "Yes. Geometry optimisers rely on electronic energies and gradients. An unconverged electronic step can invalidate the forces and make the apparent geometry failure a downstream symptom."
  - question: "Is switching to a different functional a good convergence fix?"
    answer: "It changes the scientific model, not merely the numerical procedure. Diagnose the density, spin state, basis, occupations, and solver behaviour before changing the functional."
  - question: "Are the same convergence settings suitable for every DFT package?"
    answer: "No. SCF algorithms and keywords differ between engines and versions. Translate the diagnostic intent into the documentation for the exact software version instead of copying settings across packages."
---

## Start by identifying which calculation actually failed

A message about an unconverged calculation is a symptom, not a diagnosis. In a density-functional theory workflow, the electronic self-consistent field (SCF) cycle is nested inside tasks such as geometry optimisation, frequencies, molecular dynamics, and single-point energy evaluation. A failed geometry step may therefore be caused by an electronic problem several layers below the optimiser.

Before editing an input file, identify the last completed task and the first task that did not complete. Read the end of the output, then work backwards to the last trustworthy energy, density, gradient, and iteration summary. Do not treat a partially written final energy as a converged result.

The first decision is to separate four failure classes:

1. **Electronic convergence:** the density or energy residual does not satisfy the requested criterion.
2. **Geometry convergence:** electronic steps finish, but forces or displacements do not satisfy the geometry criteria.
3. **Input or model definition:** the requested charge, multiplicity, atoms, basis, pseudopotential, or method is inconsistent or unsupported.
4. **Execution or resource failure:** the job is interrupted, runs out of memory, exceeds a wall-time limit, or cannot access a required runtime component.

These classes need different remedies. Increasing the SCF iteration limit cannot repair an invalid multiplicity or an out-of-memory termination.

## Read the iteration history, not just the final line

The shape of the SCF history is often more informative than the final error message. Record the total energy, density residual, orbital occupation changes, and any reported DIIS or solver diagnostics for the final several iterations.

### Oscillating residuals or alternating energies

Repeated switching between two or more electronic states often points to an unstable update. Possible causes include charge sloshing in an extended or weakly screened system, an unsuitable initial density, near-degenerate orbitals, or an aggressive extrapolation step.

A controlled response is to test a more conservative density update or damping strategy supported by the chosen engine. For periodic or large-cell systems, also consider whether the density response is physically difficult to converge. Do not simultaneously change the functional, basis, spin state, and mixing parameters: doing so makes the result impossible to interpret.

### Slow but consistent progress

If the residual decreases steadily but does not reach tolerance, the numerical procedure may be stable but inefficient. Check whether the requested tolerance is appropriate for the next task. A frequency calculation or a comparison of small energy differences may need tighter electronic convergence than an exploratory structure.

A better initial guess, a suitable orbital solver, or a staged convergence schedule can help. Any staged schedule must finish at the scientifically required final tolerance; a loose preliminary threshold is not the final result.

### Abrupt instability after an occupation or spin change

Inspect the electron count, total charge, multiplicity, and spin treatment. Confirm that the intended oxidation and spin state is chemically plausible for the structure. Open-shell systems, transition-metal centres, radicals, and systems with near-degenerate states may have several locally stable solutions.

Where the science permits, compare more than one defensible initial guess and retain the convergence history for each. A converged solution is not automatically the physically preferred state. Compare the resulting spin density, occupations, symmetry, and energy, and report how the selected state was chosen.

## Check the model before tuning the solver

Numerical settings cannot compensate for a poorly defined calculation. Verify these items against the structure and the scientific question:

- **Composition and electron count:** check atom identities, total charge, electron parity, and whether the selected multiplicity is possible.
- **Basis and effective core potentials:** confirm that every element has a compatible basis and, where relevant, a compatible pseudopotential or core potential.
- **Initial geometry:** inspect unusually short contacts, overlapping atoms, incorrect units, and unintended periodic images.
- **Occupations and smearing:** for metallic or small-gap systems, determine whether the occupation treatment is appropriate to the electronic structure and intended observable.
- **Symmetry and constraints:** check whether symmetry restrictions or frozen degrees of freedom prevent the state or geometry you intend to describe.
- **Numerical integration:** for methods using atom-centred grids, verify that the grid quality is adequate for the system and the property being reported.

Keep a copy of the original input and output before each controlled test. This makes it possible to distinguish a numerical improvement from an accidental change in the scientific model.

## Apply one diagnostic change at a time

The following table describes diagnostic intent, not universal keyword recommendations. Exact controls, defaults, and interactions are engine- and version-specific.

| Observation | Diagnostic direction | What to verify |
| --- | --- | --- |
| Strong oscillation | More conservative density updates or damping | Residual trend and stability of the final state |
| Slow monotonic convergence | Initial guess, solver choice, or staged thresholds | Final energy and density meet the required tolerance |
| Metallic or small-gap behaviour | Occupation treatment and physically justified smearing | Sensitivity of the reported property to the smearing choice |
| Open-shell instability | Charge, multiplicity, spin initialisation, and alternative states | Spin density, occupations, and relative energies |
| Failure during geometry optimisation | Electronic convergence before geometry thresholds | Whether every force evaluation is trustworthy |
| Job stops without an SCF diagnosis | Memory, wall time, filesystem, and runtime logs | Whether the process completed the intended calculation |

After each change, compare the same diagnostics. If the calculation converges only after changing the basis, functional, charge, or spin state, treat that as a change to the model and document the scientific reason. Do not hide such a change inside a generic troubleshooting step.

## A reproducible troubleshooting record

A short diagnostic record prevents a successful run from becoming an unexplained collection of settings. The following template can be stored alongside the input and output files.

~~~yaml
calculation:
  engine: "<name and exact version>"
  task: "single-point | geometry optimisation | frequency"
  model:
    charge: "<integer>"
    multiplicity: "<integer>"
    method: "<functional and dispersion treatment>"
    basis_or_pseudopotential: "<explicit choices>"
diagnosis:
  first_failed_stage: "<task and iteration>"
  residual_pattern: "oscillating | decreasing | stagnant | unavailable"
  last_trustworthy_energy: "<value and unit, or null>"
tests:
  - change: "<one controlled change>"
    reason: "<diagnostic hypothesis>"
    outcome: "<measured effect>"
acceptance:
  final_scf_criterion: "<actual threshold>"
  geometry_criteria: "<actual thresholds, when applicable>"
  independent_recheck: "<what was repeated or compared>"
limitations:
  - "<remaining uncertainty or unresolved warning>"
~~~

A useful handover includes the original and final inputs, unedited output, software version, execution resources, convergence criteria, and a concise explanation of each change. If the output is intended for publication, also state whether the chosen electronic state and numerical settings were checked for sensitivity.

## When to stop tuning

Stop and revisit the model when repeated numerical adjustments produce different electronic states, when the result is highly sensitive to arbitrary starting conditions, or when the required state is not chemically defensible. Escalate the problem when the basis or pseudopotential is unavailable, the calculation requires a different physical model, or the engine reports a runtime failure unrelated to SCF behaviour.

A converged calculation is necessary, but it is not sufficient. The result must also be physically interpretable, reproducible, and appropriate to the question being asked.

## Related specialist support

For a scoped assessment, provide the structure, intended charge and spin state, input and output files, exact engine version, and the property you need to establish. Aequo's computational support can help separate model-definition issues from solver and execution problems, document controlled tests, and prepare a reproducible calculation handover. No specific result is promised before the system and evidence are reviewed.
