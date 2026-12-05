---
layout: page
title: Evidence-Grounded Question Answering
description: Retrieve, relate, and read scientific literature to answer questions with traceable evidence.
importance: 2
category: research
related_publications: true
---

Answering a research question often requires evidence scattered over **several papers**, some of which look only weakly similar to the question itself.
A trustworthy system must return not only an answer but also _which papers_ and _which passages_ support it.

### Lit3R: Retrieve&ndash;Relate&ndash;Read (GroundLM 2026)

Developed for the LitTraceQA shared task, Lit3R works in three steps:

- **Retrieve** &mdash; an LLM decomposes the question into sub-queries; retrieval is iterated until a verifier judges the gathered evidence sufficient.
- **Relate** &mdash; papers that are weakly similar to the question but needed for multi-paper answers are recovered through a paper-to-paper ranking
  built from the top hits and fused with the question-anchored ranking.
- **Read** &mdash; candidates are first read paper-by-paper to locate supporting evidence, and the final answer is composed from the selected evidence.

Lit3R ranked **4th on the end-to-end official test leaderboard**.

### Ongoing topics

- Multi-hop and multi-document retrieval for scientific and technical documents
- Evidence localization and citation generation
- Question answering over Japanese documents and public-sector data

**Related publications:** {% cite ise-etal-2026-lit3r %}
