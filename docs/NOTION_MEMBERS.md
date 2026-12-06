# Notion からメンバー情報を同期する

> **現在、Notion連携は停止しています。** 管理者への確認とGitHub Actionsの失敗履歴から、現在はNotion同期を運用していない状態です。ワークフローと同期スクリプトはリポジトリに残っていますが、メンバー情報の編集には使わないでください。現在の編集方法は[メンバー情報のメンテナンス](MEMBERS.md)を参照してください。

> 以下はNotion連携を再開する場合の参考手順です。現在の同期スクリプトは `links` フィールドを扱わず、成功すると `_data/members.yml` 全体を書き換えます。連携を再開する前に、スクリプトを現行データ形式に対応させてください。対応せずに同期すると、手動管理している情報や追加リンクが失われます。

## 連携を再開する場合の手順

以下はNotion連携を再開する場合の参考手順です。以前の構成では、GitHub Actions（`.github/workflows/notion-sync.yml`）が毎日 03:00 (JST) にNotionのデータベースから `_data/members.yml` を生成し、変更があればコミットしてサイトを再デプロイしていました。現状の同期スクリプトは `links` フィールドに対応していないため、再開前に修正が必要です。

## 1. Notion にメンバーデータベースを作る

以下の列（プロパティ）を持つデータベースを作成します。列名は英語・日本語どちらでも構いません（`bin/notion_sync_members.py` の `PROPERTY_MAP` 参照）。
サイトは英語なので、**Name には英語表記**を入れてください。

- **Name**（名前）: タイトル。サイトに大きく表示される名前（例: Taro Rika）
- **Name (JA)**（氏名）: テキスト。日本語表記（小さく併記）。ローマ字がまだ無い人は Name に日本語名を入れ、ここは空欄で構いません
- **Role**（役職）: セレクト。`Faculty` / `Professor` / `Associate Professor` / `Visiting Associate Professor`（客員准教授） / `Assistant Professor` / `Researcher` / `Visiting Researcher`（客員研究員） / `D1`〜`D3` / `M1` `M2` / `B3` `B4` / `Visiting Researcher` / `Alumni` など（`修士2年` などの日本語の値でも可）
- **Affiliation**（所属）: テキスト。研究室外のメンバーのみ（例: 創域情報学部）。カードに小さく表示
- **Research Topic**（研究テーマ）: テキスト。カードに表示。卒業生は Thesis として表に表示
- **Photo**（写真）: ファイル。**通常は空欄でOK**。空欄なら GitHub のプロフィール画像（`https://github.com/<ユーザー名>.png`）を自動で表示し、GitHub も無い人には名前から作った GitHub 風のアイコンを表示します。GitHub と違う写真を使いたい人だけここに入れてください（自動で縮小して `assets/img/members/` に保存）
- **Email**（メール）: メール。公開してよい場合のみ（空欄ならサイトに出ません）
- **Website**（Webサイト） / **GitHub**: URL
- **Year**（年度）: 数値。卒業生は卒業した年（西暦、例: 2026年3月卒 → 2026）。在学生は空欄で可
- **Next**（進路）: テキスト。卒業生の進路
- **Order**（表示順）: 数値。小さいほど先に表示（空欄は後ろ）
- **Public**（公開）: チェックボックス。**ON の人だけサイトに載ります**

「Role」の値とメンバーページ上のセクション（Faculty / Doctoral Students / Master's Students …）の対応は
`_pages/members.html` の front matter `groups:` で変更できます。どのセクションにも含まれない Role の人は表示されないので、
新しい Role を作ったら `groups:` にも追加してください。
教員（PI）のプロフィールは `_pages/members.html` に直接書いてあるので、Notion には登録しないでください。

### CSV からまとめて作る

リポジトリ直下の `members_notion_import.csv`（Git には含めていないローカルファイル）に、上の列がそろった初期メンバー一覧があります（メールアドレスなし）。

1. Notion で「インポート」→「CSV」を選び、このファイルを読み込む（新しいデータベースができる）
2. 列の種類を変更する：**Role** → セレクト、**Order** と **Year** → 数値、**GitHub** と **Website** → URL、**Public** → チェックボックス
3. 必要に応じて **Photo**（ファイル）と **Email**（メール）列を追加する

## 2. Notion インテグレーションを作る

1. <https://www.notion.so/profile/integrations> で「新しいインテグレーション」を作成（種類: 内部）。
2. 表示される「内部インテグレーションシークレット」を控える。
3. メンバーデータベースのページ右上「…」→「接続」から、作成したインテグレーションを追加する。
4. データベースの URL `https://www.notion.so/<workspace>/<32桁のID>?v=...` の 32 桁部分がデータベース ID。

## 3. GitHub に設定する

リポジトリの Settings → Secrets and variables → Actions で以下を登録します。

- **Secrets** タブ: `NOTION_TOKEN` = インテグレーションシークレット
- **Variables** タブ: `NOTION_MEMBERS_DATABASE_ID` = データベース ID

その後 Actions → 「Sync members from Notion」→ Run workflow で初回同期を実行します。

## ローカルで試す

```bash
pip install requests pyyaml pillow
NOTION_TOKEN=ntn_xxx NOTION_MEMBERS_DATABASE_ID=xxxxxxxx python3 bin/notion_sync_members.py
```
