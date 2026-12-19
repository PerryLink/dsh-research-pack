<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-hero-en-light.webp" width="100%" alt="dsh-research-suite: doce plugins de investigación montados como un solo bundle, con research_doctor informando status ok — researchEvidence y researchReport en on, evidence.jsonl 1 línea y 0 malformed, el último ok.rep.json sellado">
</picture>

# dsh-research-pack

**Un solo comando para la familia de investigación — más un doctor que te dice si el almacén de evidencias está sano.**

*Instala los doce plugins de evidencias, verificación, revisión sistemática e informes como una única capa bundle — el paquete es `dsh-research-pack` — y monta `research_doctor`: una comprobación de solo lectura de la raíz REP, los servicios montados, cada journal y el último registro sellado.*

[English](README.md) · [简体中文](README-zh.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## Por qué un bundle

La familia de investigación está deliberadamente separada en paquetes: `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-check`, `dsh-statcheck`, `dsh-retraction-watch`, `dsh-repro-audit`, `dsh-sr-ledger`, `dsh-meta-analysis`, `dsh-manuscript-check`, `dsh-research-report` y `dsh-library`. Eso es bueno para componer y malo para empezar: un perfil nuevo necesita doce instalaciones y una forma de saber si las filas se montaron de verdad.

Este paquete es el **bundle** de ese conjunto. Un solo árbol de dependencias, un solo `cordis.patch.yml`, una sola fila `research_doctor`. No reimplementa ninguna herramienta.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-flow-v5-light.svg" width="100%" alt="dsh-research-suite estructura: una llamada a dsh plugin add instala un bundle patch con doce filas de dependencias y la fila del doctor, las filas montan researchEvidence, researchReport y una herramienta, y research_doctor inspecciona el almacén .research-rep en solo lectura y devuelve un status con hints">
</picture>

*Estructura: instalar → montar → inspeccionar; `research_doctor` es la única herramienta que añade este paquete y nunca repara. Las etiquetas del diagrama son los nombres reales de servicios, archivos de journal y claves de configuración, así que la misma imagen sirve para los cinco idiomas.*

## Instalación

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-check|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

**Identidad npm.** El paquete ahora es `dsh-research-pack`. Los nombres anteriores de npm `dsh-research-suite-plugin` (latest `0.1.8`), `@perrylink/dsh-research-suite` (latest `0.1.18`) y `perrylink-dsh-research-suite` (latest `0.1.22`) están obsoletos en favor de este nombre. El repositorio de GitHub ahora es `PerryLink/dsh-research-pack`; las URL anteriores redirigen automáticamente. La compilación histórica `v0.1.16` sigue disponible como GitHub Release `v0.1.16`.
**Espejo de sincronización auxiliar.** <https://github.com/PerryLink/dsh-research-hub> refleja automáticamente este repositorio; su metapaquete npm `dsh-research-hub` depende de `dsh-research-pack`.

Luego pídele al agente:

```text
Run research_doctor.
```

Un perfil sano informa `research_doctor: ok`, ambos servicios en `on` y el último registro como `(sealed)`.

## Qué comprueba `research_doctor`

![dsh-research-suite suite de pruebas: la mockup ilustrativo (salida real renderizada) de vitest en este checkout — 9 pruebas entre el contrato del paquete, el montaje, research_doctor y la inspección del REP — seguida de la puerta verify:package que informa 12 filas de dependencias](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-demo.gif)

*Animado: la salida real de `pnpm exec vitest run` el 2026-11-21 (3 archivos de prueba, 9 pruebas), y después `pnpm run verify:package`. El bundle no tiene CLI propia, así que el contrato del doctor y la puerta del paquete son la ejecución; los marcadores de aprobado y los tiempos se omiten.*

**Captura real de la interfaz web de DSH** (capturada el 2026-12-13 con `dsh web` tras instalar este paquete en un `DSH_HOME` aislado mediante `dsh plugin --profile web add`: la página de detalle del plugin en Plugins → Installed, con el nombre, la versión y el estado de los componentes `13 total · 13 running`):

![captura real de la interfaz web de DSH para dsh-research-suite: la página de detalle del plugin en Plugins → Installed, con el nombre Research Suite, la versión v0.1.16 y el estado de los componentes 13 total · 13 running](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

*Esta imagen es una captura real de la interfaz web de DSH, no un render; las imágenes anteriores siguen siendo mockups ilustrativos.*

| Comprobación | Significado |
|---|---|
| `services.researchEvidence` | `ctx.researchEvidence` está montado (core activo) |
| `services.researchReport` | `ctx.researchReport` está montado (`dsh-research-report` activo) |
| `journals[]` | `snapshots/evidence/evidence-checks/claims/verdicts/audits.jsonl`: existe, bytes, líneas, malformadas |
| `records` | recuento de `records/*.rep.json` sellados, archivos malformados, y del último registro id/createdAt/evidence/claims/sealed |
| `hints[]` | qué arreglar a continuación (raíz ausente, sin registro, registro sin sellar, journal malformado, servicio ausente) |

Es de **solo lectura**. Nunca repara, borra, edita ni crea un registro. Un journal con líneas malformadas hace que el estado sea `error`, porque cada recuento derivado de él sería poco fiable; un almacén ausente es solo `warn` (un perfil nuevo todavía no tiene registros).

## Tabla de capacidades

| Lo que preguntas | Qué comprueba | Qué no juzga |
|---|---|---|
| ¿Se montan todos los plugins de investigación con una sola instalación? | Instala los doce plugins de investigación como una capa bundle y monta `research_doctor`, que informa los dos servicios montados, `services.researchEvidence` / `services.researchReport` | No reimplementa ninguna herramienta de los miembros ni decide qué plugins debería instalar un proyecto |
| ¿Está sano el almacén de evidencias? | Lee la raíz REP, los seis journals (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`; cada uno con `exists`, `bytes`, `lines`, `malformed`), el número de `records/*.rep.json` sellados y el registro más reciente, y devuelve `hints[]` | No repara, borra, edita ni crea ningún registro: el doctor es de solo lectura y un journal dañado se informa, nunca se reescribe |
| ¿Qué debo corregir después? | `hints[]` indica el siguiente paso: falta la raíz, no hay registro, registro sin sellar, journal dañado, servicio no montado | No juzga el contenido de la investigación ni la calidad de la evidencia, ni sustituye la verificación propia de cada plugin miembro |
| ¿Puedo apuntar el doctor a otro almacén? | La clave de configuración `root`, más una anulación `root` por llamada; `maxScanBytes` fija el límite de escaneo por archivo | Los archivos por encima del límite se cuentan pero no se analizan, y el doctor sigue siendo de solo lectura: no creará la raíz que falta |

## Compatibilidad

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (verificado 2026-12-18); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; los rangos de peers DSH están en `package.json`. |
| Node | `^24.22.3 \|\| >=26.13.1` (probado en `24.22.3`), solo ESM |
| Peers | `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Dependencias de ejecución | los doce plugins de investigación (fijados) |
| Almacén | `.research-rep` (el mismo valor por defecto que `dsh-research-core`) |

### Presets de agente y Chat

DSH 0.3.0-rc.4 limita el preset integrado Chat a `web_search` y `web_fetch` mediante `tool-registry-native`, así que las herramientas que registran las filas de host de este bundle —incluida `research_doctor` y las de los plugins miembros— no se ofrecen en sesiones Chat; llamar a un nombre excluido devuelve `UNKNOWN_TOOL`. Las sesiones Standard sí ven esas herramientas de host, por lo que el suite no necesita un preset propio para Standard. Para una persona de investigación acotada, el preset opcional existente de la familia es `presets/industry-research.patch.yml` de `dsh-industry-research`; aplícalo con `dsh --profile <name> --patch ./node_modules/dsh-industry-research/presets/industry-research.patch.yml`. Este bundle no incluye un preset de investigación unificado: los presets de DSH son listas de plugins autocontenidas sin herencia ni inclusión, así que un preset combinado duplicaría la lista de Standard.

## Configuración

| Clave | Valor por defecto | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta la herramienta doctor (las demás filas se mantienen) |
| `root` | `.research-rep` | raíz REP que lee el doctor, resuelta contra el directorio de trabajo del harness |
| `maxScanBytes` | `16777216` | tope de escaneo por journal/archivo; los archivos mayores se cuentan pero no se analizan |

El doctor también acepta un `root` por llamada.

## Qué no hace este paquete

- **Ninguna herramienta propia más allá del doctor.** Todas las herramientas de evidencias, verificación e informes pertenecen a sus plugins.
- **Ninguna reparación automática.** Un journal malformado se informa, nunca se reescribe.
- **Sin telemetría ni red.** El doctor lee archivos locales y `ctx.get`.
- **Sin instalación oculta.** El bundle es un árbol de dependencias normal; se desinstala como cualquier otro plugin.

## Desarrollo

```sh
pnpm install
pnpm run check:lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm verify:package
```

El lockfile se confirma exactamente como lo escribe `pnpm install --lockfile-only` (dos documentos: el del gestor de paquetes de pnpm y luego el del proyecto), así que una instalación local no lo reescribe. `pnpm run check:lockfile` falla cuando el lockfile se desvía de `package.json` o pierde esa forma.

## Licencia

Apache-2.0. Consulta [LICENSE](LICENSE).

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
