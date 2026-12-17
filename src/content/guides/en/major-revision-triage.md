---
routeSlug: "major-revision-triage"
title: "Major Revision Triage: Prioritize New Calculations, Experiments, and Manuscript Changes"
description: "Turn a major-revision deadline into a ranked work plan: identify claim-critical requests, choose discriminating evidence, and avoid low-value scope expansion."
category: manuscript
categoryLabel: "Peer review and manuscripts"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 8
status: published
readingTime: "8 min"
summary: "A practical triage matrix for deciding which reviewer comments require new experiments, calculations, re-analysis, clarification, or a narrower claim."
tags:
  - "major revision strategy"
  - "major revision experiment planning"
  - "reviewer comments prioritization"
  - "journal revision deadline plan"
keywords:
  - "major revision strategy"
  - "major revision experiment planning"
  - "reviewer comments prioritization"
  - "journal revision deadline plan"
sources:
  - label: "Nature Computational Science — How to respond to reviewers"
    url: "https://www.nature.com/articles/s43588-025-00931-5"
related:
  - "point-by-point-rebuttal-evidence-chain"
  - "reviewer-mechanistic-calculations-minimal-dft"
  - "scientific-manuscript-llm-language-editing"
faqs:
  - question: "Should I accept every request for an additional experiment?"
    answer: "No. First assess whether it tests a claim-critical uncertainty and whether it can distinguish competing explanations. Explain scientifically why a request is not appropriate when you decline it."
  - question: "When should I start writing the rebuttal?"
    answer: "From the beginning. Maintain a decision and evidence log as each task is completed, then assemble the final point-by-point document after the manuscript is stable."
---

<a id="inventory"></a>
## 1. Convert the decision letter into a complete task inventory

Read the editor decision and all reviewer reports together, then split compound comments into atomic requests. Each request should describe the concern, the claim it affects, the evidence currently available, and the expected revision. Do not start experiments after reading only the first reviewer; later comments may change the scope or reveal a shared underlying issue.

Mark dependencies. A new calculation may require a revised structural model; a new control experiment may require sample preparation; a figure correction may depend on reprocessing the raw data. Record the responsible person, expected artifact, and the earliest date on which the task can be reviewed.

<a id="rank"></a>
## 2. Rank requests by claim risk and information value

Prioritize requests that could invalidate the central result, reveal an uncontrolled variable, or undermine reproducibility. Then consider whether the proposed action can distinguish between competing explanations. A high-cost experiment with little discriminating power may be less useful than a targeted calculation or a careful re-analysis.

Use four practical classes: essential evidence, important clarification, presentation correction, and optional scope expansion. The first class protects the core claim; the second removes ambiguity; the third improves readability; the last should be accepted only when it materially strengthens the paper and fits the available time.

- Claim-critical: a missing control, unsupported mechanism, or inconsistent key measurement.
- High-value: a comparison that rules out a credible alternative explanation.
- Clarification: a method, uncertainty, or limitation that was not stated clearly.
- Low-value expansion: additional work that does not change the conclusion or reviewer decision.

<a id="choose-action"></a>
## 3. Choose the least expensive action that still answers the question

Match the action to the reviewer concern. A missing calibration may need a control measurement; a disputed mechanism may need a targeted DFT comparison; an unclear trend may need uncertainty analysis; and a reproducibility concern may need the exact input files and settings. The smallest action is not the action with the fewest calculations—it is the action that resolves the uncertainty without changing the question.

If the requested work is infeasible within the revision period, assess whether a defensible limitation statement, alternative analysis, or narrower claim can address the concern. If the editor's decision makes the request essential, communicate the constraint early and ask for a realistic path rather than pretending the evidence exists.

<a id="schedule"></a>
## 4. Protect time for analysis, writing, and verification

Build a schedule that includes time for failed runs, data checks, figure exports, co-author review, and final consistency checks. Parallelize tasks only when their inputs are stable. Avoid leaving the rebuttal letter until the end: record the completed action and its evidence location as each task finishes.

Freeze the revised data and figure versions before generating page and line references. Re-run the manuscript's reference, figure, unit, and supplementary-information checks after the final round of edits. A technically correct new result can still be weakened by inconsistent captions or stale line numbers.

<a id="decision-log"></a>
## 5. Keep a decision log for every request

Record the chosen action, rationale, owner, status, artifact, manuscript location, and remaining limitation. For any request you decline, write down why it is outside the claim, not technically justified, or infeasible, and what alternative evidence is supplied. This decision log becomes the source of truth for the point-by-point response.

The purpose of triage is not to do the least work possible. It is to spend effort where it most improves the validity and clarity of the scientific claim, while keeping every response truthful and auditable.
