---
layout: page
permalink: /publications/
title: publications
description: Journal articles, conference papers, technical reports, and patents (newest first). See also <a href="https://scholar.google.com/citations?user=eIKdQUQAAAAJ" target="_blank" rel="noopener">Google Scholar</a>.
nav: true
nav_order: 2
---

<p class="lang-ja" style="text-align: right; font-size: 0.85rem; margin: 0 0 0.5rem"><a href="{{ '/ja/publications.html' | relative_url }}" lang="ja"><i class="fa-solid fa-globe"></i> 日本語</a></p>

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

## International Conferences & Journals

<div class="publications">

{% bibliography --query @*[domestic!=true] %}

</div>

## Domestic Journals, Conferences & Articles (Japan)

<div class="publications">

{% bibliography --query @*[domestic=true] %}

</div>
