<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-hero-en-light.webp" width="100%" alt="dsh-research-suite: twelve research plugins mounted as one bundle, with research_doctor reporting status ok — researchEvidence and researchReport on, evidence.jsonl 1 line and 0 malformed, latest ok.rep.json sealed">
</picture>

# dsh-research-pack

**One command for the research family — plus a doctor that tells you whether the evidence store is healthy.**

*Installs the twelve evidence, verification, systematic-review and report plugins as one bundle layer — the package is `dsh-research-pack` — and mounts `research_doctor`: a read-only check of the REP root, the mounted services, every journal and the latest sealed record.*

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

English · [简体中文](README-zh.md)

---

## Why a bundle

The research family is deliberately separate packages: `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-check`, `dsh-statcheck`, `dsh-retraction-watch`, `dsh-repro-audit`, `dsh-sr-ledger`, `dsh-meta-analysis`, `dsh-manuscript-check`, `dsh-research-report` and `dsh-library`. That is good for composition and bad for onboarding: a new profile needs twelve installs and a way to tell whether the rows actually mounted.

This package is the **bundle** for that set. One dependency tree, one `cordis.patch.yml`, one `research_doctor` row. It does not re-implement any tool.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-flow-v5-light.svg" width="100%" alt="dsh-research-suite structure: one dsh plugin add call installs a bundle patch with twelve dependency rows and the doctor row, the rows mount researchEvidence, researchReport and one tool, and research_doctor inspects the .research-rep store read-only and returns a status with hints">
</picture>

*Structure: install → mount → inspect; `research_doctor` is the only tool this package adds, and it never repairs. The token labels inside the diagram are the real service names, journal files and config keys, so the same picture serves all five languages.*

## Install

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-check|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

**npm identity.** The package is now `dsh-research-pack`. Earlier npm names `dsh-research-suite-plugin` (latest `0.1.8`), `@perrylink/dsh-research-suite` (latest `0.1.18`) and `perrylink-dsh-research-suite` (latest `0.1.22`) are deprecated in favor of this name. The GitHub repository is now `PerryLink/dsh-research-pack`; earlier repository URLs redirect automatically. The historical `v0.1.16` build remains available as GitHub Release `v0.1.16`.
**Auxiliary sync mirror.** <https://github.com/PerryLink/dsh-research-hub> mirrors this repository automatically; its npm meta package `dsh-research-hub` depends on `dsh-research-pack`.

Then ask the agent:

```text
Run research_doctor.
```

A healthy profile reports `research_doctor: ok`, both services `on`, and the latest record as `(sealed)`.

## What `research_doctor` checks

![dsh-research-suite test suite: the real vitest run in this checkout — 9 tests across the package contract, the mount, research_doctor and REP inspection — followed by the verify:package gate reporting 12 dependency rows](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: the real `pnpm exec vitest run` output on 2026-11-21 (3 test files, 9 tests), then `pnpm run verify:package`. The bundle has no CLI of its own, so the doctor contract and the package gate are the run; pass markers and timings are omitted.*

**Real DSH Web UI screenshot** (captured on 2026-12-13 with `dsh web` after installing this package into an isolated `DSH_HOME` via `dsh plugin --profile web add`: the Plugins → Installed plugin detail page, showing the name, version and component status `13 total · 13 running`):

![dsh-research-suite real DSH Web UI screenshot: the Plugins → Installed plugin detail page showing the name Research Suite, version v0.1.16 and component status 13 total · 13 running](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

*This image is a real DSH Web UI screenshot, not a render; the older images above remain illustrative mockups.*

| Check | Meaning |
|---|---|
| `services.researchEvidence` | `ctx.researchEvidence` is mounted (core active) |
| `services.researchReport` | `ctx.researchReport` is mounted (`dsh-research-report` active) |
| `journals[]` | `snapshots/evidence/evidence-checks/claims/verdicts/audits.jsonl`: exists, bytes, lines, malformed |
| `records` | sealed `records/*.rep.json` count, malformed files, latest record id/createdAt/evidence/claims/sealed |
| `hints[]` | what to fix next (missing root, no record, unsealed record, malformed journal, missing service) |

It is **read-only**. It never repairs, deletes, edits or creates a record. A malformed journal makes the status `error` because every count derived from it would be unreliable; a missing store is only `warn` (a fresh profile has no records yet).

## Capability table

| You ask | What it checks | What it does not judge |
|---|---|---|
| Will all the research plugins mount after one install? | Installs the twelve research plugins as one bundle layer and mounts `research_doctor`, which reports the two mounted services, `services.researchEvidence` / `services.researchReport` | It does not re-implement any member tool, and does not decide which plugins a given project should install |
| Is the evidence store healthy? | Reads the REP root, all six journals (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`; each with `exists`, `bytes`, `lines`, `malformed`), the sealed `records/*.rep.json` count and the latest record, and returns `hints[]` | It does not repair, delete, edit or create any record: the doctor is read-only, and a malformed journal is reported, never rewritten |
| What should I fix next? | `hints[]` names the next step: missing root, no record, unsealed record, malformed journal, missing service | It does not judge the research content or the quality of the evidence, and does not replace each member plugin's own verification |
| Can I point the doctor at another store? | The `root` configuration key, plus a per-call `root` override; `maxScanBytes` caps the per-file scan | Files above the cap are counted but not parsed, and the doctor stays read-only: it will not create the missing root for you |

## Compatibility

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (verified 2026-12-18); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer package ranges are in `package.json`. |
| Node | `^24.22.3 \|\| >=26.13.1` (tested on `24.22.3`), ESM only |
| Peers | `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Runtime dependencies | the twelve research plugins (pinned) |
| Store | `.research-rep` (same default as `dsh-research-core`) |

### Agent presets and Chat

DSH 0.3.0-rc.4 limits the built-in Chat preset to `web_search` and `web_fetch` through `tool-registry-native`, so tools registered by this bundle's host rows — including `research_doctor` and the member plugins' tools — are not offered in Chat sessions; calls to excluded names return `UNKNOWN_TOOL`. Standard sessions see those host-level tools, so the suite needs no preset of its own for Standard. For a scoped research persona, the family's existing opt-in preset is `dsh-industry-research`'s `presets/industry-research.patch.yml`; apply it with `dsh --profile <name> --patch ./node_modules/dsh-industry-research/presets/industry-research.patch.yml`. This bundle does not ship a unified research preset: DSH presets are self-contained plugin lists with no inheritance or include mechanism, so a combined preset would duplicate the Standard list.

## Configuration

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` mounts no doctor tool (the other rows stay) |
| `root` | `.research-rep` | REP root the doctor reads, resolved against the harness working directory |
| `maxScanBytes` | `16777216` | per-journal/file scan cap; larger files are counted but not parsed |

The doctor also accepts a per-call `root` override.

## What this package does not do

- **No tools of its own beyond the doctor.** All evidence/verification/report tools belong to their plugins.
- **No automatic repair.** A malformed journal is reported, never rewritten.
- **No telemetry, no network.** The doctor reads local files and `ctx.get`.
- **No hidden install.** The bundle is a normal package dependency tree; uninstall it like any other plugin.

## Development

```sh
pnpm install
pnpm run check:lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm verify:package
```

The lockfile is committed exactly as `pnpm install --lockfile-only` writes it (two documents: pnpm's own package-manager document, then the project document), so a local install does not rewrite it. `pnpm run check:lockfile` fails when the lockfile drifts from `package.json` or loses that form.

## License

Apache-2.0. See [LICENSE](LICENSE).

## Family & thanks

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** |  |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** |  |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** |  |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
