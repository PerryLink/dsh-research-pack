<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-hero-zh-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-hero-zh-light.webp" width="100%" alt="dsh-research-suite 配图：十二个科研插件作为一个 bundle 挂载，research_doctor 报告 status ok——researchEvidence 与 researchReport 均为 on，evidence.jsonl 1 行、0 坏行，最新 ok.rep.json 已密封">
</picture>

# dsh-research-pack

**一条命令装好科研插件族 —— 再加一个体检工具，告诉你证据库是否健康。**

*把十二个证据、核验、系统综述与报告插件作为一个 bundle 层安装（本包即 `dsh-research-pack`），并挂载 `research_doctor`：只读检查 REP 根、已挂载的服务、每个 journal，以及最新一条密封记录。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## 为什么要 bundle

科研族是刻意拆开的独立包：`dsh-research-core`、`dsh-doc-anchor`、`dsh-cite-verify`、`dsh-claim-check`、`dsh-statcheck`、`dsh-retraction-watch`、`dsh-repro-audit`、`dsh-sr-ledger`、`dsh-meta-analysis`、`dsh-manuscript-check`、`dsh-research-report` 与 `dsh-library`。这对组合有利，对上手不利：新 profile 要装十二次，而且装完不知道行有没有真的挂上。

这个包就是那套东西的 **bundle**：一棵依赖树、一个 `cordis.patch.yml`、一行 `research_doctor`。它不重新实现任何工具。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-flow-v5-light.svg" width="100%" alt="dsh-research-suite 结构图：一条 dsh plugin add 安装带十二个依赖行与 doctor 行的 bundle patch，这些行挂载 researchEvidence、researchReport 和一个工具，research_doctor 只读检查 .research-rep 存储并返回 status 与 hints">
</picture>

*结构：安装 → 挂载 → 检查；`research_doctor` 是本包唯一新增的工具，而且从不修复。图内只有真实的服务名、journal 文件名与配置键，五语共用同一张结构图。*

## 安装

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-check|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

**npm 身份。** 当前 npm 包名为 `dsh-research-pack`。更早的 `dsh-research-suite-plugin`（latest `0.1.8`）、`@perrylink/dsh-research-suite`（latest `0.1.18`）与 `perrylink-dsh-research-suite`（latest `0.1.22`）已弃用，请改用当前包名。GitHub 仓库现为 `PerryLink/dsh-research-pack`，更早的仓库链接会自动跳转；历史 `v0.1.16` 构建仍保留为 GitHub Release。
**辅助同步仓。** <https://github.com/PerryLink/dsh-research-hub> 会自动同步本仓库；其 npm 元包 `dsh-research-hub` 依赖 `dsh-research-pack`。

然后对 agent 说：

```text
Run research_doctor.
```

健康的 profile 会报告 `research_doctor: ok`、两个服务都 `on`，最新记录带 `(sealed)`。

## `research_doctor` 检查什么

![dsh-research-suite 测试套件：本检出里 vitest 的真实运行——包契约、挂载、research_doctor 与 REP 检查共 9 项测试——以及报告 12 个依赖行的 verify:package 门禁](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是 2026-11-21 真实运行的 `pnpm exec vitest run` 输出（3 个测试文件、9 个测试），随后是 `pnpm run verify:package`。这个 bundle 没有自己的 CLI，因此 doctor 契约与包门禁就是那次运行；通过标记与耗时已省略。*

**真实 DSH Web UI 截图**（2026-12-13 在隔离的 `DSH_HOME` 中用 `dsh plugin --profile web add` 安装本包后由 `dsh web` 捕获：Plugins → Installed 插件详情页，显示名称、版本与组件状态 `13 total · 13 running`）：

![dsh-research-suite 的真实 DSH Web UI 截图：Plugins → Installed 插件详情页，显示名称 Research Suite、版本 v0.1.16 与组件状态 13 total · 13 running](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

*本图是真实 DSH Web UI 截图，不是渲染图；上方旧图仍标注为 Illustrative mockup 示意渲染。*

| 检查 | 含义 |
|---|---|
| `services.researchEvidence` | `ctx.researchEvidence` 已挂载（core 生效） |
| `services.researchReport` | `ctx.researchReport` 已挂载（`dsh-research-report` 生效） |
| `journals[]` | `snapshots/evidence/evidence-checks/claims/verdicts/audits.jsonl`：是否存在、字节数、行数、坏行数 |
| `records` | 密封的 `records/*.rep.json` 数量、坏文件数、最新记录的 id/createdAt/evidence/claims/sealed |
| `hints[]` | 下一步该修什么（没有根、没有记录、记录未密封、journal 坏行、服务缺失） |

它是**只读**的：不修复、不删除、不改写、不创建记录。journal 有坏行时状态是 `error`，因为由它推导出的每个计数都不可信；根不存在只是 `warn`（新 profile 本来就没有记录）。

## 能力表

| 你会问 | 它检查什么 | 它不判断什么 |
|---|---|---|
| 装一次就能把科研插件都挂上吗？ | 把十二个科研插件作为一个 bundle 层一次装齐，并挂载 `research_doctor`：报告 `services.researchEvidence` / `services.researchReport` 这两个服务是否已挂载 | 不重新实现成员插件的任何工具，也不替你决定某个项目该装哪些插件 |
| 证据库健康吗？ | 读取 REP 根、全部六个 journal（`snapshots`、`evidence`、`evidence-checks`、`claims`、`verdicts`、`audits`；各自记是否存在、字节数、行数、坏行数）、已封存 `records/*.rep.json` 的数量与最新一条，并给出 `hints[]` | 不修复、不删除、不编辑、不新建任何记录：doctor 是只读的，坏掉的 journal 只报告、绝不重写 |
| 下一步该修什么？ | `hints[]` 指出下一步：缺根目录、没有记录、记录未封存、journal 损坏、服务未挂载 | 不判断研究内容与证据本身的质量，也不替代成员插件各自的核验 |
| 能把 doctor 指向别的证据库吗？ | `root` 配置键，以及单次调用的 `root` 覆盖；`maxScanBytes` 限制单文件扫描大小 | 超出上限的文件只计数、不解析；doctor 仍是只读的，不会替你创建缺失的根目录 |

## 兼容性

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4`（最近核验 2026-12-18）；`engines.dsh`：`>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`；DSH peer 包范围见 `package.json`。 |
| Node | `^24.22.3 \|\| >=26.13.1`（实测 `24.22.3`），仅 ESM |
| Peers | `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| 运行时依赖 | 十二个科研插件（固定版本） |
| 存储 | `.research-rep`（与 `dsh-research-core` 默认一致） |

### Agent 预设与 Chat

DSH 0.3.0-rc.4 通过 `tool-registry-native` 把内置 Chat 预设的工具限制为 `web_search` 和 `web_fetch`，因此本 bundle 宿主行注册的工具（包括 `research_doctor` 以及成员插件的工具）不会在 Chat 会话中出现；调用被排除的工具名会返回 `UNKNOWN_TOOL`。Standard 会话可以使用这些宿主层工具，所以本套件在 Standard 下不需要自己的预设。需要限定研究人设时，家族现有的可选预设是 `dsh-industry-research` 的 `presets/industry-research.patch.yml`，可用 `dsh --profile <name> --patch ./node_modules/dsh-industry-research/presets/industry-research.patch.yml` 启用。本 bundle 不提供统一的 research 预设：DSH 预设是自包含的插件列表，没有继承或 include 机制，合并预设就必须复制 Standard 列表。

## 配置

| 键 | 默认 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 不挂载 doctor 工具（其他行不变） |
| `root` | `.research-rep` | doctor 读取的 REP 根，相对 harness 工作目录解析 |
| `maxScanBytes` | `16777216` | 单文件扫描上限；更大的文件只计数、不解析 |

doctor 也接受单次调用的 `root` 覆盖。

## 它不做什么

- **除了 doctor 没有自己的工具。** 证据、核验、报告工具都属于各自的插件。
- **不自动修复。** journal 坏了只报告，不重写。
- **不联网、不埋点。** doctor 只读本地文件与 `ctx.get`。
- **不偷偷安装。** bundle 就是普通的包依赖树，按普通插件卸载即可。

## 开发

```sh
pnpm install
pnpm run check:lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm verify:package
```

锁文件按 `pnpm install --lockfile-only` 的原样提交（两段：pnpm 自身的管理文档 + 项目文档），本地 `pnpm install` 不会改写它；`pnpm run check:lockfile` 在它与 `package.json` 不一致或丢失该形式时失败。

## 许可

Apache-2.0，见 [LICENSE](LICENSE)。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
