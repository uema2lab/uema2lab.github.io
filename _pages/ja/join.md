---
layout: page
title: 配属希望の方へ
permalink: /ja/join.html
description: 研究室配属・大学院進学を考えている皆さんへ
nav: false
lang: ja
en_url: /join/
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

<section class="lab-join-hero lab-bleed" style="background-image: url('{{ '/assets/img/campus/jphacks-talk.webp' | relative_url }}')" aria-label="配属希望の方へ">
<div class="lab-join-body">
<p class="lab-join-kicker">Join us &middot; 植松研究室</p>
<h2 class="lab-join-title"><span>その先の検索を、</span><br /><span>一緒につくろう。</span></h2>
<p class="lab-join-lead">アルゴリズムから、実際に使われるシステムまで。東京理科大学 植松研究室で、一緒に研究しませんか。</p>
<div class="lab-join-actions">
<a class="is-primary" href="{{ '/ja/contact.html' | relative_url }}"><i class="fa-solid fa-envelope"></i> 研究室見学のお問い合わせ</a>
<a href="{{ '/ja/research.html' | relative_url }}">研究内容を見る <i class="fa-solid fa-arrow-right"></i></a>
</div>
</div>
<p class="lab-join-caption">Yukio Uematsu at JPHACKS</p>
</section>

## こんな人を歓迎します

**「検索はどうやって動いているのか」**に興味があり、実際に使われるシステムを作りたい人を歓迎します。研究経験は問いません。プログラミングが好きで、論文を読み、実際のデータでアイデアを試すことを楽しめることが大切です。研究室で身につく主なスキルは次のとおりです。

- 情報検索の基礎：索引、ランキング、評価（nDCG、再現率、テストコレクション）
- 大規模言語モデルと検索拡張生成（RAG）
- Python、大規模データ処理、実験計画
- 論文執筆と、国際会議や TREC などの評価型ワークショップでの発表

## 研究の進め方

- **実用的な研究**：アルゴリズムから動くプロトタイプまでを作り、公開ベンチマークで評価します。
- **評価型ワークショップへの参加**：TREC などのシェアードタスクは、研究の入口として最適です。世界中のチームと同じ課題で手法を比較できます。
- **産業界の視点**：教員は NTT、スタンフォード大学、ノキア、デジタル庁で約 20 年の経験があります。実社会の課題につながる研究を大切にしています。

## 大学院進学を考えている方へ

他大学からの進学も歓迎します。東京理科大学の入試情報をご確認のうえ、出願前に研究テーマについてご相談ください。

## 研究室見学

研究室見学は随時受け付けています。[アクセス・連絡先]({{ '/ja/contact.html' | relative_url }})のページからご連絡ください。

## 共同研究

検索、RAG、データ利活用に関する企業・公共機関との共同研究も歓迎しています。お気軽にご相談ください。
