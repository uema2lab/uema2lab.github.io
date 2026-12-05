---
layout: page
title: アクセス
permalink: /ja/contact.html
description: 所在地・連絡先
nav: false
lang: ja
en_url: /contact/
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

## 所在地

〒278-8510 千葉県野田市山崎2641<br>
東京理科大学 野田キャンパス<br>
創域情報学部 情報理工学科 植松研究室

<!-- TODO: 号館・部屋番号を記入（英語版 /contact/ も同様） -->

## 交通アクセス

- 東武アーバンパークライン（東武野田線）「運河」駅より徒歩5分
- [Google マップ](https://goo.gl/maps/qtm8D9WRZaYr29eJ9)

## お問い合わせ

<!-- TODO: 研究室の連絡先メールアドレスを記入 -->

研究・共同研究・研究室見学に関するお問い合わせは、植松までご連絡ください。学科の[お問い合わせフォーム](https://dept.tus.ac.jp/st-is/contact)もご利用いただけます。
