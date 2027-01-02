# Changelog

## [Unreleased]

## [0.1.32] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.31] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.30] - 2026-12-25

- Refresh the 12 bundled research plugins to their DSH 0.4.0-alpha.1 T-line releases: dsh-claim-verify 0.1.25, dsh-research-core 0.1.22, dsh-cite-verify 0.2.19, dsh-doc-anchor 0.2.30, dsh-library 0.4.13, dsh-manuscript-check 0.1.19, dsh-meta-analysis 0.1.21, dsh-repro-audit 0.1.21, dsh-research-report 0.5.8, dsh-retraction-watch 0.1.18, dsh-sr-ledger 0.2.18, dsh-statcheck 0.1.18; refresh the lockfile and minimumReleaseAgeExclude entries.

## [0.1.29] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.28] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.27] - 2026-12-22

- Migrate dependencies from scoped `@perrylink/dsh-research-core` / `@perrylink/dsh-claim-check` to bare `dsh-research-core` / `dsh-claim-verify`; update pinned dependency versions and lockfile.

## [0.1.26] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.25] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.24] - 2026-12-19

- **Trusted Publishing verification release**: version/doc-only bump to verify the new Trusted Publisher configuration for `dsh-research-pack`; no runtime/API change. Successor to 0.1.23 (token bootstrap).

## [0.1.23] - 2026-12-19

- **Rename to dsh-research-pack**: npm package renamed from `perrylink-dsh-research-suite` to `dsh-research-pack`; GitHub repository renamed from `PerryLink/perrylink-dsh-research-suite` to `PerryLink/dsh-research-pack` (previous URLs redirect). Earlier npm names `dsh-research-suite-plugin`, `@perrylink/dsh-research-suite` and `perrylink-dsh-research-suite` are deprecated. Added the auxiliary sync mirror `PerryLink/dsh-research-hub` and its npm meta package `dsh-research-hub`. No runtime/API change. This first-pack release is token-bootstrap; subsequent releases use Trusted Publishing.

## [0.1.22] - 2026-12-19

- **npm/GitHub rename**: npm package renamed from `@perrylink/dsh-research-suite` to `perrylink-dsh-research-suite`; GitHub repository renamed from `PerryLink/dsh-research-suite` to `PerryLink/perrylink-dsh-research-suite` (old GitHub URLs redirect). Earlier npm names `dsh-research-suite-plugin` and `@perrylink/dsh-research-suite` are deprecated; historical releases remain. No runtime/API change. This first new-name release is token-bootstrap; subsequent releases use Trusted Publishing.

## [0.1.21] - 2026-12-19

- **Trusted Publishing 验证发布（修复版本载体）**：将 `src/version.ts` 的 VERSION 常量从 `0.1.18` 同步为 `0.1.21`（与 package.json/README 一致）；0.1.19/0.1.20 验证构建因该常量未同步导致 Gate 失败、未发布 npm；其余无代码/依赖变化。

## [0.1.20] - 2026-12-19

- **修复版本载体并重试 Trusted Publishing 验证发布**：同步 `src/version.ts` 的 VERSION 常量到 0.1.20（上一验证版 0.1.19 因 VERSION 常量与 package.json 不一致导致 Gate 失败、未发布 npm）；其余无代码/依赖变化。

## [0.1.19] - 2026-12-19

- **Trusted Publishing verification release**: 本版仅版本号/文档更新，无代码或依赖变更；用于验证 npm Trusted Publisher（OIDC）配置生效并生成 provenance。

## [0.1.18] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.17] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.
- Docs: package identity and install notes in all five READMEs now reflect the current npm publication of `@perrylink/dsh-research-suite`; the historical `0.1.16` GitHub Release is kept. No code/API change.

## [0.1.16] - 2026-12-13

### Changed

- Images: add a **real DSH Web UI screenshot** of the installed plugin — the Plugins → Installed detail page captured from an isolated `DSH_HOME` (`dsh plugin --profile web add`, then `dsh web`), showing the name, version and the `13 total · 13 running` component status. All five READMEs link `docs/assets/dsh-research-suite-plugins-card-2026-12-13.png`; the existing test-run image keeps its illustrative-mockup label. `capture.json` and `screenshots.json` record the real capture (command, selectors, assertions, SHA-256). No code/API change.

## [0.1.15] - 2026-12-13

### Changed

- README: add a capability table (`## 能力表` / `## Capability table` / `## Tabla de capacidades` / `## Tabela de capacidades` / `## क्षमता तालिका`) in all five languages — one-install mounting of the twelve research plugins, the `research_doctor` store checks, the `hints[]` next steps and the `root` / `maxScanBytes` configuration, each with what the bundle does not do. The duplicated Hindi compatibility block left by the previous docs commit is also folded into the canonical section so all five READMEs carry the same section count. No code/API change.

## [0.1.14] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.13] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.12] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.11] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.10] - 2026-12-12

- Compatibility: the bundle patch now mounts the current package name `@perrylink/dsh-research-suite`; the old `dsh-research-suite-plugin` specifier stopped resolving after the rename (found by a real profile activation smoke).


## [0.1.9] - 2026-12-12

- Release line advances 0.1.2 -> 0.1.9: the repository already carries git tags v0.1.0-v0.1.8 for the earlier dsh-research-suite-plugin identity, so reusing v0.1.2 would collide with an existing tag. This compatibility release moves past the historical tag set without moving or deleting any tag.


## [0.1.2] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.1] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-11-10

### Added

- `dsh-research-suite-plugin`: one bundle layer for `dsh-research-core`,
  `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-check`, `dsh-statcheck`,
  `dsh-retraction-watch`, `dsh-repro-audit`, `dsh-sr-ledger`,
  `dsh-meta-analysis`, `dsh-manuscript-check`, `dsh-research-report` and
  `dsh-library`.
- `research_doctor`: read-only REP inspection (root, mounted services, journal
  line/malformed counts, sealed-record count and latest record, actionable
  hints). It never repairs or writes.
