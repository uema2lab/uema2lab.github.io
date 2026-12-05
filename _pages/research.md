---
layout: page
title: research
permalink: /research/
description: Information retrieval at the core &mdash; from indexing and ranking to retrieval-augmented generation.
nav: true
nav_order: 1
horizontal: true
---

<p class="lang-ja" style="text-align: right; font-size: 0.85rem; margin: 0 0 0.5rem"><a href="{{ '/ja/research.html' | relative_url }}" lang="ja"><i class="fa-solid fa-globe"></i> 日本語</a></p>

Our research asks a single question at different scales: **how can we find the information people need in massive data, and present it in a usable form?**
We work across the IR stack &mdash; indexing and ranking algorithms, retrieval for large language models, question answering with evidence,
and mining of large-scale behavioral data &mdash; and evaluate our methods on shared benchmarks such as TREC.

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
