---
layout: about
title: home
permalink: /
subtitle: >
  Information Retrieval &amp; Large-Scale Data Lab<br>
  Department of Information Science and Technology, Faculty of Information Science and Technology,
  <a href="https://www.tus.ac.jp/en/" target="_blank" rel="noopener">Tokyo University of Science</a>

selected_papers: true # papers marked selected={true} in _bibliography/papers.bib
social: true # contact icons at the bottom of the page

announcements:
  scrollable: true
  limit: 5 # number of news items shown on the home page
---

<p class="lang-ja" style="text-align: right; font-size: 0.85rem; margin: 0 0 0.5rem"><a href="{{ '/ja/' | relative_url }}" lang="ja"><i class="fa-solid fa-globe"></i> 日本語</a></p>

<style>
  .lab-lead { font-size: 1.15rem; line-height: 1.75; }
  .lab-keywords { margin: 1rem 0 1.5rem; }
  .lab-keywords span { display: inline-block; margin: 0 .35rem .45rem 0; padding: .15rem .7rem; border-radius: 1rem; font-size: .8rem;
    border: 1px solid var(--global-theme-color); color: var(--global-theme-color); }
  .pillar-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0 2rem; }
  .pillar { display: block; padding: 1rem 1.1rem; border-radius: .6rem; border: 1px solid var(--global-divider-color);
    background: var(--global-card-bg-color); color: var(--global-text-color) !important; text-decoration: none !important; transition: border-color .15s; }
  .pillar:hover { border-color: var(--global-theme-color); }
  .pillar .pillar-icon { font-size: 1.5rem; color: var(--global-theme-color); }
  .pillar h3 { font-size: 1.02rem; margin: .45rem 0 .35rem; font-weight: 600; }
  .pillar p { font-size: .85rem; margin: 0; color: var(--global-text-color-light); }
  .highlight-list { padding-left: 1.1rem; }
  .highlight-list li { margin-bottom: .5rem; }
</style>

<p class="lab-lead">
We study how to <strong>find the right information in massive data and present it in the right form</strong>.
Our core field is <strong>information retrieval (IR)</strong> &mdash; from the indexing and ranking algorithms inside search engines
to <strong>retrieval-augmented generation (RAG)</strong>, where search grounds the answers of large language models in evidence.
We take a practical approach that spans algorithms, systems, and real applications.
</p>

<div class="lab-keywords">
  <span>Information Retrieval</span><span>Retrieval-Augmented Generation</span><span>Search Engines</span>
  <span>Hybrid Sparse/Dense Retrieval</span><span>Question Answering</span><span>Large-Scale Data Mining</span><span>Generative AI</span>
</div>

## Research

<div class="pillar-grid">
  <a class="pillar" href="{{ '/projects/1_rag/' | relative_url }}">
    <div class="pillar-icon"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
    <h3>Retrieval-Augmented Generation</h3>
    <p>Selecting a minimal yet sufficient set of evidence so that LLM answers are complete and grounded.</p>
  </a>
  <a class="pillar" href="{{ '/projects/2_scientific_qa/' | relative_url }}">
    <div class="pillar-icon"><i class="fa-solid fa-book-open-reader"></i></div>
    <h3>Evidence-Grounded QA</h3>
    <p>Retrieving, relating, and reading scientific papers to answer questions with traceable evidence.</p>
  </a>
  <a class="pillar" href="{{ '/projects/3_search_engines/' | relative_url }}">
    <div class="pillar-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
    <h3>Search Engines &amp; Indexing</h3>
    <p>Fast, compact, and accurate full-text search: inverted indexes, proximity scoring, and ranking.</p>
  </a>
  <a class="pillar" href="{{ '/projects/4_data_mining/' | relative_url }}">
    <div class="pillar-icon"><i class="fa-solid fa-chart-line"></i></div>
    <h3>Large-Scale Data Mining</h3>
    <p>Turning user behavior and operational data into detection, forecasting, and decision support.</p>
  </a>
</div>

## Highlights

<ul class="highlight-list">
  <li>
    <strong>IMCOM 2027</strong> &mdash; <em>GenQER</em>: strategy selection versus integration for generative query expansion and reranking
    (to appear, Taipei, January 2027).
  </li>
  <li>
    <strong>TREC 2025 RAG Track</strong> &mdash; We participated with <em>Keystone-Docs RAG</em>, a coverage-aware method that decomposes a
    narrative into sub-questions and augments generation with a small set of “keystone” documents.
    <a href="https://trec.nist.gov/pubs/trec34/papers/tus.rag.pdf" target="_blank" rel="noopener">[paper]</a>
  </li>
  <li>
    <strong>LitTraceQA Shared Task, 3rd place (GroundLM 2026 at EMNLP 2026)</strong> &mdash; <em>Lit3R: Retrieve&ndash;Relate&ndash;Read</em> for
    evidence-grounded question answering over scientific literature.
    <a href="https://aclanthology.org/2026.groundlm-1.89/" target="_blank" rel="noopener">[paper]</a>
  </li>
  <li>
    <strong>LawQA-JP</strong> &mdash; a multiple-choice question answering dataset on Japanese statutes, presented at the Annual Meetings of the
    Association for Natural Language Processing (NLP 2025, 2026).
    <a href="https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/TS3-12.pdf" target="_blank" rel="noopener">[paper (JA)]</a>
  </li>
  <li>
    <strong>Student awards</strong> &mdash; IPSJ National Convention Student Encouragement Award &times; 2 and a JPHACKS 2026 Sponsor Award.
    <a href="{{ '/activities/' | relative_url }}">[awards &amp; talks]</a>
  </li>
</ul>

## Principal Investigator

**Yukio Uematsu**, Ph.D. &mdash; Associate Professor.
Before joining Tokyo University of Science, he spent two decades on search and data science in industry and academia:
NTT laboratories, a visiting scholarship at the Stanford InfoLab (Prof. Hector Garcia-Molina), Nokia, and the Digital Agency of Japan.
[Full profile &rarr;]({{ '/members/' | relative_url }}#pi)

## News

{% include news.liquid limit=true %}

<p><a href="{{ '/news/' | relative_url }}">All news &rarr;</a></p>
