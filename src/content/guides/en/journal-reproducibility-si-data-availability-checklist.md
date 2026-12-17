---
routeSlug: "journal-reproducibility-si-data-availability-checklist"
title: "Journal SI Reproducibility: Data and Input Archive Checklist"
description: "Audit mixed computational and experimental SI, archive input and output provenance, and write a precise data-availability statement before journal submission."
category: "manuscript"
lang: "en"
publishedAt: "2026-12-18"
updatedAt: "2026-12-18"
status: "published"
readingTime: "10 min read"
tags:
  - "Supporting Information"
  - "data availability"
  - "reproducibility"
  - "research archive"
keywords:
  - "journal SI reproducibility checklist"
  - "DFT input files Supporting Information"
  - "data availability statement experimental computational"
  - "archive simulation input output files"
  - "mixed computational experimental paper SI"
sources:
  - label: "Nature Portfolio — Reporting Standards and Data, Materials, Code and Protocol Availability"
    url: "https://www.nature.com/nature-portfolio/editorial-policies/reporting-standards"
  - label: "Nature — Supplementary Information Guidelines"
    url: "https://www.nature.com/nature/for-authors/supp-info"
  - label: "ACS Author Guidelines — Supporting Information and Research Data Policy"
    url: "https://researcher-resources.acs.org/publish/author_guidelines?coden=aastgj"
related:
  - "cover-letter-highlights-editor-desk-rejection-prevention"
  - "computational-methods-reproducibility-checklist"
  - "reviewer-comment-mechanism-needs-dft-validation"
faqs:
  - question: "Should every raw dataset be placed directly inside the SI PDF?"
    answer: "No. Journals often distinguish concise SI from large or structured datasets better suited to a trusted repository. Link the minimum data needed to interpret and verify the claims, and follow the target journal's file and repository rules."
  - question: "Is an input file alone sufficient to reproduce a DFT result?"
    answer: "Usually not. Readers may also need the structure, software and version, pseudopotential or basis identifiers, numerical settings, convergence output, restart information, and analysis steps that produced the reported quantity."
  - question: "What should I write when some data cannot be made public?"
    answer: "State exactly which materials are restricted, why access is restricted, who controls access, and the procedure or conditions for a legitimate request. Do not claim unrestricted availability when permissions or agreements prevent it."
---

## Treat SI as part of the evidence chain, not an appendix dump

Supporting Information should make the paper's claims easier to inspect and reproduce. It is not simply a place to move every plot, raw output, and table that does not fit in the main text. For a mixed computational and experimental paper, the SI package should connect each conclusion to source data, model inputs, processing steps, and validation records.

Start with a claim-to-artifact inventory. For every main-text figure or table, identify the underlying experimental measurement, computational structure or input, processed data file, analysis script, and SI location. If an item cannot be traced, create the missing record or narrow the claim before submission.

## 1. Separate SI files from repository-scale datasets

Use SI for material that should be read alongside the article: expanded methods, additional plots, fit details, tables, validation comparisons, and concise notes. Large trajectories, microscopy stacks, raw instrument exports, extensive structure collections, and machine-readable arrays are often better placed in a recognised data repository, with a persistent identifier linked from the manuscript.

Follow the target journal's current instructions for accepted file types, file size, numbering, and file descriptions. Nature, for example, asks authors to provide an SI guide that names and briefly describes each file; ACS guidance similarly expects a meaningful description of actual SI contents rather than a vague list of figure numbers. These rules are journal-specific, so do not reuse another publisher's limits as universal requirements.

## 2. Make the computational archive executable and traceable

For each calculation family, include a manifest with software name, version, build or relevant modules, and execution environment; the structure or configuration, including charge, spin, cell, boundary conditions, and constraints; and method settings such as functional, basis or plane-wave cutoff, pseudopotential or PAW identifiers, dispersion, U/J, k-points, smearing, and convergence thresholds.

Also retain input files, essential output logs, convergence evidence, restart files needed to understand the workflow, and scripts that transform raw outputs into reported energies, spectra, plots, or tables. Do not publish restricted pseudopotential files or proprietary inputs without permission. Instead, identify the exact potential label, release, and acquisition source where redistribution is not allowed.

A filename such as final.inp is not sufficient provenance. Use stable descriptive names and provide a README that explains which file generated each result. For stochastic or trajectory-based work, record meaningful random seeds, initial configurations, thermostat and barostat, timestep, ensemble, sampling interval, and post-processing filters. For machine-learning models, include checkpoint identifiers, data split definitions, model version, and inference commands.

## 3. Preserve experimental raw data and acquisition context

For each experimental dataset, retain the original instrument export and a processed derivative. Record sample identifiers that are safe to disclose, instrument model and configuration, calibration, acquisition settings, units, replicate count, background or baseline treatment, exclusions, and uncertainty calculation. Do not replace raw data with only a plotted image.

For spectra or diffraction data, preserve the measured signal and processing parameters used for baseline subtraction, smoothing, peak fitting, integration, or phase assignment. For microscopy, link representative images to acquisition metadata and sampling strategy. For electrochemical or kinetic data, preserve measurement sequence, normalization basis, control experiments, and replicate-level values needed to reconstruct the reported trend.

If data contain personal, commercial, export-controlled, or third-party restricted information, separate public and controlled-access components. Redact only what is necessary and explain the restriction; do not silently omit a dataset that materially supports the conclusion.

## 4. Make file naming and SI numbering unambiguous

Use stable filenames such as SI_Methods_DFT.pdf, Table_S1_InputParameters.xlsx, Data_S2_RawSpectra.csv, or Code_S1_Postprocessing.zip. Avoid names such as new_final_v7_revised2. Number SI figures and tables in their own sequence, and make every reference in the main text match the uploaded filename and internal label.

Write a short description for each file that states what it contains and the format. If the publisher asks for an SI guide or cover sheet, include the required summary and file titles in the specified editable format. Ensure videos and other media have legends and are referenced in the paper as instructed.

## 5. Write a data-availability statement that matches the archive

The statement should say where the minimum dataset needed to interpret, verify, and extend the findings can be accessed. Give the repository name, DOI or accession, version, and relevant file group. If data are within the SI, say so precisely. If third-party or controlled-access data are involved, identify the restriction and explain the access route.

Avoid vague wording such as “available upon reasonable request” when a public repository is available or the journal requires a more concrete statement. Conversely, do not promise public release before checking permissions, licences, funder terms, institutional rules, and third-party agreements. Provide reviewers with supporting data when required, using the correct review-only channel.

## 6. Run a clean-room reproducibility check

Copy the archive to a clean directory or separate machine and follow the README without relying on undocumented files from the original workstation. Confirm that required inputs exist, paths are relative or explained, analysis commands are stated, software versions are identifiable, and key output values can be regenerated within the stated numerical tolerance.

Check that checksums or versioned release identifiers match uploaded files. Open every SI file after export, inspect equations and images, verify spreadsheets contain values and formulas as intended, and ensure compressed archives are not corrupted. A file that exists but cannot be opened is not a usable supporting artifact.

## 7. Final mixed-paper SI audit

| Evidence stream | Minimum checks before submission |
|---|---|
| DFT and simulation | Inputs, structures, method versions, convergence records, outputs, analysis scripts |
| Experiment | Original data, acquisition conditions, calibration, processing, replicates, uncertainty |
| Figures and tables | Source data, generation scripts, labels, units, captions, numbering |
| Shared datasets | Repository, DOI or accession, version, licence, access restrictions |
| Submission package | SI guide, file descriptions, accepted formats, size, manuscript cross-references |

The final standard is simple: another researcher should identify what produced each important claim, obtain shareable files, understand any restrictions, and reconstruct the analysis without guessing which “final” file was used.
