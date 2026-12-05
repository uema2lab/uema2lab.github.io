---
layout: page
title: Search Engines & Indexing
description: Fast, compact, and accurate full-text search — inverted indexes, proximity scoring, and result presentation.
importance: 3
category: research
related_publications: true
---

Every search system &mdash; including the retriever inside a RAG pipeline &mdash; depends on data structures that can find relevant documents
among millions in milliseconds. We study indexing and ranking techniques that are accurate _and_ practical to deploy.

### Selected work

- **Generative query expansion and reranking.**
  _GenQER_ compares strategy selection with strategy integration for LLM-based generative query expansion and reranking (IMCOM 2027).
- **Sentence-based inverted index for proximity scoring.**
  Word-position indexes grow very large. By recording only whether a term occurs in each _sentence_, we obtained proximity-aware ranking
  with much smaller indexes and faster search. The method was built into a commercial search engine and evaluated on Japanese and English IR test collections
  (DBWeb 2007; ECDL 2008; DBSJ Letters 2008; US Patent 8,909,654).
- **Posting-list processing for full-text search.**
  Merging posting lists with compound words in mind, and strategies for which phrase indexes to keep (DEIM 2009).
- **Learning to rank from multiple sources.**
  Transfer learning for ranking with information sources whose relevance distributions differ (WebDB Forum 2009; IPSJ Transactions on Databases 2010).
- **Bitmap indexes for information retrieval.**
  Applying bitmap indexing from databases to full-text retrieval (WWW 2008).
- **Search result presentation.**
  Clustering web image search results with both textual information and image features (IASTED 2006),
  and navigational retrieval technologies that help users reach the information they want (NTT Technical Review 2006).
- **Web data infrastructure.**
  Database systems with Web APIs for rapid web application development (DASFAA 2010; IEICE Transactions 2010).

### Ongoing topics

- LLM-based query expansion and reranking
- Hybrid sparse/dense retrieval and learned sparse representations
- Efficient indexing for large-scale and multilingual (especially Japanese) collections
- Ranking evaluation and test collection construction

**Related publications:** {% cite hayashi2027genqer uematsu2008proximity uematsu2008dbsj suhara2010tod suhara2009deim inoue2009deim fujioka2008bitmap uematsu2014patent uematsu2006clustering kataoka2006navigational inoue2010rapid inoue2010webapi %}
