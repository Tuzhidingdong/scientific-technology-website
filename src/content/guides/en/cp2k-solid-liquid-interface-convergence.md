---
routeSlug: "cp2k-solid-liquid-interface-convergence"
title: "CP2K Solid–Liquid Interface DFT: A Convergence Checklist for Slabs and Water Layers"
description: "Converge CP2K solid–liquid interfaces by separating the physical cell, electrostatic boundary conditions, GPW grids, SCF strategy, and finite-size tests."
category: computational
categoryLabel: "Computational chemistry"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 10
status: published
readingTime: "10 min"
summary: "A practical CP2K workflow for slab–liquid models: define periodicity and electrostatics first, then converge grids, cell dimensions, electronic occupations, and the observable of interest."
tags:
  - "CP2K solid liquid interface"
  - "CP2K slab DFT convergence"
  - "CP2K Poisson solver XY"
  - "CP2K CUTOFF REL_CUTOFF interface"
keywords:
  - "CP2K solid liquid interface"
  - "CP2K slab DFT convergence"
  - "CP2K Poisson solver XY"
  - "CP2K CUTOFF REL_CUTOFF interface"
sources:
  - label: "CP2K 2026.2 — SCF convergence guide"
    url: "https://manual.cp2k.org/cp2k-2026_2-branch/methods/dft/convergence.html"
  - label: "CP2K — Electrostatics and Poisson solvers"
    url: "https://manual.cp2k.org/trunk/methods/dft/electrostatics/index.html"
  - label: "CP2K — CUTOFF and REL_CUTOFF convergence"
    url: "https://manual.cp2k.org/cp2k-2025_1-branch/methods/dft/cutoff.html"
related:
  - "vasp-electronic-convergence-magnetic-systems"
  - "mace-finetuning-data-sampling"
  - "computational-methods-reproducibility-checklist"
faqs:
  - question: "Can I use the default periodic Poisson solver for every CP2K slab?"
    answer: "No. The fully periodic solver is for three-dimensional periodic systems. A slab requires a solver and electrostatic periodicity compatible with the intended boundary conditions."
  - question: "Should I converge only the total energy?"
    answer: "No. Converge the property that supports the scientific claim, such as adsorption-energy differences, forces, charge transfer, potential profiles, or barriers."
---

<a id="physical-model"></a>
## 1. Converge the physical interface model before tuning SCF

A solid–liquid interface is not just a slab plus a numerical vacuum gap. Decide which directions are periodic, how many solid layers and liquid layers are represented, whether the interface is symmetric, and whether the cell carries net charge or an applied field. The liquid thickness, surface termination, coverage, and cell area can change the actual chemistry, so they should not be treated as interchangeable convergence parameters.

Write down the target observable before starting a convergence campaign: adsorption energy, interfacial charge transfer, work function, planar-averaged potential, structural order, or an activation barrier. A total-energy plateau alone may not prove that the chosen observable is converged.

<a id="electrostatics"></a>
## 2. Match atomic periodicity and electrostatic boundary conditions

In CP2K, CELL/PERIODIC controls the periodicity used for the atomic system and pair lists, while DFT/POISSON/PERIODIC controls the periodic directions of the electrostatic Green's function. They should normally describe the same physical model. A slab periodic in x and y needs an electrostatic treatment that is valid for two-dimensional periodicity; the default fully periodic solver is not automatically appropriate for a slab with a nonperiodic surface-normal direction.

Choose POISSON_SOLVER from the supported combinations for the installed CP2K version and the density boundary conditions. ANALYTIC, WAVELET, MT, and IMPLICIT have different assumptions and limitations. Do not copy a Poisson block from an isolated molecule or a bulk crystal without checking its periodicity. For charged interfaces, state the charge-compensation convention and how the electrostatic potential is referenced.

```
&SUBSYS
  &CELL
    PERIODIC XY
    ABC 18.0 18.0 35.0
  &END CELL
&END SUBSYS
&DFT
  &POISSON
    PERIODIC XY
    POISSON_SOLVER ANALYTIC
  &END POISSON
&END DFT
```

> This is a boundary-condition illustration for a two-dimensionally periodic slab, not a validated input for every interface. Verify solver support, cell geometry, charge treatment, and CP2K version.

<a id="grid"></a>
## 3. Converge CUTOFF and REL_CUTOFF as separate controls

CP2K's GPW method uses a multilevel real-space grid. CUTOFF and REL_CUTOFF influence the grid representation and should be converged systematically rather than selected from a generic table. Compare the quantity relevant to the study, such as adsorption-energy differences or forces, across a small sequence of values. Keep basis sets, pseudopotentials, functional, cell, and SCF criteria fixed during each test.

Grid convergence can interact with cell size and geometry because changing the cell may change the FFT grid. When testing vacuum or lateral cell dimensions, check that changes in the result are not simply grid changes. Record the basis and pseudopotential files used, including their source and version.

<a id="scf"></a>
## 4. Select an SCF algorithm that matches the electronic character

Metallic or partially occupied interface states can make straightforward orbital-transformation workflows difficult. CP2K's convergence guidance distinguishes OT minimization from diagonalization and discusses electronic temperature or smearing for difficult systems. The right choice depends on whether the model is insulating, metallic, or has near-degenerate states; do not force an OT setup onto a system for which its occupation assumptions are unsuitable.

Set EPS_SCF and MAX_SCF after the baseline is stable, and inspect whether the residual decreases smoothly. If the interface is conducting and the cell is small, k-point sampling may be necessary to obtain a reliable electronic state. Converge k-points against the target property, not only the total energy.

<a id="finite-size"></a>
## 5. Separate vacuum, liquid thickness, and lateral-size tests

Use separate test series for (i) the nonperiodic surface-normal dimension, (ii) liquid-layer thickness, and (iii) lateral surface area. Change one physical dimension at a time and preserve the same surface structure and coverage. For a slab, inspect the planar-averaged electrostatic potential, electron density near cell boundaries, and the localization of relevant orbitals.

Finish with a production-level calculation and report the residual uncertainty in the observable. Archive the CP2K version, input and restart files, coordinates, basis and potential libraries, grid settings, periodicity, Poisson solver, SCF history, k-point setup, and convergence series. These details are essential when a reviewer asks whether an interfacial energy difference is a finite-size artefact.
