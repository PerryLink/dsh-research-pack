# Research Suite (`dsh-research-pack`)

> **One-command bundle mounting twelve core DSH research plugins plus the read-only `research_doctor` store health check.**

![dsh-research-pack plugins card](assets/dsh-research-suite-plugins-card-2026-12-13.png)

## Why It Matters

Installing and wiring a dozen research plugins individually is repetitive and error-prone. `dsh-research-pack` bundles twelve evidence, verification, systematic-review, and verifiable-reporting plugins under one coordinated dependency tree and `cordis.patch.yml`, adding `research_doctor` for instant read-only diagnostics of `.research-rep`.

## Bundled Plugins (12)

- **Core & Reporting**: `dsh-research-core`, `dsh-research-report`, `dsh-library`
- **Verification**: `dsh-cite-verify`, `dsh-claim-verify`, `dsh-doc-anchor`, `dsh-statcheck`, `dsh-retraction-watch`
- **Review & Audit**: `dsh-sr-ledger`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-manuscript-check`

## Workflow & Diagnostics

![dsh-research-pack workflow](assets/dsh-research-suite-flow-v5-light.svg)

- **Install in one command**: `dsh plugin --profile <name> add dsh-research-pack`
- **Try first**: Run `research_doctor` in a Standard / PTC session to inspect `ctx.researchEvidence`, `ctx.researchReport`, all six REP JSONL journals, and the latest sealed record.
- **Configuration**: Supports `enabled` (`true`), `root` (`".research-rep"`), and `maxScanBytes` (`16777216`).

## Security & Permissions

- `research_doctor` is strictly read-only and never creates, modifies, or deletes REP files or journals.
- Zero telemetry and zero outbound network calls — reads local files and `ctx.get` only.
- Declared capabilities: `tools:register` · License: `Apache-2.0`.
