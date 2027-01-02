# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的一站式科研外掛套件：單一指令安裝並掛載 12 個核心科研外掛，附帶 `.research-rep` 儲存的唯讀健康檢查工具 `research_doctor`。**

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

### 裝完後先試一句

> 執行 `research_doctor` 檢查已掛載的科研服務、`.research-rep` 六類日誌與最新封印記錄。

## 概覽

`dsh-research-pack` 是 PerryLink DeepSeek Harness 科研外掛家族的一站式組合包。它透過單一相依樹與 `cordis.patch.yml` 安裝並掛載 12 個證據、核驗、系統綜述與報告外掛，並額外提供唯讀健康檢查工具 `research_doctor`，一次巡檢 `.research-rep` 儲存根目錄、已掛載服務、六本 JSONL 日誌與最新封印記錄。

## 快速開始

一條指令安裝完整套件：

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

隨後可在對話中輸入：`執行 research_doctor 檢查已掛載科研服務與 .research-rep 狀態`。健康的設定檔會回報 `research_doctor: ok`、`researchEvidence` 與 `researchReport` 雙服務就緒，且最新記錄為 `(sealed)`。

## 核心能力

- **一站式 12 外掛套件**：以單一協同層掛載 `dsh-research-core`、`dsh-claim-verify`、`dsh-cite-verify`、`dsh-doc-anchor`、`dsh-library`、`dsh-manuscript-check`、`dsh-meta-analysis`、`dsh-repro-audit`、`dsh-research-report`、`dsh-retraction-watch`、`dsh-sr-ledger` 與 `dsh-statcheck`，不重複實作任何成員邏輯。
- **唯讀儲存診斷（`research_doctor`）**：檢查 `ctx.researchEvidence` 與 `ctx.researchReport` 掛載狀態，掃描六本 REP JSONL 日誌（`snapshots`、`evidence`、`evidence-checks`、`claims`、`verdicts`、`audits`）的存在性、位元組數、行數與損毀行，並彙整 `records/*.rep.json` 封印檔案。
- **可執行修復提示**：輸出結構化 `hints[]`，明確指出缺失的儲存根目錄、未封印記錄、損毀日誌或未掛載服務。

## 運作原理

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

一次 `dsh plugin add` 即可安裝包含 12 個成員外掛與 `research_doctor` 的組合補丁。執行期由各成員外掛分別掛載 `researchEvidence`、`researchReport` 與領域工具，而 `research_doctor` 以唯讀方式檢視 `.research-rep` 並輸出健康狀態與修復建議。

## 命令、工具與介面

- `research_doctor` —— 檢查已掛載服務、六本 REP JSONL 日誌與 `.research-rep` 封印記錄（支援單次呼叫覆寫 `root`）。
- 成員外掛工具由各自套件註冊；完整 12 外掛清單見 [docs/configuration.md](docs/configuration.md)。

## 設定

主要選項：`enabled`（`true`，設為 `false` 僅停用 `research_doctor`）、`root`（`".research-rep"`）與 `maxScanBytes`（`16777216`）。完整設定與檢查欄位說明請參閱 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **嚴格唯讀診斷**：`research_doctor` 絕不建立、修復、改寫或刪除任何 REP 檔案或日誌；損毀日誌記為 `error`，缺少儲存目錄記為 `warn`。
- **零遙測與零網路**：套件診斷工具僅讀取本機檔案與 `ctx.get`。
- **Chat 預設集限制**：DSH `0.4.0-rc.1` / `0.4.1-alpha.1` 將內建 Chat 預設集限制為 `web_search` 與 `web_fetch`，因此套件工具會在 Standard / PTC 工作階段中提供。

## 相容性

- **DeepSeek Harness**：`>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已於 `dsh-v0.4.1-alpha.1` PTC 預設模式與 `dsh-v0.4.0-rc.1` 驗證）。
- **Node.js**：`^24.22.3 || >=26.13.1`（僅限 ESM）。
- **對等相依**：`@deepseek-ai/cordis`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery`。

## 擴充與進階用法

- **套件演進**：`dsh-research-pack` 承接早期已棄用的 npm 名稱（`dsh-research-suite-plugin`、`@perrylink/dsh-research-suite`、`perrylink-dsh-research-suite`）。
- **產業研究預設集**：如需啟用可選的產業研究角色，可透過 `--patch` 套用 `dsh-industry-research` 的 `presets/industry-research.patch.yml`。

## 常見問題

- **`research_doctor` 會自動修復損毀的 JSONL 日誌嗎？** 不會。它嚴格保持唯讀，只會回報損毀行與修復建議，方便你安全稽核與處理。
- **為什麼全新設定檔執行 `research_doctor` 會顯示 `warn`？** 全新設定檔尚未建立 `.research-rep` 目錄；待任一成員外掛寫入首筆證據記錄後，警告即自動消失。

## 生態與互通性

屬於 PerryLink DeepSeek Harness 外掛家族，完整清單請見 [docs/family.md](docs/family.md)。

## 開發與授權

```sh
pnpm run check
```

採用 [Apache-2.0](LICENSE) 授權，安全政策見 [SECURITY.md](SECURITY.md)。社群外掛，與 DeepSeek 官方無關。
