# Aequo Application Evidence Matrix

This is an internal content-control document for public application pages and future showcases. It distinguishes a professional domain Aequo can work in from a software product that is already packaged, integrated, and validated.

## Readiness vocabulary

- **Public asset:** a public repository or software package exists. This does not automatically mean it is an Agent plugin.
- **Preview workflow:** an identifiable workflow exists and can be inspected or trialled within its documented prerequisites.
- **In development:** architecture or parts of the implementation exist, but end-to-end readiness is not established.
- **Private development:** a private framework or project is being developed; it must not be presented as a public download or production-ready product.
- **Method capability:** the method belongs to Aequo's professional scope, but the website must not imply that a packaged automation product or public demo exists.
- **Prior project experience:** work has been carried out in a project context, but it is not automatically a public product or an approved case study.

## Current application map

| Application area | Current basis | Public presentation rule |
|---|---|---|
| Literature and research intelligence | Public chem-literature repository; preview workflow with paired corpus and per-paper preprocessing outputs | May be shown as a preview workflow. Show real, permission-cleared outputs and explain user-authorised publisher access. |
| Computational chemistry and simulation | Scientific methods and computational practice across quantum chemistry and atomistic workflows | Present as task-scoped professional method capability. Do not imply a general-purpose Agent plugin or automatic execution of every external engine. |
| Multiscale materials and engineering simulation | Method scope includes electronic/atomistic, mesoscopic/phase-field, continuum, CFD, and multiphysics modelling | Present individual methods accurately. Do not imply a universal, already coupled electron-to-macroscale platform. |
| Data-driven extraction and design | Feature_create architecture and output contract; implementation remains in development | Link to the development-stage asset. Do not claim complete, production-validated extraction or model pipeline. |
| Manuscripts, patents, and technical outputs | SMAF private development framework for author-controlled manuscript projects | Explain the workflow direction and private development status. Patent support must be described as assistance, not legal representation or guaranteed grant. |
| Industrial production intelligence | Owner-confirmed prior project experience applying machine learning to new production-line diagnosis, scheduling, and issue recommendations | May be described at a high level as prior project experience. Do not publish client identity, process data, performance figures, screenshots, or detailed operating logic without explicit clearance. |

## Existing product and project truth

1. **Chem-Literature:** the preprocessing endpoint produces the authoritative paired corpus CSV and per-paper preprocessing packages. It uses supported acquisition routes and user-authorised access; it does not bypass subscriptions. Deterministic preprocessing does not perform OCR.
2. **Feature_create:** consumes the pre-parsed output of Chem-Literature. It is not a PDF parser. Its architecture and output contract are defined, but end-to-end production readiness must not be claimed.
3. **chem-scitoolkit:** public MIT-licensed Python utilities. It is not a hosted compute service and does not replace CP2K, VASP, ORCA, LAMMPS, or other external engines.
4. **SMAF:** private development framework. It requires human scope and blueprint approval and is not a public autonomous manuscript product.

## Required evidence for a public showcase

Every case or demo should have a review record with:

1. Task and user context.
2. Real input and its permission status.
3. Agent role and the components actually used (knowledge, method, tools, workflow).
4. Actual output artifact.
5. Verification procedure and result.
6. Limitations, assumptions, uncertainty, and human approval points.
7. Readiness status and the exact software/project version.
8. Permission and redaction review.

Do not use fabricated customer stories, synthetic data represented as production data, invented performance numbers, unapproved screenshots, confidential process records, or private repository links. Synthetic data may be used only when clearly labelled as a demonstration fixture.

## Publication workflow

Before publishing a showcase, capture a real reproducible run or approved project artefact, remove identifying or confidential material, verify the output against its source, and record the applicable commit/version and limitations. The page should describe what the Agent actually did—not what a future system might do.
