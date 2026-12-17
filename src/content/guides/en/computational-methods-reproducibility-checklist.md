---
routeSlug: "computational-methods-reproducibility-checklist"
title: "Computational Methods Section Checklist: Make DFT, MD, and MLIP Work Reproducible"
description: "Report the software, model, numerical settings, data provenance, and validation needed to reproduce DFT, molecular-dynamics, and MLIP results."
category: manuscript
categoryLabel: "Scientific writing"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 10
status: published
readingTime: "10 min"
summary: "A field-by-field methods checklist for electronic-structure calculations, classical MD, and machine-learning interatomic potentials, with emphasis on reproducibility rather than software-name lists."
tags:
  - "DFT computational details manuscript"
  - "molecular dynamics methods section checklist"
  - "MLIP reproducibility paper"
  - "computational materials methods writing"
keywords:
  - "DFT computational details manuscript"
  - "molecular dynamics methods section checklist"
  - "MLIP reproducibility paper"
  - "computational materials methods writing"
sources:
  - label: "CP2K manual — SCF convergence and numerical settings"
    url: "https://manual.cp2k.org/cp2k-2026_2-branch/methods/dft/convergence.html"
  - label: "VASP Wiki — Electronic convergence troubleshooting"
    url: "https://vasp.at/wiki/Troubleshooting_electronic_convergence"
  - label: "MACE documentation — Fine-tuning"
    url: "https://mace-docs.readthedocs.io/en/latest/guide/finetuning.html"
related:
  - "mace-finetuning-data-sampling"
  - "600-dpi-multipanel-figure-checklist"
  - "reviewer-mechanistic-calculations-minimal-dft"
faqs:
  - question: "Is naming the software package and version enough?"
    answer: "No. Reproducibility also requires the physical model, numerical settings, data provenance, and a clear link between the computation and the reported property."
  - question: "Do I need to publish every raw file?"
    answer: "Follow the journal and data agreement. Share the inputs, outputs, scripts, and reference data that can legally be shared; describe restrictions transparently when they apply."
---

<a id="software-and-model"></a>
## 1. Identify the actual software and physical model

Name the code and version that produced the result, not only the method family. Distinguish the program used for structure generation, electronic-structure calculations, molecular dynamics, post-processing, and plotting. If a workflow calls more than one engine, state which output from each engine enters the reported result.

Describe the model sufficiently for another researcher to reconstruct it: composition, atom count, geometry source, boundary conditions, charge, spin, surface termination, solvent representation, constraints, and any applied field or external condition. A software name is not a model description.

<a id="dft"></a>
## 2. DFT and electronic-structure details

Report the exchange–correlation functional, dispersion correction, basis set or plane-wave cutoff, pseudopotential or PAW dataset, relativistic treatment, k-point mesh, smearing method, and electronic convergence thresholds. For molecular calculations, include charge, multiplicity, solvent model, integration grid, and any effective-core potential. For periodic calculations, state cell parameters, vacuum, slab thickness, and dipole or electrostatic corrections where used.

Explain geometry-optimization criteria and whether energies are single-point, relaxed, or corrected quantities. If comparing spin states or adsorption configurations, identify the reference states and ensure that the settings are consistent. If a method keyword is version-dependent, include the software version and avoid ambiguous shorthand.

<a id="md"></a>
## 3. Molecular-dynamics and force-field details

For classical MD, identify the force-field or potential name, parameter-file source and version, atom-type mapping, unit style, pair and bonded cutoffs, long-range electrostatics, boundary conditions, timestep, integrator, thermostat/barostat, ensemble, temperature or pressure targets, and random seeds. State minimization and equilibration procedures separately from the production trajectory.

Report how many atoms and how much simulation time were used, how often coordinates and thermodynamic quantities were saved, and which frames entered each analysis. For reactive or machine-learning potentials, describe the supported chemistry and the checks used to ensure that the simulated configurations remain within the model's valid domain.

<a id="mlip"></a>
## 4. Machine-learning interatomic-potential details

Identify the architecture and checkpoint, training code/version, reference method, dataset version, composition and configuration coverage, train/validation/test split, random seeds, loss terms and weights, optimiser, learning-rate schedule, batch size, epochs, and hardware where relevant. State whether the model was trained from scratch, fine-tuned, or adapted with replay or multiple heads.

Report energy, force, and stress validation metrics separately and describe how the test set differs from training data. Include subgroup errors, out-of-distribution tests, and physical stability checks where relevant. A low random-split RMSE does not establish transferability to a new composition, phase, surface, or defect.

<a id="data-and-artifacts"></a>
## 5. Link every result to traceable artifacts

Archive input files, output logs, structures, potential files or checkpoint identifiers, data manifests, analysis scripts, and plotting source. If data cannot be shared, state why and provide the maximum reproducibility information allowed by the data agreement. Do not publish institutional credentials, licensed files, private input decks, or confidential source records.

Use stable repository releases or DOI-backed records where possible. Keep a record of the exact commit or release, software build options, and environment. The methods section should allow a reader to identify which files and versions generated the published figure or table.
