# 科研套件（dsh-research-pack）

> **一条命令挂载 12 个核心科研插件，自带 `.research-rep` 证据存储只读体检工具 `research_doctor`。**

![dsh-research-pack 插件面板实景](assets/dsh-research-suite-plugins-card-2026-12-13.png)

## 解决什么问题

单独安装和对齐十余个科研插件的依赖与 `cordis.patch.yml` 既繁琐又容易遗漏。`dsh-research-pack` 把证据协议、引文核验、统计检查、撤稿监控、系统综述、复现审计与可核查报告 12 个核心插件收拢为单一依赖树与挂载层，并附带严格只读的 `research_doctor` 健康巡检工具。

## 打包成员（12 个插件）

- **底层与报告**：`dsh-research-core`、`dsh-research-report`、`dsh-library`
- **核验与防伪**：`dsh-cite-verify`、`dsh-claim-verify`、`dsh-doc-anchor`、`dsh-statcheck`、`dsh-retraction-watch`
- **综述与审稿**：`dsh-sr-ledger`、`dsh-meta-analysis`、`dsh-repro-audit`、`dsh-manuscript-check`

## 工作流与诊断

![科研套件架构图](assets/dsh-research-suite-flow-v5-light.svg)

- **一条命令安装**：`dsh plugin --profile <name> add dsh-research-pack`
- **装完先试一句**：在 Standard / PTC 会话中调用 `research_doctor`，核对 `ctx.researchEvidence`、`ctx.researchReport` 挂载状态、六本 REP JSONL 日志与最新封印记录。
- **配置项**：支持 `enabled`（默认 `true`，设为 `false` 仅停用 `research_doctor`）、`root`（默认 `.research-rep`）与 `maxScanBytes`（默认 `16777216`）。

## 安全边界与权限

- `research_doctor` 严格只读，绝不创建、改写或删除任何 REP 文件或日志。
- 零遥测、零外联，仅读取本地文件与 `ctx.get`。
- 声明能力：`tools:register`；协议：`Apache-2.0`。
