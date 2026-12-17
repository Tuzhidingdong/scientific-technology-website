---
routeSlug: "multiwfn-charge-analysis-bader-cm5-hirshfeld-guide"
title: "Multiwfn Charge and Bond Analysis: Bader, Hirshfeld, CM5, and IGMH"
description: "Choose defensible Multiwfn charge, bond-order, and IGMH analyses; diagnose wavefunction, density-grid, format, and interpretation errors."
category: "computational"
lang: "en"
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
status: "published"
readingTime: "10 min read"
tags:
  - "Multiwfn"
  - "Bader"
  - "Hirshfeld"
  - "CM5"
  - "IGMH"
  - "bond order"
keywords:
  - "Multiwfn Bader Hirshfeld CM5"
  - "Multiwfn IGMH analysis"
  - "Multiwfn charge analysis error"
  - "Multiwfn bond order Mayer Wiberg"
sources:
  - label: "Multiwfn Official Website and Manual Downloads"
    url: "https://sobereva.com/multiwfn/"
  - label: "Multiwfn Quick Start — Charge, Bond, and IGMH Modules"
    url: "https://sobereva.com/multiwfn/misc/Multiwfn%20quick%20start.pdf"
  - label: "Henkelman Group — Bader Charge Analysis"
    url: "https://theory.cm.utexas.edu/bader/"
related:
  - "computational-methods-reproducibility-checklist"
  - "vasp-dft-plus-u-hubbard-parameter-selection"
  - "orca-scf-convergence-open-shell"
faqs:
  - question: "Can Bader, Hirshfeld, and CM5 charges be compared as identical observables?"
    answer: "No. They use different density-partitioning or correction definitions. Compare trends only when method, density, geometry, and numerical settings are consistently specified."
  - question: "Does IGMH produce an atomic charge or bond order?"
    answer: "No. IGMH analyses interaction regions using a Hirshfeld partition of molecular density. It is not a substitute for charge or bond-order analysis."
  - question: "Why do Multiwfn results change when I switch wavefunction files?"
    answer: "A file may encode another geometry, basis, density, spin state, or theory level. Check that the converged wavefunction, atom order, and grids correspond to the same structure."
---

## Decide what the analysis is meant to establish

Atomic charges, bond orders, and weak-interaction maps answer different questions. A charge scheme partitions electron density or transforms populations into atom-centred values. A bond-order index estimates a particular form of orbital or density sharing. IGMH visualises interaction regions using a Hirshfeld partition of molecular density. These outputs are not interchangeable evidence for charge transfer or bond strength.

Before opening Multiwfn, define the target observable: net atomic charge, charge redistribution between fragments, bond-order trend, or the spatial location of an intermolecular contact. Select one primary descriptor and, where the conclusion is method-sensitive, one independent cross-check.

## 1. Understand what each charge model measures

Bader/QTAIM analysis divides space using zero-flux surfaces in the gradient of electron density. It is a real-space partition and can be applied to grid densities, but numerical quality depends on the density grid and appropriate treatment of core and valence density.

Hirshfeld analysis uses stockholder weights based on promolecular atomic densities. It is generally smooth and interpretable, but may yield relatively small charge magnitudes. Hirshfeld-I iteratively updates reference atoms and is a distinct variant. CM5 is a correction built on Hirshfeld populations to improve agreement with selected molecular charge benchmarks; it is not a new real-space basin partition. Do not report CM5 as a Bader charge.

## 2. Keep charge, bond order, and IGMH in separate evidence tracks

Mayer and Wiberg bond orders depend on the orbital basis and population formalism. Fuzzy bond order and Laplacian-based measures have different definitions and sensitivities. A bond-order trend should use a consistent basis, orbital representation, geometry, and method. Do not turn an index into literal bond strength without calibration or supporting evidence.

IGMH is an independent-gradient-model analysis based on Hirshfeld partitioning. It highlights spatial regions associated with interactions and is commonly visualised with sign(lambda2)rho and reduced-gradient descriptors. It does not assign atomic charges, prove a covalent bond, or provide a unique interaction energy. Use it with geometry, density topology, spectroscopy, or energy decomposition when the claim requires those forms of evidence.

## 3. Validate the wavefunction and density before running modules

Use a wavefunction generated from the exact converged geometry and electronic state being analysed. Supported formats depend on the installed Multiwfn release and file content; check the matching manual. A periodic VASP CHGCAR-based Bader workflow is not automatically equivalent to molecular wavefunction analysis.

Check atom order, total charge, multiplicity, basis and ECP information, geometry, and whether the density is all-electron or valence-only. Bader integration can be sensitive to grid density and reconstruction of all-electron density. Keep density-generation settings comparable across systems.

## 4. Launch Multiwfn through a reproducible file check

This shell wrapper verifies the wavefunction file and starts the interactive program. Select the relevant module using the manual for the installed build. Menu numbers can change between releases and are deliberately not hard-coded.

~~~bash
#!/usr/bin/env bash
set -euo pipefail
test "$#" -eq 1 || { echo "Usage: ./run_multiwfn.sh calculation.fchk" >&2; exit 2; }
wfn="$1"
test -s "$wfn"
command -v Multiwfn >/dev/null 2>&1 || { echo "Multiwfn is not in PATH" >&2; exit 127; }
printf 'Input wavefunction: %s\n' "$wfn"
Multiwfn "$wfn"
~~~

Keep the transcript, selected module, output files, and manual version with the analysis. If menu input is automated, bind the script to a documented release and test it against a known example before batch processing.

## 5. Match symptoms to the correct numerical check

| Symptom | Possible cause | Recommended check |
|---|---|---|
| Charges do not sum to expected net charge | Wrong electron count, incomplete integration, density mismatch | Check charge, multiplicity, and integration grid |
| Bader values vary with grid density | Grid too coarse or core density inconsistent | Re-run with denser density and documented reconstruction |
| Hirshfeld charges are small | Normal partition feature or wrong reference state | Compare definitions, not only magnitudes |
| CM5 differs from Hirshfeld | Expected correction behaviour | Label each method and keep results separate |
| IGMH map is diffuse | Isovalue, grid, fragment definition, or density issue | Test grid and visualisation settings; inspect geometry |
| Bond orders change with basis | Basis dependence | Use a consistent basis and report sensitivity |

Do not average different charge schemes into a single consensus charge. A method comparison is useful when the physical trend survives defensible alternatives, not when unlike definitions are blended.

## 6. Interpret results as model-dependent evidence

Report the method, program version, wavefunction or density source, geometry, charge and spin state, basis or PAW details, grid settings, and atom or fragment grouping. For charge-transfer claims, compare the same atoms or fragments across the same structures and state the sign convention. Charge-difference maps and orbital or density-of-states analysis may provide complementary evidence.

For IGMH, give fragment partition, grid and isovalue settings, colour convention, and the contact being discussed. For bond orders, name the exact index and basis. State whether the result is a trend, qualitative assignment, or calibrated quantity.

## 7. Cite the software and retain the analysis record

The Multiwfn project provides a current manual and quick-start document. Check the installed build's update date and use the citation guidance distributed with that version. Archive executable version, input wavefunction, cube or grid files, script, menu selections, and raw outputs. If the tool is central to the main-text analysis, do not hide its citation only in Supporting Information when the software's citation guidance requests a main-text citation.
