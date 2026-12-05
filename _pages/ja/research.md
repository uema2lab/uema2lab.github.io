---
layout: page
title: 研究内容
permalink: /ja/research.html
description: 情報検索を軸に、索引・ランキングから検索拡張生成（RAG）まで
nav: false
lang: ja
en_url: /research/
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

私たちの研究に共通する問いは、**「膨大なデータの中から、人が必要とする情報をどう見つけ、どう使える形で届けるか」**です。索引・ランキングのアルゴリズム、LLM のための検索、根拠付き質問応答、大規模な行動データのマイニングまで、情報検索の技術全体を対象に、TREC などの国際的な評価型ワークショップで手法を検証しています。

<h2 id="rag">検索拡張生成（RAG）</h2>

大規模言語モデル（LLM）は流暢な文章を生成しますが、その信頼性は与えられる根拠に大きく左右されます。**検索拡張生成（RAG）**は LLM と検索エンジンを組み合わせ、文書に基づいた回答を生成する技術です。ここでは「生成に本当に必要な文書はどれで、何件あれば十分か」という新しい情報検索の問題が生まれます。

**Keystone-Docs RAG（TREC 2025）**：レポート型の長い情報要求（ナラティブ）を LLM で複数の観点（サブクエスチョン）に分解し、BM25 と密ベクトル検索を Reciprocal Rank Fusion で統合したハイブリッド検索で文書を集めます。そのうえで、多くの観点をまとめてカバーする少数の「キーストーン文書」を選び、**必要最小限かつ十分**なコンテキストとして生成に用います。

- 網羅性・多様性を考慮した長文 RAG のコンテキスト構築
- LLM によるクエリ分解と、検証器を用いた反復検索
- 生成回答の根拠付け（アトリビューション）と事実性の評価

[詳しく（英語）]({{ '/projects/1_rag/' | relative_url }})

<h2 id="qa">根拠に基づく質問応答</h2>

研究上の問いに答えるには、**複数の論文**に散らばった根拠が必要です。その中には、質問文とはあまり似ていない論文も含まれます。信頼できるシステムは、答えだけでなく「どの論文の、どの箇所が根拠か」も示さなければなりません。

質問応答は以前から取り組んでいるテーマで、最初の TREC 参加は帰納論理プログラミングに基づく **TREC 2002 質問応答トラック**でした。

**Lit3R（GroundLM 2026）**：LitTraceQA シェアードタスク向けに開発した 3 段階の手法です。

- **Retrieve**：LLM が質問をサブクエリに分解し、検証器が根拠十分と判断するまで反復的に検索
- **Relate**：上位の論文から論文間のランキングを作り、質問との類似度が低くても回答に必要な論文を補完
- **Read**：候補論文を一本ずつ読んで根拠箇所を特定し、選ばれた根拠から最終回答を作成

チーム「tus-nlp」として、EMNLP 2026 の国際 AI コンペティション「LitTraceQA」の公式結果で**第3位**に入賞しました。[詳しく（英語）]({{ '/projects/2_scientific_qa/' | relative_url }})

<h2 id="search">検索エンジンと索引技術</h2>

RAG の検索器を含め、あらゆる検索システムは、数百万件の文書から関連文書をミリ秒単位で見つけるデータ構造に支えられています。精度と実用性を両立する索引・ランキング技術を研究しています。

- **文単位の転置索引による近接スコアリング**：単語の出現位置ではなく「どの文に出現したか」だけを記録することで、索引を大幅に小さくしつつ近接性を考慮したランキングを実現。商用検索エンジンに実装し、日英の評価用データセットで検証（DBWeb2007、ECDL 2008、日本データベース学会 Letters 2008、米国特許 8,909,654）
- **全文検索における転置リスト処理**：複合語を考慮した転置リストの併合処理、フレーズインデックスの保持戦略（DEIM2009）
- **複数情報源を用いたランキング学習**：適合性分布が異なる情報源からの転移学習によるランキング学習（WebDB Forum 2009、情報処理学会論文誌データベース 2010）
- **ビットマップ索引の情報検索への応用**（WWW 2008）
- **検索結果の提示**：テキスト情報と画像特徴を用いた Web 画像検索結果のクラスタリング（IASTED 2006）、目的の情報にたどり着くためのナビゲーション型検索技術（NTT 技術ジャーナル 2006）
- **Web データ基盤**：Web API を備えたデータベースシステムによる迅速な Web アプリケーション開発（DASFAA 2010、電子情報通信学会論文誌 2010）

[詳しく（英語）]({{ '/projects/3_search_engines/' | relative_url }})

<h2 id="mining">大規模データマイニング</h2>

検索ログ、ソーシャルメディア、運用テレメトリには、人やシステムの振る舞いが大規模に記録されています。こうしたデータから実際に役立つシグナルを取り出し、サービスに組み込む技術を研究しています。

- **ユーザ行動データによるモバイルネットワーク障害の検知と予測**：オペレータが気付く前に Web 上に現れるユーザの反応を、複数の行動データを組み合わせて捉える（AAAI-18 / IAAI-18、WebDB Forum 2017）
- ネットワーク品質データ評価フレームワーク _Glean_（電子情報通信学会 技術研究報告 2015）
- ソーシャルブックマークユーザのタグ付与行動に基づくスパマー判別（WebDB Forum 2008 企業賞、日本データベース学会論文誌 2009）
- HTML の類似構造を利用した Web Wrapper による情報抽出（情報処理学会 DBS 研究会 2007、人工知能学会全国大会 2001・2006・2007）

[詳しく（英語）]({{ '/projects/4_data_mining/' | relative_url }})
