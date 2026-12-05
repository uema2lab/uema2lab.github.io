---
layout: page
title: Retrieval-Augmented Generation
description: Coverage-aware evidence selection that grounds LLM answers in a minimal yet sufficient set of documents.
importance: 1
category: research
related_publications: true
---

Large language models (LLMs) write fluent answers, but they are only as reliable as the evidence they are given.
**Retrieval-augmented generation (RAG)** connects an LLM to a search engine so that answers are grounded in documents &mdash;
which turns a classic IR question into a new one: _which documents, and how few of them, does the generator really need?_

### Keystone-Docs RAG (TREC 2025)

Long, report-style information needs (TREC “narratives”) touch on many aspects at once.
We proposed **Keystone-Docs RAG**, which:

1. **Decomposes the narrative** into sub-questions with an LLM so that every aspect of the need becomes explicit.
2. **Retrieves with a hybrid ranker** &mdash; BM25 and dense retrieval fused by Reciprocal Rank Fusion &mdash; for each sub-question.
3. **Selects “keystone” documents**: a small set of documents that together cover the most aspects of the narrative.
4. **Generates the answer** from these keystone documents, with a per-aspect answer synthesis as an alternative.

The goal is a context that is _minimal yet sufficient_: fewer, more informative documents rather than a long list of partially relevant ones.

### Ongoing topics

- Coverage- and diversity-aware context construction for long-form RAG
- Query decomposition and iterative retrieval with LLM verifiers
- Evaluation of attribution and factual grounding in generated answers
- Efficient RAG pipelines for large document collections

**Related publications:** {% cite uematsu2025keystone %}
