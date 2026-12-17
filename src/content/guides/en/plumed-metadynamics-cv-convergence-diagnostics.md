---
routeSlug: "plumed-metadynamics-cv-convergence-diagnostics"
title: "PLUMED Metadynamics: CV Selection, Hill Height, and Convergence"
description: "Choose meaningful PLUMED collective variables, calibrate Gaussian hills, and diagnose free-energy convergence with independent block and replica checks."
category: "computational"
lang: "en"
publishedAt: "2026-12-18"
updatedAt: "2026-12-18"
status: "published"
readingTime: "10 min read"
tags:
  - "PLUMED"
  - "metadynamics"
  - "collective variables"
  - "free energy"
keywords:
  - "PLUMED metadynamics CV selection"
  - "PLUMED METAD hill height SIGMA PACE"
  - "PLUMED free energy convergence test"
  - "PLUMED HILLS block analysis"
  - "well-tempered metadynamics diagnostics"
sources:
  - label: "PLUMED 2.10 Manual — METAD"
    url: "https://www.plumed.org/doc-v2.10/user-doc/html/_m_e_t_a_d.html"
  - label: "PLUMED 2.10 Manual — COORDINATION"
    url: "https://www.plumed.org/doc-v2.10/user-doc/html/_c_o_o_r_d_i_n_a_t_i_o_n.html"
  - label: "PLUMED Tutorial — Metadynamics, Free-Energy Error and Convergence"
    url: "https://www.plumed.org/doc-v2.9/user-doc/html/advanced-methods.html"
related:
  - "cp2k-aimd-energy-drift-thermostat-troubleshooting"
  - "computational-methods-reproducibility-checklist"
  - "lammps-lost-atoms-neighbor-potential"
faqs:
  - question: "Should I add more collective variables whenever a free-energy surface looks noisy?"
    answer: "Not automatically. First test whether the existing variables distinguish relevant metastable states and whether an omitted slow coordinate causes hysteresis or inconsistent transitions."
  - question: "Is a smaller Gaussian hill height always safer?"
    answer: "A smaller height can reduce aggressive biasing but may slow exploration and does not correct a poor CV or unsuitable deposition stride. Select it with temperature, CV fluctuations, SIGMA, PACE, and the bias protocol."
  - question: "Does a stable-looking HILLS-derived free-energy surface prove convergence?"
    answer: "No. Compare independent time blocks or replicas, state populations, transition recurrence, reweighted observables, and uncertainty. A visually smooth surface can still reflect incomplete sampling."
---

## Diagnose the sampling design before tuning METAD parameters

Metadynamics accelerates exploration by depositing history-dependent Gaussian bias along selected collective variables (CVs). It can only efficiently resolve slow processes represented by those variables. A poorly chosen CV can produce a smooth-looking surface while an important orthogonal coordinate remains trapped. Convergence is a property of the sampled physical process and analysis, not a single PLUMED output file.

Begin by writing down the states, transitions, and observables the simulation should distinguish. For each candidate CV, state what physical motion it measures, its units and periodicity, and why it should separate the metastable basins. Check that it is not merely correlated with a convenient visual descriptor while missing the actual slow rearrangement.

## 1. Choose CVs that resolve the mechanism

A useful CV distinguishes states relevant to the scientific question and varies smoothly along transitions. For bond formation or coordination changes, a continuous coordination number or smooth contact function is often more robust than a hard distance cutoff. For conformational changes, torsions, path variables, or carefully aligned RMSD descriptors may be useful. For solvent-mediated processes, a single solute distance may not capture slow solvent reorganisation.

Use structural inspection and short unbiased trajectories to identify candidate slow coordinates. Plot CVs against independent observables such as coordination, hydrogen bonding, solvent occupancy, local structure, or reaction progress. Look for distinct states that share the same CV value. If two physically different basins project onto the same point, the CV set is incomplete.

Do not add every available descriptor. High-dimensional biasing can make the free-energy estimate harder to converge and the interpretation less transparent. Add a variable when it resolves a demonstrated hidden process, not because it is easy to calculate. Compare alternative CV sets in controlled pilot simulations when the correct choice is uncertain.

## 2. Set SIGMA from fluctuations, not from a default template

In METAD, SIGMA defines the width of the deposited Gaussian along each CV. It should reflect natural fluctuations and the resolution needed to distinguish neighbouring basins. A width that is too narrow can create a corrugated bias and require many hills; a width that is too broad can smear distinct states and blur barriers.

Estimate local fluctuation scales from equilibrated unbiased data or a short restrained pilot run. Inspect distributions within each metastable basin, not only the global range. For periodic variables, respect periodic boundaries and avoid treating an angular coordinate as an ordinary unbounded scalar. For contact or coordination variables, use physically motivated switching functions and units consistent with the MD engine.

## 3. Choose HEIGHT, PACE, and tempering together

HEIGHT sets the nominal Gaussian height and PACE the deposition interval. Select them with the MD timestep, temperature, CV diffusion rate, SIGMA, and use of well-tempered metadynamics in mind. Depositing hills too frequently relative to decorrelation can drive the system with a bias that responds faster than the coordinate can relax. Excessively high hills can push the system through barriers unrealistically or create poor overlap for reweighting.

For well-tempered metadynamics, BIASFACTOR and TEMP determine how the bias is tempered. Do not copy one hill height or bias factor from another molecule or phase. Use a pilot run to inspect CV increments between depositions, bias growth, transition frequency, and trajectory stability. Document the rationale for final settings.

## 4. Monitor COLVAR and HILLS as a coupled record

COLVAR shows the time evolution of selected CVs and bias-related quantities; HILLS records deposited Gaussians and is used for restarts and free-energy reconstruction. Monitor whether relevant basins are visited, whether transitions recur in both directions, and whether the trajectory continues to discover new regions. A growing HILLS file alone is not evidence of useful exploration.

Inspect the bias as a function of time and compare reconstructed free-energy surfaces from successive windows. Ensure restart files and walker identifiers are consistent. For multiple-walker calculations, verify that each walker reads and writes the intended shared hill files and that outputs do not mix different parameterisations.

## 5. Test convergence with blocks, replicas, and observables

Do not declare convergence from a single smooth contour plot. Reconstruct the free-energy surface from independent trajectory blocks, using consistent grids and analysis parameters. Compare basin free-energy differences, barrier locations, and uncertainties. A stable estimate should persist across later blocks within expected statistical error, not just between adjacent frames.

Use block analysis to estimate uncertainty, and compare independent replicas or initial configurations when the process is heterogeneous. Check transition recurrence, state populations, autocorrelation, and reweighted observables that were not directly biased. If a hidden variable shows hysteresis or a replica remains trapped in a different basin, increase sampling or revisit CV design.

For well-tempered metadynamics, use the reconstruction and reweighting procedure documented for the selected PLUMED version. sum_hills can reconstruct free energy from HILLS, but the result remains an estimator whose reliability depends on sampling. Keep the analysis command, version, grid, time range, and correction options with the result.

## 6. Report a reproducible sampling protocol

A minimal input outline should define physically motivated CVs before the METAD action and specify ARG, SIGMA, HEIGHT, PACE, temperature, and tempering settings. Treat example values as placeholders: replace variable labels, units, widths, height, stride, temperature, and bias factor with values justified by pilot data.

Report CV definitions and rationale, units, SIGMA, HEIGHT, PACE, BIASFACTOR, temperature, timestep, total sampling, restart handling, and convergence tests. Archive PLUMED and engine inputs, COLVAR, HILLS, restart data, analysis commands, and reconstructed surfaces. A transparent uncertainty statement is more valuable than claiming convergence from a visually attractive plot.
