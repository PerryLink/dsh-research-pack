# dsh-research-pack

[English](README-en.md) | 简体中文

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

<!-- automd:compat -->
已验证于 DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · 12 个打包科研插件 + `research_doctor`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**956**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-research-pack)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-research-pack 在 DeepSeek Harness Web UI 中的真实插件详情截图，显示 13 个组件全部运行中](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

## 简介

`dsh-research-pack` 是 PerryLink DeepSeek Harness 科研插件家族的一站式安装套件。它通过单一依赖树与 `cordis.patch.yml` 一键安装并挂载 12 个证据、核验、系统综述与报告插件，并额外提供只读健康检查工具 `research_doctor`，用于巡检 `.research-rep` 根目录、已挂载服务、六类日志与最新封印记录。

## 快速上手

一条命令安装整套科研插件：

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

随后在对话中直接试一句：`运行 research_doctor 检查科研服务挂载和 .research-rep 状态`。健康的配置档案会报告 `research_doctor: ok`、`researchEvidence` 与 `researchReport` 均已挂载，且最新记录处于 `(sealed)` 状态。

## 核心能力

- **一键安装 12 个科研插件**：统一挂载 `dsh-research-core`、`dsh-claim-verify`、`dsh-cite-verify`、`dsh-doc-anchor`、`dsh-library`、`dsh-manuscript-check`、`dsh-meta-analysis`、`dsh-repro-audit`、`dsh-research-report`、`dsh-retraction-watch`、`dsh-sr-ledger` 与 `dsh-statcheck`，不重复实现成员工具。
- **只读存储巡检（`research_doctor`）**：检查 `ctx.researchEvidence` 与 `ctx.researchReport` 服务挂载状态，巡检 `snapshots`、`evidence`、`evidence-checks`、`claims`、`verdicts`、`audits` 六类 JSONL 日志的存在性、字节数、行数与损坏行，并汇总已封存 `records/*.rep.json` 记录。
- **可操作修复提示**：通过 `hints[]` 明确指出缺失根目录、未封存记录、损坏日志或未挂载服务等下一步处理项。

## 工作原理

![dsh-research-pack 工作流程图](docs/assets/dsh-research-suite-flow-v5-light.svg)

单次 `dsh plugin add` 安装包含 12 个成员插件行与 `research_doctor` 行的套件补丁；运行时各成员插件分别挂载 `researchEvidence`、`researchReport` 与各自专业工具，`research_doctor` 则以只读方式扫描 `.research-rep` 并返回健康状态与提示。

## 命令、工具与界面

- `research_doctor` — 只读检查已挂载服务、六类 REP JSONL 日志与已封存记录（支持单次调用覆盖 `root`）。
- 12 个成员插件工具由各自包注册，完整清单见 [docs/configuration.md](docs/configuration.md)。

## 配置

主要配置项为 `enabled`（默认 `true`，设为 `false` 仅停用 `research_doctor`）、`root`（默认 `".research-rep"`）与 `maxScanBytes`（默认 `16777216`）。完整配置与检查字段说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **严格只读巡检**：`research_doctor` 绝不创建、修复、改写或删除任何 REP 文件或日志；损坏日志报 `error`，空目录或未初始化目录报 `warn`。
- **零遥测零网络**：套件诊断工具仅读取本地文件与 `ctx.get`。
- **Chat 预设限制**：DSH `0.4.0-rc.1` 内置 Chat 预设仅暴露 `web_search` 与 `web_fetch`，因此本套件及成员插件工具需在 Standard 会话中使用。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已验证于 `dsh-v0.4.0-rc.1`）。
- **Node.js**：`>=24.9.0 <25 || >=26.13.1`（仅 ESM）。
- **对等依赖**：`@deepseek-ai/cordis`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery`。

## 扩展与进阶

- **包名沿革**：`dsh-research-pack` 替代早期已弃用的 npm 包名（`dsh-research-suite-plugin`、`@perrylink/dsh-research-suite`、`perrylink-dsh-research-suite`）；同步镜像仓库位于 [PerryLink/dsh-research-hub](https://github.com/PerryLink/dsh-research-hub)。
- **定向科研预设**：如需行业研究角色预设，可通过 `--patch` 加载 `dsh-industry-research` 提供的 `presets/industry-research.patch.yml`。

## FAQ

- **`research_doctor` 会自动修复损坏的 JSONL 日志吗？** 不会，它严格保持只读，仅报告损坏行与修复提示以便人工核查。
- **为什么新建的 profile 运行 `research_doctor` 会显示 `warn`？** 新建档案尚未产生 `.research-rep` 目录，待任意成员插件写入首条证据记录后该告警即自动消除。

## 生态与互操作

属于 PerryLink DeepSeek Harness 插件家族。完整插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可发布，安全策略见 [SECURITY.md](SECURITY.md)。

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
