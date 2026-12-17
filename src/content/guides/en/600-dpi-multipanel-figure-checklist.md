---
routeSlug: "600-dpi-multipanel-figure-checklist"
title: "600 DPI Multi-Panel Figures: A Journal-Ready Pre-Submission Checklist"
description: "Check multi-panel scientific figures at final publication size: pixel dimensions, line art, fonts, colour, vector export, and journal-specific resolution rules."
category: manuscript
categoryLabel: "Scientific figures"
lang: en
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 8
status: published
readingTime: "8 min"
summary: "A practical artwork audit that explains why 600 DPI is not universal and how to check the actual resolution and legibility at the intended column width."
tags:
  - "600 DPI scientific figures"
  - "multi panel figure preparation"
  - "journal figure resolution requirements"
  - "publication quality scientific figures"
keywords:
  - "600 DPI scientific figures"
  - "multi panel figure preparation"
  - "journal figure resolution requirements"
  - "publication quality scientific figures"
sources:
  - label: "ACS Author Guidelines — Preparing Graphics"
    url: "https://researcher-resources.acs.org/publish/author_guidelines"
  - label: "Nature — Initial submission figure guidance"
    url: "https://www.nature.com/nature/for-authors/initial-submission"
  - label: "Elsevier — Artwork types and requirements"
    url: "https://www.elsevier.com/about/policies-and-standards/author/artwork-and-media-instructions/artwork-types"
related:
  - "computational-methods-reproducibility-checklist"
  - "point-by-point-rebuttal-evidence-chain"
  - "major-revision-triage"
faqs:
  - question: "Is 600 DPI enough for every scientific figure?"
    answer: "No. Requirements vary by artwork type and journal. Some ACS guidance distinguishes 1200 dpi line art, 600 dpi grayscale, and 300 dpi colour artwork; check the target journal's current instructions."
  - question: "Does increasing DPI metadata improve a low-resolution image?"
    answer: "No. DPI metadata does not create pixels or recover detail. Calculate the pixel dimensions required at the final physical size and export from the best available source."
---

<a id="resolution"></a>
## 1. Do not treat 600 DPI as a universal journal rule

Figure requirements depend on the publisher, journal, artwork type, and final reproduction size. Some ACS author-guideline pages specify 1200 dpi for black-and-white line art, 600 dpi for grayscale, and 300 dpi for colour artwork. Nature's initial-submission guidance asks for RGB images at 300 dpi or higher, while final accepted-article instructions may add more specific requirements. Always check the instructions for the exact journal and article type.

DPI matters only together with physical size and pixel dimensions. A bitmap placed 6 inches wide at 600 dpi needs 3600 pixels across to retain that nominal resolution. Enlarging a small screenshot or upsampling an image does not restore lost detail. Inspect the exported file at the size at which it will appear in the journal.

<a id="choose-format"></a>
## 2. Choose vector or raster format according to the data

Use vector formats such as PDF or EPS for plots, diagrams, text, and line drawings when the journal accepts them. Vector output preserves scalable paths and text, but confirm that fonts are embedded and that transparency, clipping paths, and symbols render correctly. For microscopy, photographs, maps, and other continuous-tone images, use an accepted high-resolution raster format such as TIFF.

Do not convert a raster image into a vector wrapper and assume it has become vector artwork. Likewise, exporting a vector plot as a low-resolution PNG can blur axes and labels. Keep a native editable source and make the journal-specific export from that source.

<a id="multipanel"></a>
## 3. Audit panel alignment and typography at final size

Set the final one- or two-column width before arranging panels. Check that panel labels, axis titles, tick labels, legends, scale bars, and annotations remain readable after reduction. Keep font family, font size, line weights, marker sizes, and panel spacing consistent across the figure set. Avoid tiny lettering that looks acceptable only on a large monitor.

Use colour choices that remain distinguishable for readers with colour-vision deficiencies and in grayscale print. Do not rely on colour alone to distinguish data series; combine it with line styles, markers, or direct labels. Confirm that colour bars include units and that microscopy images retain scale bars and acquisition context.

<a id="scientific-integrity"></a>
## 4. Preserve data integrity and figure provenance

Never stretch an axis, crop away inconvenient data, selectively enhance one panel, or alter primary data in a way that changes the scientific meaning. Image processing should be applied consistently and described where required. Keep raw images, original plotting data, scripts, and the editable figure file so each panel can be traced to its source.

Check that multi-panel labels match the manuscript references and caption. Ensure that axes use consistent units, significant figures, and notation; that symbols are explained; and that statistical annotations describe the test, sample size, and uncertainty. A high-DPI file can still be scientifically misleading if its provenance or annotations are wrong.

<a id="final-preflight"></a>
## 5. A journal-ready preflight checklist

Before upload, verify: (i) the target journal's current artwork rules; (ii) final physical dimensions; (iii) correct raster pixel dimensions and DPI metadata; (iv) vector fonts and symbols; (v) panel labels, units, legends, and scale bars; (vi) colour accessibility; (vii) file format and colour mode; and (viii) correspondence between figure, caption, and manuscript.

Export each figure separately unless the journal explicitly requests a composite file. Open the exported files in a second viewer, inspect them at actual publication size, and compare them with the editable source. Record the export settings so that a later revision does not depend on undocumented manual steps.
