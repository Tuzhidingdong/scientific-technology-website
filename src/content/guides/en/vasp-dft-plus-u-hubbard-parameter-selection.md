---
routeSlug: "vasp-dft-plus-u-hubbard-parameter-selection"
title: "VASP DFT+U Parameter Selection: U, J, and Magnetic Ground States"
description: "Select defensible VASP DFT+U values, distinguish Ueff from separate U and J, and test competing magnetic initializations before claiming a ground state."
category: "computational"
lang: "en"
publishedAt: "2026-12-18"
updatedAt: "2026-12-18"
status: "published"
readingTime: "10 min read"
tags:
  - "VASP"
  - "DFT+U"
  - "Hubbard U"
  - "magnetic ordering"
keywords:
  - "VASP DFT+U U J selection"
  - "VASP Hubbard U transition metals"
  - "VASP LDAUTYPE 2 Dudarev"
  - "VASP MAGMOM magnetic ground state"
  - "DFT+U magnetic initialization comparison"
sources:
  - label: "VASP Wiki — DFT+U"
    url: "https://vasp.at/wiki/DFT%2BU"
  - label: "VASP Wiki — LDAUTYPE"
    url: "https://vasp.at/wiki/LDAUTYPE"
  - label: "VASP Wiki — MAGMOM"
    url: "https://vasp.at/wiki/index.php/MAGMOM"
  - label: "VASP Tutorial — DFT+U and DFT+DMFT"
    url: "https://vasp.at/tutorials/latest/strongly_correlated/part2/"
related:
  - "vasp-neb-climbing-image-convergence-guide"
  - "vasp-electronic-convergence-magnetic-systems"
  - "multiwfn-charge-analysis-bader-cm5-hirshfeld-guide"
faqs:
  - question: "Can I copy a published U value for the same transition-metal element?"
    answer: "Not safely without checking the functional, PAW dataset, oxidation state, coordination, projector definition, and whether the source reports U, J, or Ueff. Treat literature values as context, not a universal constant."
  - question: "Is LDAUTYPE=2 equivalent to reporting separate U and J values?"
    answer: "For the Dudarev formulation, the relevant parameter is Ueff = U minus J. If the paper reports separate U and J, state the formulation and values explicitly rather than comparing unlike conventions."
  - question: "Does a converged ISPIN=2 calculation identify the magnetic ground state?"
    answer: "No. It identifies a self-consistent magnetic solution reached from one initialization. Competing ferro-, antiferro-, ferri- or noncollinear states may converge to different local minima and require consistent energy comparisons."
---

## Treat U as part of the physical model, not a convergence knob

DFT+U corrects selected localized orbitals through an additional on-site interaction. It can improve a description of correlated transition-metal d states or rare-earth f states, but it does not automatically make a functional accurate. The parameter depends on the electronic subspace, projector and PAW setup, oxidation and coordination environment, and the chosen exchange-correlation approximation.

The first question is not “What U is commonly used for this element?” It is “Which observable or electronic feature requires the correction, and how was the parameter defined?” A U value fitted to reproduce a band gap may not transfer to a magnetic exchange constant, redox energy, or defect formation energy.

## 1. Distinguish the DFT+U conventions

In VASP, LDAU activates the correction, while LDAUTYPE selects the formulation. The common Dudarev approach, LDAUTYPE = 2, depends on the effective parameter Ueff = U − J. The Liechtenstein formulation, LDAUTYPE = 1, keeps U and J distinct and treats exchange explicitly. A linear-response route is available through LDAUTYPE = 3 for estimating the interaction rather than selecting a fitted value.

Do not compare a reported Ueff with a separate U parameter as though they were the same quantity. In Methods, name the formulation, list the values used, and state whether a literature value, linear response, constrained random-phase approximation, or explicit fit motivated them. If the value is tuned against experiment, disclose the target observable and avoid describing it as an independently predicted parameter.

## 2. Build a parameter record for each atomic species

The LDAUL, LDAUU, and LDAUJ arrays follow the species order represented by POSCAR/POTCAR, not an informal list of elements. Check that the intended orbital channel is selected for each species and use −1 where no correction is applied. A common failure is assigning a transition-metal U to the wrong species after changing POSCAR order or merging POTCAR datasets.

A minimal audit table should record species order, correlated shell, LDAUTYPE, LDAUU and LDAUJ in eV, exact PAW label and release, exchange-correlation functional, and the occupation information actually inspected. For d-electron systems, check LMAXMIX when writing or reusing charge-density files for band-structure steps; VASP documents a higher value for retaining relevant on-site PAW occupancy information. Verify that self-consistent and fixed-charge post-processing steps are compatible.

## 3. Design magnetic initial states as a controlled search

ISPIN = 2 enables collinear spin polarization, but it does not determine which magnetic ordering is found. MAGMOM supplies initial local moments and can break symmetry. For a restart from a nonmagnetic charge density, it can initialize moments; when restarting from magnetic WAVECAR or CHGCAR, it also affects symmetry handling. Removing it without understanding the restart can cause a desired pattern to be symmetrized away.

Prepare a chemically justified set of initial states: ferromagnetic, plausible antiferromagnetic orderings, ferrimagnetic alternatives, and nonmagnetic references where relevant. The supercell must be large enough to represent the ordering being tested. A primitive cell that cannot encode alternating moments cannot establish that the ordering is unfavourable.

For every initialization, keep cell, PAW datasets, functional, k-point density, cutoff, smearing, electronic tolerance, ionic constraints, and DFT+U convention consistent. Relax all candidates with the same protocol, then compare energies per formula unit or magnetic site. Inspect local moments, total magnetization, occupations, and final symmetry—not only total energy.

## 4. Avoid false ground-state claims

A self-consistent solution is a stationary electronic state, not proof of the global magnetic minimum. Different MAGMOM patterns can converge to distinct local minima. Repeat selected starts with modest changes to initial moments, and test sensitivity to cell size and symmetry restrictions. For noncollinear magnetism or spin-orbit coupling, the degrees of freedom and interpretation of MAGMOM change; use the corresponding VASP documentation and a model capable of representing the desired spin directions.

When energy differences are small, converge numerical settings against the scale separating candidate states. Check k-point sampling, cutoff, smearing, electronic and ionic thresholds, and whether the same structural degrees of freedom were allowed to relax. If ordering changes under these tests, report that the assignment is unresolved rather than selecting the lowest result from one arbitrary set of starts.

## 5. Check transferability and report uncertainty

A practical U sensitivity analysis compares conclusions over a justified parameter interval. Monitor the property used in the paper: relative magnetic energies, local moments, band character, oxidation-state indicators, or redox trend. If a conclusion changes qualitatively within a small range of U, it is parameter-sensitive and should not be presented as robust.

For strongly correlated or mixed-valence systems, DFT+U may be insufficient. Consider whether hybrid functionals, beyond-DFT methods, experimental constraints, or more careful screening are needed. Do not increase U until a result matches a desired gap or magnetic moment without explaining that the procedure is calibration.

## 6. Reproducible VASP reporting checklist

Archive INCAR, POSCAR, KPOINTS, POTCAR identifiers (not necessarily redistribution-restricted files), OUTCAR, OSZICAR, relevant WAVECAR/CHGCAR files, and the exact VASP version. Report LDAUTYPE, LDAUL, LDAUU, LDAUJ, LMAXMIX, magnetic initializations, cell size, PAW labels, and numerical convergence criteria. Provide the candidate-state energy table and local-moment analysis used to assign the ordering.

A strong report separates how U was obtained, which magnetic states were tested, and what evidence supports the selected lowest-energy state. This lets readers reproduce the decision instead of copying an unexplained number.
