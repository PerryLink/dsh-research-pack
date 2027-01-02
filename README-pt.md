# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · 12 bundled research plugins + `research_doctor`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **956** (2026-12-19 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-research-pack); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

## Visão geral

`dsh-research-pack` é o pacote de comando único para a família de plugins de pesquisa PerryLink para DeepSeek Harness. Ele instala e monta doze plugins de evidência, verificação, revisão sistemática e relatórios sob uma única árvore de dependências e `cordis.patch.yml`, e adiciona `research_doctor` — uma verificação de integridade somente leitura para o armazenamento `.research-rep`, serviços montados, diários e último registro selado.

## Início rápido

Instale o pacote completo em um único comando:

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

Em seguida, peça ao agente para executar `research_doctor`. Um perfil saudável relata `research_doctor: ok`, ambos os serviços `researchEvidence` e `researchReport` ativos e o registro mais recente como `(sealed)`.

## Recursos principais

- **Pacote de 12 plugins em um comando**: Monta `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger` e `dsh-statcheck` como uma única camada coordenada sem duplicar suas implementações.
- **Diagnóstico de armazenamento somente leitura (`research_doctor`)**: Verifica a montagem de `ctx.researchEvidence` e `ctx.researchReport`, inspeciona todos os seis diários REP JSONL (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`) quanto a existência, bytes, contagens de linhas e linhas malformadas, e resume arquivos selados `records/*.rep.json`.
- **Dicas práticas de remediação**: Retorna `hints[]` estruturados apontando raízes de armazenamento ausentes, registros não selados, diários malformados ou serviços não montados.

## Como funciona

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

Um único `dsh plugin add` instala o patch do pacote contendo doze linhas de plugins membros mais a linha `research_doctor`. Em tempo de execução, os plugins membros montam `researchEvidence`, `researchReport` e suas ferramentas de domínio, enquanto `research_doctor` realiza inspeção somente leitura de `.research-rep` e relata status de integridade e dicas.

## Comandos, ferramentas e interface

- `research_doctor` — Inspeciona serviços montados, os seis diários REP JSONL e registros selados em `.research-rep` (aceita substituição opcional `root` por chamada).
- As ferramentas dos plugins membros continuam registradas por seus respectivos pacotes; consulte [docs/configuration.md](docs/configuration.md) para a lista completa de 12 plugins.

## Configuração

Opções principais: `enabled` (`true` — definir `false` desativa apenas `research_doctor`), `root` (`".research-rep"`) e `maxScanBytes` (`16777216`). Detalhes completos de configuração e campos de verificação estão em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Verificador estritamente somente leitura**: `research_doctor` nunca cria, repara, reescreve ou exclui arquivos ou diários REP; diários malformados são relatados como `error`, enquanto uma raiz de armazenamento ausente é relatada como `warn`.
- **Zero telemetria e zero rede**: O verificador do pacote lê apenas arquivos locais e `ctx.get`.
- **Restrição do preset Chat**: O DSH `0.4.0-rc.1` limita o preset Chat integrado a `web_search` e `web_fetch`, portanto ferramentas de nível de host do pacote são oferecidas em sessões Standard em vez de sessões Chat.

## Compatibilidade

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (verificado em `dsh-v0.4.0-rc.1`).
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (somente ESM).
- **Peers**: `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensões e uso avançado

- **Identidade do pacote**: `dsh-research-pack` sucede nomes npm descontinuados anteriores (`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`). Um espelho auxiliar de sincronização é mantido em [PerryLink/dsh-research-hub](https://github.com/PerryLink/dsh-research-hub).
- **Preset de pesquisa dedicado**: Para uma persona opcional de pesquisa setorial, aplique `presets/industry-research.patch.yml` de `dsh-industry-research` via `--patch`.

## Perguntas frequentes

- **O `research_doctor` corrige automaticamente diários JSONL malformados?** Não. Ele é estritamente somente leitura e relata linhas malformadas com dicas de remediação para que você possa auditar e reparar com segurança.
- **Por que `research_doctor` relata `warn` em um perfil recém-criado?** Um perfil novo ainda não tem um diretório `.research-rep`; assim que qualquer plugin membro gravar seu primeiro registro de evidência, o aviso desaparece.

## Ecossistema e interoperabilidade

Parte da família de plugins PerryLink para DeepSeek Harness. Navegue pelo catálogo completo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm run check
```

Licenciado sob [Apache-2.0](LICENSE). Política de segurança em [SECURITY.md](SECURITY.md).

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
