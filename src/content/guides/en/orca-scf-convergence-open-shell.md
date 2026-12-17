---
routeSlug: "orca-scf-convergence-open-shell"
title: "ORCA SCF Not Converging? A Diagnostic Workflow for Open-Shell Systems"
description: "Diagnose ORCA SCF oscillation, DIIS failure, spin-state changes, and difficult transition-metal calculations with a controlled workflow."
category: computational
categoryLabel: "Computational chemistry"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 9
status: published
readingTime: "9 min"
summary: "A practical ORCA SCF troubleshooting sequence: identify the failure pattern, verify charge and spin, stabilize the initial guess, choose a convergence algorithm, and validate the final electronic state."
tags:
  - "ORCA SCF not converging"
  - "ORCA DIIS convergence"
  - "ORCA transition metal SCF"
  - "open-shell DFT convergence"
keywords:
  - "ORCA SCF not converging"
  - "ORCA DIIS convergence"
  - "ORCA transition metal SCF"
  - "open-shell DFT convergence"
sources:
  - label: "ORCA 6.1.1 Manual — Self-Consistent-Field"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/essentialelements/scf.html"
  - label: "ORCA 6.1.1 Manual — Troubleshooting"
    url: "https://orca-manual.mpi-muelheim.mpg.de/contents/quickstartguide/troubleshooting.html"
related:
  - "orca-transition-state-imaginary-frequency"
  - "vasp-electronic-convergence-magnetic-systems"
  - "cp2k-solid-liquid-interface-convergence"
faqs:
  - question: "Should I only increase MaxIter when ORCA SCF reaches the iteration limit?"
    answer: "No. Increase the limit only when the residual is steadily decreasing. Oscillation, DIIS instability, or a wrong electronic state calls for a different diagnosis."
  - question: "Does normal termination prove that the lowest-energy spin state was found?"
    answer: "No. Different initial guesses can converge to different stationary electronic solutions. Compare chemically plausible spin states consistently and inspect stability and spin populations."
---

<a id="read-the-log"></a>
## 1. Read the convergence pattern before changing keywords

An SCF calculation can fail in several different ways: the energy alternates between two values, the density residual stalls, the DIIS history becomes unstable, or the calculation converges to an electronic state that is chemically implausible. These patterns are not interchangeable. Increasing the iteration limit only helps when the residual is decreasing slowly; it does not repair a wrong charge, an unsuitable spin state, a poor geometry, or an unstable occupation pattern.

Start from the first failed cycle in the output. Track the total energy, the density or orbital-gradient residuals, orbital occupations, spin expectation value where reported, and any warnings about linear dependence or numerical integration. Preserve the original output and input before testing a change. A one-variable-at-a-time comparison is much more informative than replacing the method, basis, grid, and SCF algorithm in one edit.

<a id="verify-state"></a>
## 2. Verify charge, multiplicity, and the intended spin solution

For open-shell transition-metal systems, the first question is whether the requested electronic state is physically meaningful for the structure. Re-check the total charge, multiplicity, oxidation-state assumptions, ligand coordination, and atom ordering. A converged determinant is not automatically the ground state, and different initial guesses can converge to different local solutions.

Where antiferromagnetic coupling or an open-shell singlet is intended, a broken-symmetry solution may be needed. Treat it as a deliberate state-selection problem: record the initial local-spin pattern, the final spin populations, and the stability of the solution. Compare plausible spin states using a consistent geometry protocol, functional, basis, relativistic treatment, and solvation model. Do not compare energies from calculations that differ in more than the electronic state.

- Check charge and multiplicity against the chemical model, not a copied input template.
- Inspect the geometry for short contacts, incorrect connectivity, and inconsistent atom labels.
- Test more than one chemically justified initial guess when competing spin solutions are plausible.
- Keep the same model chemistry when comparing candidate states.

<a id="stabilize-scf"></a>
## 3. Stabilize the calculation in a controlled order

Begin with a robust baseline and change one control at a time. A less aggressive convergence path, damping or level shifting, and a better initial orbital guess can help when the density oscillates. ORCA provides several SCF strategies; the appropriate choice depends on whether the problem is a poor initial guess, strong near-degeneracy, or an unstable DIIS trajectory.

Do not assume that the most aggressive convergence setting is always best. A tight final threshold is useful after the state is stable, but making every early iteration extremely tight can waste time or magnify numerical noise. For difficult cases where conventional DIIS/SOSCF approaches fail, the ORCA manual documents the Trust-Region Augmented Hessian method. It can be requested with TRAH, while AutoTRAH can switch to it after monitoring slow convergence.

- Try a chemically sensible initial guess and a conservative convergence path first.
- If oscillations persist, test damping or level shifting rather than changing multiple settings together.
- Use TRAH or AutoTRAH for genuinely difficult SCF cases; inspect the converged solution afterwards.
- Check numerical grid and basis quality before interpreting tiny energy differences.

```
! PBE def2-SVP TightSCF
%scf
  AutoTRAH true
end
* xyz 0 2
  ...
*
```

> The snippet illustrates where AutoTRAH is placed; it is not a universal input recipe. Replace the geometry, charge, multiplicity, functional, basis, and any required ECPs with values justified for the system.

<a id="validate-result"></a>
## 4. Validate the electronic solution, not just the termination message

After normal termination, verify that the final residual meets the requested threshold and that the orbital occupations, spin density, and molecular-orbital character are consistent with the intended state. For open-shell singlets and other delicate cases, inspect SCF stability where appropriate. If the solution changes substantially with a small change in the initial guess, report that sensitivity rather than presenting one output as uniquely determined.

Finally, run a consistency check on the property that matters: relative spin-state energies, a reaction energy, a charge distribution, or a spectral descriptor. Tighten the integration grid and SCF threshold for the final comparison, then confirm that the conclusion is not an artefact of a particular starting guess. Archive the ORCA version, full input, output, geometry, basis/ECP files, and restart files.

<a id="triage"></a>
## 5. A compact triage sequence

Use the following sequence to reduce blind trial-and-error: (i) validate the structure and electron count; (ii) confirm the intended spin state; (iii) reproduce the failure with the original settings; (iv) change one convergence control; (v) compare independent initial guesses; and (vi) validate the final state and target property. If a calculation only converges after changing the physical model, label it as a different model rather than a repaired run.
