---
layout: page
title: 業績
permalink: /ja/publications.html
description: 論文・国際会議・研究報告・特許（新しい順）。<a href="https://scholar.google.com/citations?user=eIKdQUQAAAAJ" target="_blank" rel="noopener">Google Scholar</a> もご覧ください。
nav: false
lang: ja
en_url: /publications/
---

<style>
  .ja-subnav { display: flex; flex-wrap: wrap; gap: .3rem 1.1rem; align-items: center; font-size: .9rem; padding: .55rem 0; margin-bottom: 1.5rem;
    border-top: 1px solid var(--global-divider-color); border-bottom: 1px solid var(--global-divider-color); }
  .ja-subnav a { color: var(--global-text-color); }
  .ja-subnav a.active { color: var(--global-theme-color); font-weight: 600; }
  .ja-subnav .lang-en { margin-left: auto; font-size: .82rem; }
</style>
<nav class="ja-subnav" aria-label="日本語ページ">
  {% for l in site.data.ja_nav %}
    <a href="{{ l.url | relative_url }}" class="{% if page.url == l.url %}active{% endif %}">{{ l.title }}</a>
  {% endfor %}
  <a class="lang-en" href="{{ page.en_url | default: '/' | relative_url }}" lang="en"><i class="fa-solid fa-globe"></i> English</a>
</nav>

## 国際会議・国際論文誌

<div class="publications">

{% bibliography --query @*[domestic!=true] %}

</div>

## 国内論文誌・国内会議・解説記事

<div class="publications">

{% bibliography --query @*[domestic=true] %}

</div>
