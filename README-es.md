# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · 12 bundled research plugins + `research_doctor`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **956** (2026-12-19 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-research-pack); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

## Descripción general

`dsh-research-pack` es el paquete de un solo comando para la familia de complementos de investigación PerryLink para DeepSeek Harness. Instala y monta doce complementos de evidencia, verificación, revisión sistemática e informes bajo un único árbol de dependencias y `cordis.patch.yml`, y añade `research_doctor`: una comprobación de salud de solo lectura para el almacén `.research-rep`, los servicios montados, los diarios y el último registro sellado.

## Inicio rápido

Instala el paquete completo en un solo comando:

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

Luego pide al agente que ejecute `research_doctor`. Un perfil saludable informa `research_doctor: ok`, ambos servicios `researchEvidence` y `researchReport` activos y el último registro como `(sealed)`.

## Capacidades principales

- **Paquete de 12 complementos en un comando**: Monta `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger` y `dsh-statcheck` como una sola capa coordinada sin duplicar sus implementaciones.
- **Diagnóstico de almacén de solo lectura (`research_doctor`)**: Verifica el montaje de `ctx.researchEvidence` y `ctx.researchReport`, inspecciona los seis diarios REP JSONL (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`) en busca de existencia, bytes, recuentos de líneas y filas malformadas, y resume los archivos sellados `records/*.rep.json`.
- **Sugerencias prácticas de remediación**: Devuelve `hints[]` estructurados que señalan raíces de almacén ausentes, registros sin sellar, diarios malformados o servicios no montados.

## Cómo funciona

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

Un único `dsh plugin add` instala el parche del paquete que contiene doce filas de complementos miembro más la fila `research_doctor`. En tiempo de ejecución, los complementos miembro montan `researchEvidence`, `researchReport` y sus herramientas de dominio, mientras `research_doctor` realiza una inspección de solo lectura de `.research-rep` e informa del estado de salud y las sugerencias.

## Comandos, herramientas e interfaz

- `research_doctor` — Inspecciona los servicios montados, los seis diarios REP JSONL y los registros sellados en `.research-rep` (acepta una sobrescritura opcional `root` por llamada).
- Las herramientas de los complementos miembro siguen registradas por sus respectivos paquetes; consulta [docs/configuration.md](docs/configuration.md) para ver la lista completa de 12 complementos.

## Configuración

Opciones clave: `enabled` (`true` — establecer `false` desactiva únicamente `research_doctor`), `root` (`".research-rep"`) y `maxScanBytes` (`16777216`). Los detalles completos de configuración y campos de comprobación están en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Doctor estrictamente de solo lectura**: `research_doctor` nunca crea, repara, reescribe ni elimina archivos o diarios REP; los diarios malformados se informan como `error`, mientras que una raíz de almacén ausente se informa como `warn`.
- **Cero telemetría y cero red**: El doctor del paquete lee únicamente archivos locales y `ctx.get`.
- **Restricción del preajuste Chat**: DSH `0.4.0-rc.1` limita el preajuste Chat integrado a `web_search` y `web_fetch`, por lo que las herramientas de nivel de host del paquete se ofrecen en sesiones Standard en lugar de sesiones Chat.

## Compatibilidad

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verificado en `dsh-v0.4.0-rc.1`).
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (solo ESM).
- **Peers**: `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensiones y uso avanzado

- **Identidad del paquete**: `dsh-research-pack` sucede a nombres npm obsoletos anteriores (`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`). Se mantiene un espejo auxiliar de sincronización en [PerryLink/dsh-research-hub](https://github.com/PerryLink/dsh-research-hub).
- **Preajuste de investigación acotado**: Para un perfil opcional de investigación sectorial, aplica `presets/industry-research.patch.yml` de `dsh-industry-research` mediante `--patch`.

## Preguntas frecuentes

- **¿Corrige `research_doctor` automáticamente los diarios JSONL malformados?** No. Es estrictamente de solo lectura e informa las líneas malformadas con sugerencias de remediación para que puedas auditar y reparar de forma segura.
- **¿Por qué `research_doctor` informa `warn` en un perfil recién creado?** Un perfil nuevo todavía no tiene un directorio `.research-rep`; en cuanto cualquier complemento miembro escriba su primer registro de evidencia, la advertencia desaparece.

## Ecosistema e interoperabilidad

Parte de la familia de complementos PerryLink para DeepSeek Harness. Explora el catálogo completo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm run check
```

Licenciado bajo [Apache-2.0](LICENSE). Política de seguridad en [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
