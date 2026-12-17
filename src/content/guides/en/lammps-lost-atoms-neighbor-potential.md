---
routeSlug: "lammps-lost-atoms-neighbor-potential"
title: "LAMMPS Lost Atoms: Diagnose Timestep, Neighbor Lists, and Potential Errors"
description: "Fix LAMMPS lost atoms by tracing unstable motion, overlaps, timestep size, neighbor rebuilding, force-field units, and communication cutoffs."
category: computational
categoryLabel: "Molecular dynamics"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 8
status: published
readingTime: "8 min"
summary: "A root-cause workflow for LAMMPS Lost atoms errors that separates physical ejection from numerical instability and force-field or communication mistakes."
tags:
  - "LAMMPS Lost atoms"
  - "LAMMPS lost atoms timestep"
  - "LAMMPS neighbor list lost atoms"
  - "LAMMPS potential units error"
keywords:
  - "LAMMPS Lost atoms"
  - "LAMMPS lost atoms timestep"
  - "LAMMPS neighbor list lost atoms"
  - "LAMMPS potential units error"
sources:
  - label: "LAMMPS documentation — Errors and warnings"
    url: "https://docs.lammps.org/Errors_details.html"
  - label: "LAMMPS documentation — Neighbor lists"
    url: "https://docs.lammps.org/Developer_par_neigh.html"
  - label: "LAMMPS documentation — Pair styles and cutoffs"
    url: "https://docs.lammps.org/pair_style.html"
related:
  - "mace-finetuning-data-sampling"
  - "cp2k-solid-liquid-interface-convergence"
  - "computational-methods-reproducibility-checklist"
faqs:
  - question: "Can I solve unexpected Lost atoms by using thermo_modify lost ignore?"
    answer: "Usually not. Use it only when atoms are intentionally leaving the system and that behaviour is part of the model. It is not a numerical-stability fix."
  - question: "Should I increase the communication cutoff whenever atoms are lost?"
    answer: "Only when the evidence points to a ghost-atom communication range problem, such as a valid bonded interaction extending beyond the default range. It will not repair explosive dynamics."
---

<a id="what-it-means"></a>
## 1. What a Lost atoms error actually tells you

LAMMPS checks atom ownership during a run. A Lost atoms error means that the global atom count no longer matches the atoms owned by the MPI ranks at the check point. It is a symptom, not a diagnosis. In a closed periodic system, unexpected lost atoms usually indicate that atoms moved or were communicated in a way the simulation setup did not safely handle.

Do not immediately add thermo_modify lost ignore. The LAMMPS documentation reserves warning or ignore behaviour for cases where atoms are intentionally removed, such as evaporation or sputtering. Suppressing an unexpected loss can turn a visible failure into silently corrupted trajectories.

<a id="unstable-dynamics"></a>
## 2. Check overlaps, forces, timestep, and box motion first

Inspect the last valid trajectory frame and the first failing step. Look for severe overlaps, very short contacts, explosive forces, NaN or Inf values, unusually large velocities, and rapid box deformation. A badly packed initial structure can generate extreme accelerations before the thermostat has any chance to equilibrate the system.

Minimize or gently relax the structure before production dynamics. Reduce the timestep for the unstable startup period and verify that the chosen value is compatible with the fastest vibrations in the model. LAMMPS documents temporary stabilisation options such as fix nve/limit and fix dt/reset for limiting or adapting displacement; they should be used as controlled startup tools, not as substitutes for a sound force field.

- Check minimum interatomic distances and periodic-image overlaps.
- Inspect maximum force, maximum velocity, temperature, and pressure near the failure.
- Test a conservative timestep and a short minimization before production MD.
- Check whether shrink-wrap boundaries cause a rapid box collapse.

<a id="neighbor-communication"></a>
## 3. Separate neighbor-list problems from communication-cutoff problems

The neighbor-list cutoff is the force cutoff plus the skin distance. If atoms move too far before the list is rebuilt, interactions can be missed. Temporarily use conservative rebuild settings and inspect neighbor-list statistics; only relax them after the system behaves stably. Increasing the skin or rebuilding every step can be a diagnostic, but it should not hide a force explosion.

Bonded interactions introduce a different issue: a bonded partner may move beyond the ghost-atom communication range. LAMMPS allows the communication cutoff to be adjusted with comm_modify cutoff, but a larger cutoff costs memory and communication. If bonded atoms are separating because the dynamics are unstable, a larger communication distance only delays the error.

<a id="potential-units"></a>
## 4. Validate the force field, pair coefficients, and units

A wrong pair_style, pair_coeff mapping, atom-type order, potential file, or units setting can produce forces that are numerically finite but physically absurd. Check the potential's intended units, element ordering, cutoff, and supported atom types. Some LAMMPS potential files include a UNITS metadata tag; externally obtained files may not, so the input will not necessarily catch a mismatch.

Verify that every required interaction is defined and that no type has been mapped to the wrong element. For hybrid potentials, check that pair_coeff commands cover the intended type pairs and that any long-range electrostatics settings are consistent with the chosen pair style.

<a id="reproduction"></a>
## 5. Make the failure reproducible before scaling back up

Re-run a short single-rank or small-rank case with frequent thermo output and a dump interval close to the failure. Reproduce the same initial coordinates, velocities, seed, potential files, and timestep. If the failure disappears only when MPI decomposition changes, investigate processor subdomain size, communication range, neighbor rebuild timing, and extreme per-atom motion.

Once the root cause is corrected, repeat the simulation with the intended MPI layout and production settings. Record the LAMMPS version, accelerator package, units, potential provenance, timestep, neighbor and communication settings, thermostat/barostat, random seeds, and restart provenance. A simulation that runs without an error is not validated until energy, temperature, structure, and conservation behaviour are sensible.
