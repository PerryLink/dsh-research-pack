# dsh-research-pack

[![npm version](https://img.shields.io/npm/v/dsh-research-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-research-pack)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-research-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-research-pack?ref=badge)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

**One-command research suite for DeepSeek Harness: installs the core evidence, verification, systematic-review and report plugins as one bundle layer, and adds a research_doctor health check for the REP store.**

<!-- automd:compat -->
> Compatibility: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0`
<!-- /automd:compat -->

> Community plugin maintained by PerryLink (not affiliated with DeepSeek).

## Quick Start

1. Install in your DSH profile:

```bash
dsh plugin --profile <name> add dsh-research-pack
```

2. Verify the plugin is mounted:

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A4 'perrylink-research-suite'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'perrylink-research-suite' -Context 0,4
```

3. Uninstall anytime:

```bash
dsh plugin --profile <name> remove dsh-research-pack
```

### Try this first after install

> Use dsh-research-pack to run a quick dry-run check on my current workspace and summarize the results.

### Install from DSH Desktop Marketplace

Browse all PerryLink plugins inside DSH Desktop: **Marketplace -> Sources -> Add Source -> paste** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **-> Select**. Installation still goes through npm identity verification and your confirmation.

## Capabilities

- **Declared Capabilities**: `tools:register`
- **DSH 0.4.0-rc.1 Ready**: Uses Cordis 4.x lifecycle management, cancellation propagation, and strict schema validation.

## Permissions & Security Boundary

- **Declared Capabilities**: `tools:register`
- **Local-First Execution**: Runs inside your local DeepSeek Harness runtime with zero telemetry sent to PerryLink.
- **Compatibility**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `>=24.9.0 <25 || >=26.13.1`.

## Development & License

```bash
pnpm install
pnpm test
```

Released under the Apache-2.0 License.
