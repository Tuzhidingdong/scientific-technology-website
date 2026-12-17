---
routeSlug: "orca-neb-ts-imaginary-frequency-troubleshooting"
title: "ORCA NEB-TS Troubleshooting: Imaginary Modes, IRC"
description: "Troubleshoot ORCA NEB-TS path instability, climbing-image failures, and extra imaginary modes, then verify the reaction using two-sided IRC calculations."
category: "computational"
lang: "en"
publishedAt: "2026-12-18"
updatedAt: "2026-12-18"
status: "published"
readingTime: "10 min read"
tags:
  - "ORCA"
  - "NEB-TS"
  - "transition-state search"
  - "IRC"
keywords:
  - "ORCA NEB-TS not converging"
  - "ORCA NEB-TS multiple imaginary frequencies"
  - "ORCA climbing image troubleshooting"
  - "ORCA IRC transition state validation"
  - "NEB-TS reaction pathway DFT"
sources:
  - label: "ORCA 6.1 Manual — Nudged Elastic Band Method and NEB-TS"
    url: "https://www.faccts.de/docs/orca/6.1/manual/contents/structurereactivity/neb.html"
  - label: "ORCA Manual — Intrinsic Reaction Coordinate"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/structurereactivity/irc.html"
  - label: "ORCA 6.1 Tutorials — Intrinsic Reaction Coordinate"
    url: "https://www.faccts.de/docs/orca/6.1/tutorials/react/irc.html"
related:
  - "vasp-neb-climbing-image-convergence-guide"
  - "cp2k-aimd-energy-drift-thermostat-troubleshooting"
  - "reviewer-comment-mechanism-needs-dft-validation"
faqs:
  - question: "Does NEB-TS convergence prove that the final structure is a valid transition state?"
    answer: "No. NEB-TS provides a pathway-informed saddle-point refinement, but the final Hessian, reaction-coordinate mode, and downhill connectivity still need independent checks."
  - question: "How many imaginary frequencies should a first-order transition state have?"
    answer: "A conventional first-order saddle point should have one chemically meaningful imaginary mode. Extra modes require inspection and may indicate an unconverged structure, a different saddle, or numerical noise."
  - question: "Can IRC repair a transition state that has several imaginary modes?"
    answer: "No. IRC tests connectivity from a sufficiently characterized transition state; it does not repair a poor Hessian or turn a higher-order saddle into the intended first-order saddle."
---

## Separate the NEB path problem from the saddle-point problem

ORCA's NEB-TS workflow combines a double-ended path search with a single-ended eigenvector-following refinement. The climbing-image NEB stage approaches the minimum-energy path; the climbing image is then used to seed the EF-P-RFO saddle-point search. A path that has not settled, a climbing image that is poorly positioned, and a final saddle-point optimization that fails are different failure modes.

Preserve the complete output and exact input, then identify the last completed stage. Record endpoint energies, image energies, image spacing, optimizer residuals, and the climbing-image geometry. Do not interpret a partially converged path as a transition state merely because one intermediate image looks plausible.

## 1. Validate endpoints and atom mapping

Optimize reactant and product independently with the same electronic-structure model intended for the path. Confirm that both are local minima and represent the same composition, charge, multiplicity, and atom mapping. A changed atom order, proton assignment, coordination number, or periodic image can create a path through an unintended rearrangement.

Compare endpoint structures using chemically meaningful coordinates: forming and breaking bond distances, coordination changes, proton-transfer coordinates, and relevant torsions. If the endpoints differ by several unrelated events, split the process into elementary steps. One NEB path is a poor way to hide several mechanistic events inside one interpolation.

## 2. Diagnose image instability rather than adding images blindly

Inspect whether adjacent images are distributed sensibly and whether the climbing image is separated by a large geometry jump. Image crowding, path kinks, or abrupt coordination changes can produce large perpendicular forces or an unreliable tangent estimate. Check the initial interpolation, atom correspondence, and whether the image count resolves the chemical event.

Use a controlled triage order: rebuild the path if bonds or atom mappings are inconsistent; add images only where a path bend or localized event is under-resolved; confirm endpoints are relaxed and constraints are consistent; control overly aggressive optimizer steps; then compare geometry and energy profiles after each individual change.

More images do not automatically improve a path. They increase degrees of freedom and cost, but do not repair a poor interpolation or incorrect reaction definition.

## 3. Understand the NEB-TS handoff and Hessian

The NEB stage prepares a pathway-guided starting structure for the final eigenvector-following search. Check that the climbing image has reached its handoff tolerance and that its tangent plausibly follows the unstable direction. If EF-P-RFO moves toward an unrelated geometry, inspect the climbing-image tangent and starting structure rather than only increasing the iteration limit.

The initial Hessian may be analytical when available or use an empirical approximation. The optimization must still locate a stationary point on the intended electronic surface. Monitor electronic convergence at every geometry step: an SCF state switch, a change in spin character, or inconsistent occupations can make the nuclear trajectory appear unstable.

## 4. Interpret several imaginary frequencies physically

For a conventional elementary reaction, the optimized transition structure should be a first-order saddle point: one negative Hessian eigenvalue, reported as one imaginary frequency. Visualize the displacement vector. It should describe the proposed reaction coordinate, such as bond formation and cleavage, proton transfer, or a coordination rearrangement expected by the mechanism.

Additional imaginary modes have different possible origins. A large extra mode may indicate an unconverged optimization, a different saddle direction, or a structure that is not a first-order saddle. Very small modes can arise from floppy fragments, weak intermolecular contacts, nearly free rotations, or numerical sensitivity. Do not classify a mode from its frequency number alone: inspect atomic displacements and test whether tighter optimization or better numerical settings change it.

Recompute the Hessian only after the geometry is sufficiently stationary. Check integration grids, SCF thresholds, basis and effective-core-potential choices, and whether constraints were released consistently. For flexible complexes, consider whether weakly bound fragments complicate the low-frequency spectrum. Do not delete inconvenient modes simply to obtain one imaginary frequency.

## 5. Validate both sides with IRC

IRC follows downhill paths away from the transition structure. The two initial displacements follow opposite signs of the lowest-frequency eigenvector, so run and inspect both directions. Confirm that the paths descend smoothly and relax to the intended product and reactant basins, respectively.

If either branch reaches an unexpected minimum, the transition state may connect a different pair of structures, the displacement may be unsuitable for the numerical setup, or the proposed endpoints may not be the nearest basins. Re-optimize IRC endpoints without path constraints and compare their structures and energies with separately optimized minima. Verify atom mapping, proton positions, and coordination changes at both ends.

## 6. Build a defensible evidence package

Archive the ORCA version, complete input and output, endpoint geometries, relevant path images, final transition-state geometry, Hessian or frequency output, mode visualization, and both IRC trajectories. Report method, basis and ECP, dispersion and solvation treatment, charge and multiplicity, optimizer settings, frequency result, and identities of the two IRC endpoints.

A defensible conclusion states what was established: a converged path, a first-order saddle with a reaction-coordinate mode, and downhill connectivity to the claimed minima. If evidence supports only a candidate pathway, label it as a candidate rather than proof of a unique mechanism.
