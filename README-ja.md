# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness 向けワンコマンド研究スイート：12 個の主要研究プラグインを 1 つのバンドル層として導入・マウントし、`.research-rep` ストア用の読み取り専用ヘルスチェック `research_doctor` を追加します。**

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

### 最初に試すこと

> `research_doctor` を実行して、マウント済みの研究サービス、`.research-rep` ジャーナル、最新のシール済み記録を確認します。

## 概要

`dsh-research-pack` は PerryLink DeepSeek Harness 研究プラグイン群のワンコマンド・バンドルです。単一の依存ツリーと `cordis.patch.yml` の下で証拠・検証・システマティックレビュー・レポート用の 12 プラグインを導入・マウントし、`.research-rep` ストアやサービス・ジャーナル・最新シール記録を点検する読み取り専用ツール `research_doctor` を提供します。

## クイックスタート

1 コマンドでスイート全体をインストールします：

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

その後チャットで `research_doctor` の実行を指示してください。正常なプロファイルでは `research_doctor: ok`、`researchEvidence` と `researchReport` の稼働、および最新記録の `(sealed)` が報告されます。

## 主な機能

- **ワンコマンド 12 プラグインバンドル**：`dsh-research-core`、`dsh-claim-verify`、`dsh-cite-verify`、`dsh-doc-anchor`、`dsh-library`、`dsh-manuscript-check`、`dsh-meta-analysis`、`dsh-repro-audit`、`dsh-research-report`、`dsh-retraction-watch`、`dsh-sr-ledger`、`dsh-statcheck` を重複実装なしで一括マウントします。
- **読み取り専用ストア診断（`research_doctor`）**：`ctx.researchEvidence` と `ctx.researchReport` のマウントを確認し、6 本の REP JSONL ジャーナル（`snapshots`、`evidence`、`evidence-checks`、`claims`、`verdicts`、`audits`）の存在・バイト数・行数・破損行と `records/*.rep.json` を点検します。
- **具体的な修復ヒント**：欠落したストアルート、未シール記録、破損ジャーナル、未マウントサービスを指摘する構造化 `hints[]` を返します。

## 動作の仕組み

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

1 回の `dsh plugin add` で 12 個のメンバープラグイン行と `research_doctor` 行を含むバンドルパッチが適用されます。実行時にはメンバープラグインが各種サービスとツールを登録し、`research_doctor` が `.research-rep` を読み取り専用で点検します。

## コマンド・ツール・UI

- `research_doctor` — マウント済みサービス、6 本の REP JSONL ジャーナル、`.research-rep` のシール済み記録を検査（呼び出し毎の `root` 上書き対応）。
- メンバープラグインの各ツールは各パッケージから登録されます。全 12 プラグイン一覧は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

主なオプション：`enabled`（`true`、`false` にすると `research_doctor` のみ無効化）、`root`（`".research-rep"`）、`maxScanBytes`（`16777216`）。詳細は [docs/configuration.md](docs/configuration.md) に記載しています。

## セキュリティ境界・権限・既知の制限

- **厳格な読み取り専用診断**：`research_doctor` は REP ファイルやジャーナルの作成・修復・書き換え・削除を一切行いません。破損ジャーナルは `error`、未作成ルートは `warn` として報告されます。
- **ゼロテレメトリ・ゼロ通信**：バンドルドクターはローカルファイルと `ctx.get` のみを参照します。
- **Chat プリセット制限**：DSH `0.4.0-rc.1` / `0.4.1-alpha.1` の組み込み Chat プリセットは `web_search` と `web_fetch` に限定されるため、本バンドルのツールは Standard / PTC セッションで利用します。

## 互換性

- **DeepSeek Harness**：`>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（`dsh-v0.4.1-alpha.1` PTC デフォルトモードおよび `dsh-v0.4.0-rc.1` で検証済み）。
- **Node.js**：`^24.22.3 || >=26.13.1`（ESM 専用）。
- **ピア依存**：`@deepseek-ai/cordis`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery`。

## 拡張と高度な利用

- **パッケージ名称の変遷**：`dsh-research-pack` は旧非推奨パッケージ名（`dsh-research-suite-plugin`、`@perrylink/dsh-research-suite`、`perrylink-dsh-research-suite`）の後継です。
- **産業調査プリセット**：任意で産業調査ペルソナを使う場合は、`dsh-industry-research` の `presets/industry-research.patch.yml` を `--patch` で適用します。

## よくある質問

- **`research_doctor` は破損した JSONL ジャーナルを自動修復しますか？** いいえ。厳格に読み取り専用であり、安全に監査・修復できるよう破損行とヒントを報告するにとどめます。
- **新規プロファイルで `research_doctor` が `warn` を返すのはなぜですか？** まだ `.research-rep` ディレクトリが存在しないためです。いずれかのメンバープラグインが最初の証拠を記録すると解消します。

## エコシステムと相互運用性

PerryLink DeepSeek Harness プラグインファミリーの一部です。全体一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで提供されます。セキュリティポリシーは [SECURITY.md](SECURITY.md) を参照してください。コミュニティプラグインであり、DeepSeek 公式とは無関係です。
