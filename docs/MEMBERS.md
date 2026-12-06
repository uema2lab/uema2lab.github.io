# メンバー情報のメンテナンス

メンバー情報の編集担当者向けガイドです。現在はNotion連携を停止しているため、メンバーページのデータは [`_data/members.yml`](../_data/members.yml) で管理します。通常の追加・変更・削除はこのファイルを編集してください。

## メンバーを追加・変更する

`members.yml` はメンバーごとのYAML項目が並ぶリストです。既存の項目をコピーし、名前や役職などを更新してください。メンバーを追加するときは項目を追加し、掲載を終了するときはその項目を削除します。

| キー          | 内容と表示先                                                      |
| ------------- | ----------------------------------------------------------------- |
| `name`        | 英語版の氏名。日本語名だけの場合は日本語を設定                    |
| `name_ja`     | 日本語版で表示する氏名。英語版では小さく併記                      |
| `role`        | 表示セクションを決める役職。例: `M1`, `B4`, `Visiting Researcher` |
| `affiliation` | 研究室外の所属。任意                                              |
| `research`    | 在籍者の研究テーマ。卒業生では論文題目として表示                  |
| `email`       | 公開してよい場合のみ設定                                          |
| `website`     | 既存のWebサイト用リンク。家のアイコンで表示                       |
| `links`       | 追加リンクのリスト。Websiteと併用可能                             |
| `github`      | GitHubプロフィールURL                                             |
| `image`       | 写真のパス。写真がなければ `null`                                 |
| `year`        | 卒業年。卒業生一覧の並びに使う                                    |
| `career`      | 卒業生の進路。在籍者には通常設定しない                            |

### 複数のリンクを表示する

`links` に `label` と `url` を並べます。`icon` は省略でき、省略時は汎用リンクアイコンになります。指定する場合は Font Awesome のクラスを設定します。

```yaml
website: https://example.edu/profile
links:
  - label: Researchmap
    url: https://researchmap.jp/example
    icon: fa-solid fa-book-open
  - label: Google Scholar
    url: https://scholar.google.com/
```

表示順は Email、Website、`links`、GitHub です。リンク名の `label` はアイコンの代替テキストとツールチップにも使うため、省略しないでください。

### 写真を設定する

写真ファイルを `assets/img/members/` に追加し、`image` にサイトルートからのパスを書きます。

```yaml
image: /assets/img/members/example.jpg
```

画像は自動縮小されないため、掲載前に大きすぎないサイズへ調整してください。

## 役職と卒業生を設定する

`role` の値は、英語版 `_pages/members.html` と日本語版 `_pages/ja/members.html` の `groups` に登録された値と一致させてください。どのグループにもない役職はメンバーページに表示されません。新しい役職を使う場合は、両方のページにセクション設定を追加します。

卒業生は `role: Alumni` または `role: 卒業生` にします。`year` は卒業年、`research` は論文題目、`career` は進路です。卒業生一覧にだけ表示され、`career` は英語版で「Next」、日本語版で「進路」の列に出ます。

データ内の並び順は、各セクションの表示順になります。新しい役職のグループ順は英語版・日本語版それぞれの `groups` で調整します。

代表教員（PI）のプロフィールはYAMLではなく、英語版と日本語版のメンバーページに直接記載されています。

## ローカルで表示を確認する

Docker Desktopを起動し、リポジトリのルートで実行します。

```bash
docker compose pull
docker compose up
```

Jekyllが起動したら、英語版は `http://localhost:8080/al-folio/members/`、日本語版は `http://localhost:8080/al-folio/ja/members.html` を開きます。ソース変更は数秒後に反映されます。停止するときは起動中のターミナルで `Ctrl+C` を押します。

## Notion同期を再開しない

`.github/workflows/notion-sync.yml` と `bin/notion_sync_members.py` はリポジトリに残っていますが、現在の運用では使いません。Actionsから同期を手動実行しないでください。成功するとスクリプトが `_data/members.yml` 全体を書き換え、今のスクリプトでは `links` も出力されません。再開する場合は、データ形式と同期処理を先に対応させる必要があります。詳しくは[Notion同期ガイド](NOTION_MEMBERS.md)を参照してください。
