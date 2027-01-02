# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.1-alpha.1` (PTC default mode & `0.4.0-rc.1`) · Node `^24.22.3 || >=26.13.1` · 12 bundled research plugins + `research_doctor`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**956**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-research-pack)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)


### Try This First

> Run `research_doctor` to check mounted research services, `.research-rep` journals, and the latest sealed record.

## Overview

`dsh-research-pack` is the one-command bundle for the PerryLink DeepSeek Harness research plugin family. It installs and mounts twelve evidence, verification, systematic-review, and reporting plugins under a single dependency tree and `cordis.patch.yml`, and adds `research_doctor` — a read-only health check for the `.research-rep` store, mounted services, journals, and latest sealed record.

## Quick Start

Install the complete bundle in one command:

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

Then try in chat: `Run research_doctor to check mounted research services and .research-rep status`. A healthy profile reports `research_doctor: ok`, both `researchEvidence` and `researchReport` services active, and the latest record as `(sealed)`.

## Core Capabilities

- **One-command 12-plugin bundle**: Mounts `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger`, and `dsh-statcheck` as one coordinated layer without duplicating their implementations.
- **Read-only store diagnostics (`research_doctor`)**: Verifies `ctx.researchEvidence` and `ctx.researchReport` mounts, inspects all six REP JSONL journals (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`) for existence, bytes, line counts, and malformed rows, and summarizes sealed `records/*.rep.json` files.
- **Actionable remediation hints**: Returns structured `hints[]` pinpointing missing store roots, unsealed records, malformed journals, or unmounted services.

## How It Works

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

A single `dsh plugin add` installs the bundle patch containing twelve member plugin rows plus the `research_doctor` row. At runtime, member plugins mount `researchEvidence`, `researchReport`, and their domain tools, while `research_doctor` performs read-only inspection of `.research-rep` and reports health status and hints.

## Commands, Tools & UI

- `research_doctor` — Inspects mounted services, the six REP JSONL journals, and sealed records in `.research-rep` (accepts an optional per-call `root` override).
- Member plugin tools remain registered by their respective packages; see [docs/configuration.md](docs/configuration.md) for the complete 12-plugin roster.

## Configuration

Key options: `enabled` (`true` — setting `false` disables only `research_doctor`), `root` (`".research-rep"`), and `maxScanBytes` (`16777216`). Full configuration and check-field details are in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Strictly read-only doctor**: `research_doctor` never creates, repairs, rewrites, or deletes REP files or journals; malformed journals are reported as `error`, while an absent store root is reported as `warn`.
- **Zero telemetry and zero network**: The bundle doctor reads only local files and `ctx.get`.
- **Chat preset restriction**: DSH `0.4.0-rc.1` / `0.4.1-alpha.1` limits the built-in Chat preset to `web_search` and `web_fetch`, so host-level bundle tools are offered in Standard / PTC sessions rather than Chat sessions.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verified on `dsh-v0.4.1-alpha.1` PTC default mode and `dsh-v0.4.0-rc.1`).
- **Node.js**: `^24.22.3 || >=26.13.1` (ESM only).
- **Peers**: `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensions & Advanced Usage

- **Package identity**: `dsh-research-pack` succeeds earlier deprecated npm names (`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`). An auxiliary sync mirror is maintained at [PerryLink/dsh-research-hub](https://github.com/PerryLink/dsh-research-hub).
- **Scoped research preset**: For an opt-in industry-research persona, apply `dsh-industry-research`'s `presets/industry-research.patch.yml` via `--patch`.

## FAQ

- **Does `research_doctor` automatically fix malformed JSONL journals?** No. It is strictly read-only and reports malformed lines with remediation hints so you can audit and repair safely.
- **Why does `research_doctor` report `warn` on a brand-new profile?** A fresh profile has no `.research-rep` directory yet; once any member plugin writes its first evidence record, the warning clears.

## Ecosystem & Interoperability

Part of the PerryLink DeepSeek Harness plugin family. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
pnpm run check
```

Licensed under [Apache-2.0](LICENSE). Security policy in [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
