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

Question answering has been part of our work for a long time: our first TREC participation was the **TREC 2002 Question Answering track**, with an approach based on inductive logic programming.

### Lit3R: Retrieve&ndash;Relate&ndash;Read (GroundLM 2026)

Developed for the LitTraceQA shared task, Lit3R works in three steps:

- **Retrieve** &mdash; an LLM decomposes the question into sub-queries; retrieval is iterated until a verifier judges the gathered evidence sufficient.
- **Relate** &mdash; papers that are weakly similar to the question but needed for multi-paper answers are recovered through a paper-to-paper ranking
  built from the top hits and fused with the question-anchored ranking.
- **Read** &mdash; candidates are first read paper-by-paper to locate supporting evidence, and the final answer is composed from the selected evidence.

Team “tus-nlp” won **3rd place in the official results** of the LitTraceQA shared task at EMNLP 2026.

### Ongoing topics

- Multi-hop and multi-document retrieval for scientific and technical documents
- Evidence localization and citation generation
- Question answering over Japanese documents and public-sector data, e.g., <em>LawQA-JP</em>, a multiple-choice QA dataset on Japanese statutes (NLP 2025, 2026)

**Related publications:** {% cite ise-etal-2026-lit3r uematsu2026lawqa uematsu2025nlp uematsu2002trec %}
