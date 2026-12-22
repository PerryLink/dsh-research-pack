# Configuration & Bundle Reference (`dsh-research-pack`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to disable mounting `research_doctor` (member bundle rows remain active). |
| `root` | `string` | `.research-rep` | REP store directory inspected read-only by `research_doctor`, resolved against the harness working directory. |
| `maxScanBytes` | `number` | `16777216` | Per-journal/file scan byte cap (16 MiB); larger files are counted without full parsing. |

`research_doctor` also accepts a per-call `root` override.

## Bundled Member Plugins (12)

1. `dsh-research-core`
2. `dsh-claim-verify`
3. `dsh-cite-verify`
4. `dsh-doc-anchor`
5. `dsh-library`
6. `dsh-manuscript-check`
7. `dsh-meta-analysis`
8. `dsh-repro-audit`
9. `dsh-research-report`
10. `dsh-retraction-watch`
11. `dsh-sr-ledger`
12. `dsh-statcheck`

## `research_doctor` Checks

| Field | Meaning |
|---|---|
| `services.researchEvidence` | Whether `ctx.researchEvidence` from `dsh-research-core` is mounted. |
| `services.researchReport` | Whether `ctx.researchReport` from `dsh-research-report` is mounted. |
| `journals[]` | Status (`exists`, `bytes`, `lines`, `malformed`) for `snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, and `audits` JSONL logs. |
| `records` | Count of sealed `records/*.rep.json` files, malformed count, and latest record summary. |
| `hints[]` | Actionable remediation hints (missing root, no record, unsealed record, malformed journal, missing service). |
