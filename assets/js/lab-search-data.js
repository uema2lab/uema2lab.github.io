---
---
// Extra entries for the site search (al_search / ninja-keys): Japanese pages and Japanese news.
// Merged into ninja.data after the theme's own search data has loaded.
(function () {
  var extra = [
    {%- assign ja_pages = site.pages | where: "lang", "ja" -%}
    {%- for p in ja_pages -%}
    {
      id: "ja-page-{{ forloop.index }}",
      title: {{ p.title | jsonify }},
      description: {{ p.description | default: "" | strip_html | jsonify }},
      keywords: {{ p.description | default: "" | strip_html | append: " 日本語" | jsonify }},
      section: "日本語ページ",
      handler: function () { window.location.href = {{ p.url | relative_url | jsonify }}; },
    },
    {%- endfor -%}
    {%- assign news = site.news | reverse -%}
    {%- for item in news -%}
    {%- if item.ja -%}
    {
      id: "ja-news-{{ forloop.index }}",
      title: {{ item.ja | markdownify | strip_html | strip_newlines | remove: ":tada:" | remove: ":trophy:" | truncate: 90 | jsonify }},
      description: {{ item.date | date: "%Y.%m.%d" | jsonify }},
      keywords: {{ item.ja | markdownify | strip_html | strip_newlines | jsonify }},
      section: "ニュース",
      handler: function () { window.location.href = {{ "/ja/news.html" | relative_url | jsonify }}; },
    },
    {%- endif -%}
    {%- endfor -%}
  ];

  function merge() {
    var ninja = document.querySelector("ninja-keys");
    if (!ninja || ninja.__labMerged) return;
    ninja.data = (ninja.data || []).concat(extra);
    ninja.__labMerged = true;
  }
  window.addEventListener("load", merge);
  window.labSearchMerge = merge;
})();
