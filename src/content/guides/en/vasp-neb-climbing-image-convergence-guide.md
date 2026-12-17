---
routeSlug: "vasp-neb-climbing-image-convergence-guide"
title: "VASP VTST CI-NEB Convergence: Images, Springs, and Climbing Image"
description: "Troubleshoot VASP VTST CI-NEB failures by checking endpoints, atom mapping, image spacing, spring forces, optimizer settings, and build compatibility."
category: "computational"
lang: "en"
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
status: "published"
readingTime: "10 min read"
tags:
  - "VASP"
  - "VTST"
  - "CI-NEB"
  - "transition state"
keywords:
  - "VASP CI-NEB not converging"
  - "VTST LCLIMB VASP"
  - "VASP NEB SPRING image spacing"
  - "VASP climbing image optimization"
sources:
  - label: "VASP Wiki — Nudged Elastic Bands"
    url: "https://www.vasp.at/wiki/index.php/nudged_elastic_bands"
  - label: "VASP Wiki — SPRING"
    url: "https://vasp.at/wiki/index.php/SPRING"
  - label: "Henkelman Group — VTST Nudged Elastic Band"
    url: "https://henkelmangroup.github.io/vtsttools/neb"
related:
  - "vasp-dft-plus-u-hubbard-parameter-selection"
  - "vasp-electronic-convergence-magnetic-systems"
  - "orca-neb-ts-imaginary-frequency-troubleshooting"
faqs:
  - question: "Does stock VASP always support the VTST LCLIMB tag?"
    answer: "No. VASP documents a built-in NEB workflow, while LCLIMB belongs to the VTST implementation. Confirm that the executable contains the required VTST patches before using CI-NEB tags."
  - question: "Should I increase the number of images when NEB does not converge?"
    answer: "Not automatically. First inspect endpoint quality, atom mapping, interpolation, image crowding, and optimizer behaviour. Add images only when path curvature or spatial resolution requires them."
  - question: "Is a converged climbing image sufficient to claim a transition state?"
    answer: "No. Verify saddle-point character and the unstable mode, then use a suitable path or frequency analysis to establish that the structure connects the intended states."
---

## Confirm which NEB implementation your executable contains

A VASP NEB failure can look like a climbing-image problem but originate earlier in the path. Separate endpoint validity, interpolation and atom mapping, elastic-band optimisation, and climbing-image saddle refinement.

Compatibility comes first. The VASP Wiki describes its built-in elastic-band/NEB workflow using IMAGES and SPRING. VTST documentation separately exposes the climbing-image option LCLIMB. Do not assume a stock VASP executable accepts VTST-specific tags: confirm the build and patch set on the production node and record the executable and VTST provenance.

## 1. Validate endpoints and atom mapping

Optimise initial and final structures with the same functional, PAW datasets, cutoff, k-point density, smearing, spin treatment, and constraints. Confirm that endpoints are meaningful local minima with the same atom count, species order, cell, and physically consistent atom correspondence.

A Cartesian interpolation can look smooth yet be chemically wrong if atoms are permuted or a diffusing atom follows an unintended periodic image. Inspect each reactive atom and minimum interatomic distances along the path. For periodic systems, unwrap coordinates and choose the intended migration direction before generating images.

## 2. Treat image count and spacing as a resolution problem

Image count is not a knob to increase without diagnosis. Too few images may miss path curvature or a local rearrangement; too many poorly initialised images can be redundant and slow. Start with a modest number and increase resolution after an initial path converges when appropriate.

Inspect maximum displacement between adjacent images and the distribution of local structural changes. If images cluster in one region while a bond rearrangement occurs in one interval, improve interpolation or redistribute images. For diffusion, check that the migrating atom passes through the intended bottleneck rather than an unrealistic geometry.

## 3. Tune springs and the optimiser conservatively

In VASP NEB, negative SPRING activates nudging and the default is commonly a reasonable starting point. Excessively large spring constants can hinder convergence. A zero or positive setting changes projection and spacing behaviour; do not change sign or magnitude without understanding the selected algorithm.

The optimiser must handle the nonlinear band constraint. VASP documents that conjugate-gradient optimisation can struggle in some cases and describes alternatives such as RMM-DIIS or quick-min for pre-converging images. Stabilise initialisation and optimiser before climbing-image refinement. Electronic force noise should be smaller than the band force criterion.

## 4. Use climbing-image refinement only with a compatible VTST build

Climbing image removes the spring force on the highest-energy image and reverses the force component along the path tangent so that the image approaches a saddle point. It is not a substitute for a sensible minimum-energy path. A distorted path can place the highest-energy image poorly and cause oscillation or convergence to an unintended saddle.

For a VTST-patched executable, this is an illustrative INCAR fragment. Check it against the VTST release and optimiser in the compiled binary.

~~~text
IMAGES = 5
ICHAIN = 0
LCLIMB = .TRUE.
SPRING = -5
IOPT = 3
EDIFFG = -0.03
NSW = 500
ISIF = 2
~~~

Use consistent settings for all images unless the implementation explicitly documents otherwise. Do not copy LCLIMB into a stock VASP build without the VTST option. Start from a converged or nearly converged ordinary NEB path, then enable climbing-image refinement and monitor the highest-energy image and maximum force.

## 5. Match symptoms to corrective tests

| Symptom | Likely cause | Test before changing the model |
|---|---|---|
| Images bunch near an endpoint | Poor interpolation or uneven curvature | Visualise all images; regenerate or redistribute |
| Highest-energy image jumps indices | Path noise, poor spacing, unresolved branches | Stabilise ordinary NEB and inspect image energies |
| Large spring forces persist | Excessive spring constant or poor path | Return to a moderate value; improve interpolation |
| Optimiser oscillates | Nonlinear constraint or aggressive step | Test a supported optimiser or pre-converge |
| CI image reaches wrong geometry | Endpoints or atom mapping define another path | Recheck chemistry, atom identity, periodic images |
| VASP reports unknown tag | VTST patch absent or wrong executable loaded | Verify build provenance and input tags |

Change one factor at a time: interpolation, image count, spring constant, optimiser, or climbing stage.

## 6. Verify saddle character and connectivity

A smooth energy profile does not prove that the intended transition state was found. Re-optimise the candidate saddle with a suitable method and inspect the mode or curvature along the reaction coordinate. Where vibrational analysis is feasible, verify the expected unstable mode and inspect its displacement. For molecular endpoints, a two-sided IRC or equivalent downhill path can establish connectivity. For periodic solids, use a suitable periodic pathway and local-mode validation rather than applying molecular IRC uncritically.

Report barriers against a consistent reference and state the image convergence criterion, maximum force, VTST version, optimiser, image count, spring value, and validation procedure.

## 7. Keep a complete path record

Archive endpoint and image POSCAR files, parent INCAR, KPOINTS and POTCAR labels, VASP executable/build information, VTST patch version, OUTCAR and OSZICAR for each image, and interpolation and analysis scripts. Retain failed runs as well as the selected path. If the result is sensitive to interpolation or image density, report that sensitivity rather than presenting one profile as unique.
