---
routeSlug: "vasp-electronic-convergence-magnetic-systems"
title: "VASP Electronic Steps Oscillating? Fix Charge Sloshing and Magnetic Initialization"
description: "Troubleshoot VASP electronic minimization, charge sloshing, magnetic moments, smearing, and spin-polarized DFT restarts systematically."
category: computational
categoryLabel: "Computational materials science"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 9
status: published
readingTime: "9 min"
summary: "Separate numerical charge sloshing from an incorrect magnetic model, then tune VASP mixing and initialization without hiding a change in the physical state."
tags:
  - "VASP electronic convergence"
  - "VASP charge sloshing"
  - "VASP MAGMOM ISPIN"
  - "VASP magnetic calculation not converging"
keywords:
  - "VASP electronic convergence"
  - "VASP charge sloshing"
  - "VASP MAGMOM ISPIN"
  - "VASP magnetic calculation not converging"
sources:
  - label: "VASP Wiki — Troubleshooting electronic convergence"
    url: "https://vasp.at/wiki/Troubleshooting_electronic_convergence"
  - label: "VASP Wiki — Density mixing"
    url: "https://vasp.at/wiki/Density_mixing"
  - label: "VASP Wiki — ISPIN"
    url: "https://vasp.at/wiki/ISPIN"
related:
  - "orca-scf-convergence-open-shell"
  - "cp2k-solid-liquid-interface-convergence"
  - "computational-methods-reproducibility-checklist"
faqs:
  - question: "Should I always lower AMIX and BMIX when VASP oscillates?"
    answer: "No. First check geometry, occupations, band count, and the physical state. VASP recommends changing mixing parameters only after simpler diagnostics; adjust one parameter at a time."
  - question: "Does ISPIN=2 automatically create the correct antiferromagnetic state?"
    answer: "No. MAGMOM provides the initial local moments. The initial signs and atom mapping must encode the magnetic ordering you intend to test."
---

<a id="classify"></a>
## 1. Determine whether the problem is numerical or physical

Oscillating total energies and a charge density that alternates between iterations often indicate charge sloshing, but the same symptom can be triggered by an unsuitable geometry, too few bands, inappropriate occupations, or a magnetic state that is not being initialized as intended. Inspect the first several electronic steps, the number of occupied and empty bands, the smearing scheme, and the magnetic moments rather than treating every oscillation as a mixer problem.

Start from a minimal INCAR that reflects the physical model, then add optional tags gradually. Before tuning the mixer, verify POTCAR order, atom counts, KPOINTS, ENCUT, cell dimensions, atomic overlaps, and whether the system is metallic or insulating. VASP's troubleshooting guidance recommends simplifying the calculation and checking occupations before changing density-mixing parameters.

<a id="magnetic-model"></a>
## 2. Define the magnetic model explicitly

For a collinear spin-polarized calculation, ISPIN=2 enables separate spin channels, while MAGMOM supplies initial local moments. The signs and magnitudes of the initial moments should represent the magnetic ordering being tested. For antiferromagnets, assigning the same positive moment to every magnetic site can bias the calculation toward the wrong basin; use the intended sublattice pattern and preserve the atom-to-site mapping.

A non-spin-polarized calculation can sometimes provide a useful starting charge density for a later magnetic run, but it does not prove that the final magnetic state is correct. Compare candidate ferromagnetic, antiferromagnetic, ferrimagnetic, and nonmagnetic initializations when chemically appropriate. For noncollinear magnetism, follow the dedicated noncollinear tags rather than assuming ISPIN=2 controls the calculation.

- Use ISPIN=2 and an explicit MAGMOM pattern for collinear magnetic systems.
- Keep atom ordering and magnetic sublattice assignments synchronized with the structure.
- Check whether the intended state is collinear or noncollinear before choosing spin tags.
- Compare converged moments and energies across plausible magnetic initializations.

<a id="mixing"></a>
## 3. Tune density mixing only after the input model is checked

VASP uses density mixing with preconditioning to update the input charge density. Its documentation recommends checking the structure and warnings first, allowing more electronic steps when appropriate, and adjusting mixer parameters only if simpler remedies fail. In particular, changing BMIX can be preferable to immediately changing several AMIX and magnetic-mixing parameters at once.

For magnetic systems, both charge density and spin-magnetization density must converge. If you adjust AMIX_MAG or BMIX_MAG, record the original values and change them in a controlled test. Do not assume a single set of mixing constants works for metals, oxides, large supercells, and surfaces. If the calculation remains unstable, compare a different electronic minimization algorithm and inspect whether the band count is sufficient.

```
# Illustrative magnetic initialization
ISPIN  = 2
MAGMOM = 4*5.0 4*-5.0
# Tune only after checking the model and baseline output

```

> The MAGMOM pattern above is only a syntax illustration. The moment count, signs, and magnitudes must match the atom order and the magnetic hypothesis.

<a id="restart"></a>
## 4. Make restarts and DFT+U settings reproducible

When restarting from CHGCAR or WAVECAR, confirm that the structure, atom order, k-point mesh, spin treatment, and relevant functional settings match the calculation that produced those files. A restart from an incompatible charge density can make convergence worse or silently bias the result. For DFT+U and systems with d or f states, check the documented LMAXMIX requirements for the intended restart and projection scheme.

Do not use a successful restart as a substitute for testing the target property. Re-check site-resolved moments, occupation matrices where relevant, total energy, forces, and the sensitivity to the initialization. If a magnetic solution changes when the initial moments are varied, document the competing solutions.

<a id="workflow"></a>
## 5. A repeatable convergence workflow

First validate structure and POTCAR/KPOINTS consistency. Second establish a nonmagnetic or simple spin-polarized baseline only when that baseline is physically useful. Third initialize the intended magnetic ordering. Fourth change one mixing or minimization parameter at a time. Finally repeat the final energy and property comparison with production cutoffs, k-points, smearing, and convergence tolerances.

Archive INCAR, POSCAR, POTCAR identifiers, KPOINTS, OUTCAR, OSZICAR, CHGCAR/WAVECAR provenance, VASP version, and the final site-resolved magnetic moments. A reproducible calculation needs both the numerical settings and the physical magnetic hypothesis.
