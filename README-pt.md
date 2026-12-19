<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-hero-en-light.webp" width="100%" alt="dsh-research-suite: doze plugins de pesquisa montados como um único bundle, com o research_doctor relatando status ok — researchEvidence e researchReport em on, evidence.jsonl 1 linha e 0 malformed, o último ok.rep.json selado">
</picture>

# dsh-research-pack

**Um único comando para a família de pesquisa — mais um doctor que diz se o armazenamento de evidências está saudável.**

*Instala os doze plugins de evidências, verificação, revisão sistemática e relatórios como uma única camada bundle — o pacote é `dsh-research-pack` — e monta o `research_doctor`: uma verificação somente leitura da raiz REP, dos serviços montados, de cada journal e do último registro selado.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## Por que um bundle

A família de pesquisa é deliberadamente dividida em pacotes separados: `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-check`, `dsh-statcheck`, `dsh-retraction-watch`, `dsh-repro-audit`, `dsh-sr-ledger`, `dsh-meta-analysis`, `dsh-manuscript-check`, `dsh-research-report` e `dsh-library`. Isso é bom para compor e ruim para começar: um perfil novo precisa de doze instalações e de uma forma de saber se as linhas realmente montaram.

Este pacote é o **bundle** desse conjunto. Uma única árvore de dependências, um único `cordis.patch.yml`, uma única linha `research_doctor`. Ele não reimplementa nenhuma ferramenta.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-flow-v5-light.svg" width="100%" alt="dsh-research-suite estrutura: uma chamada dsh plugin add instala um bundle patch com doze linhas de dependência e a linha do doctor, as linhas montam researchEvidence, researchReport e uma ferramenta, e o research_doctor inspeciona o armazenamento .research-rep em somente leitura e devolve um status com hints">
</picture>

*Estrutura: instalar → montar → inspecionar; o `research_doctor` é a única ferramenta que este pacote adiciona e ele nunca repara. Os rótulos do diagrama são os nomes reais de serviços, arquivos de journal e chaves de configuração, então a mesma imagem serve aos cinco idiomas.*

## Instalação

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-check|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

**Identidade npm.** O pacote agora é `dsh-research-pack`. Os nomes anteriores no npm `dsh-research-suite-plugin` (latest `0.1.8`), `@perrylink/dsh-research-suite` (latest `0.1.18`) e `perrylink-dsh-research-suite` (latest `0.1.22`) estão obsoletos em favor deste nome. O repositório do GitHub agora é `PerryLink/dsh-research-pack`; URLs antigas redirecionam automaticamente. A build histórica `v0.1.16` continua disponível como GitHub Release `v0.1.16`.
**Espelho de sincronização auxiliar.** <https://github.com/PerryLink/dsh-research-hub> espelha automaticamente este repositório; seu metapacote npm `dsh-research-hub` depende de `dsh-research-pack`.

Depois peça ao agente:

```text
Run research_doctor.
```

Um perfil saudável relata `research_doctor: ok`, ambos os serviços em `on` e o último registro como `(sealed)`.

## O que o `research_doctor` verifica

![suíte de testes do dsh-research-suite: a mockup ilustrativo (saída real renderizada) do vitest neste checkout — 9 testes entre o contrato do pacote, a montagem, o research_doctor e a inspeção do REP — seguida do portão verify:package informando 12 linhas de dependências](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-demo.gif)

*Animado: a saída real de `pnpm exec vitest run` em 2026-11-21 (3 arquivos de teste, 9 testes) e depois `pnpm run verify:package`. O bundle não tem CLI própria, então o contrato do doctor e o portão do pacote são a execução; marcadores de aprovação e tempos foram omitidos.*

**Captura real da interface web do DSH** (capturada em 2026-12-13 com `dsh web` após instalar este pacote em um `DSH_HOME` isolado via `dsh plugin --profile web add`: a página de detalhes do plugin em Plugins → Installed, com o nome, a versão e o estado dos componentes `13 total · 13 running`):

![captura real da interface web do DSH para dsh-research-suite: a página de detalhes do plugin em Plugins → Installed, com o nome Research Suite, a versão v0.1.16 e o estado dos componentes 13 total · 13 running](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

*Esta imagem é uma captura real da interface web do DSH, não um render; as imagens anteriores continuam sendo mockups ilustrativos.*

| Verificação | Significado |
|---|---|
| `services.researchEvidence` | `ctx.researchEvidence` está montado (core ativo) |
| `services.researchReport` | `ctx.researchReport` está montado (`dsh-research-report` ativo) |
| `journals[]` | `snapshots/evidence/evidence-checks/claims/verdicts/audits.jsonl`: existe, bytes, linhas, malformadas |
| `records` | contagem de `records/*.rep.json` selados, arquivos malformados e do último registro id/createdAt/evidence/claims/sealed |
| `hints[]` | o que corrigir em seguida (raiz ausente, sem registro, registro não selado, journal malformado, serviço ausente) |

É **somente leitura**. Nunca repara, apaga, edita ou cria um registro. Um journal com linhas malformadas torna o status `error`, porque toda contagem derivada dele seria não confiável; um armazenamento ausente é apenas `warn` (um perfil novo ainda não tem registros).

## Tabela de capacidades

| O que você pergunta | O que ele verifica | O que ele não julga |
|---|---|---|
| Todos os plugins de pesquisa são montados com uma única instalação? | Instala os doze plugins de pesquisa como uma camada bundle e monta `research_doctor`, que informa os dois serviços montados, `services.researchEvidence` / `services.researchReport` | Não reimplementa nenhuma ferramenta dos membros e não decide quais plugins um projeto deveria instalar |
| O armazenamento de evidências está saudável? | Lê a raiz REP, os seis journals (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`; cada um com `exists`, `bytes`, `lines`, `malformed`), o número de `records/*.rep.json` selados e o registro mais recente, e devolve `hints[]` | Não repara, apaga, edita nem cria nenhum registro: o doctor é somente leitura, e um journal corrompido é relatado, nunca reescrito |
| O que devo corrigir em seguida? | `hints[]` indica o próximo passo: raiz ausente, nenhum registro, registro não selado, journal corrompido, serviço não montado | Não julga o conteúdo da pesquisa nem a qualidade da evidência, e não substitui a verificação própria de cada plugin membro |
| Posso apontar o doctor para outro armazenamento? | A chave de configuração `root`, mais uma substituição `root` por chamada; `maxScanBytes` define o limite de varredura por arquivo | Arquivos acima do limite são contados mas não analisados, e o doctor continua somente leitura: não criará a raiz ausente |

## Compatibilidade

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (verificado em 2026-12-18); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; as faixas de peers DSH estão em `package.json`. |
| Node | `^24.22.3 \|\| >=26.13.1` (testado em `24.22.3`), somente ESM |
| Peers | `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Dependências de execução | os doze plugins de pesquisa (fixados) |
| Armazenamento | `.research-rep` (o mesmo padrão do `dsh-research-core`) |

### Presets de agente e Chat

DSH 0.3.0-rc.4 limita o preset integrado Chat a `web_search` e `web_fetch` através de `tool-registry-native`, então as ferramentas registradas pelas linhas de host deste bundle — incluindo `research_doctor` e as dos plugins membros — não são oferecidas em sessões Chat; chamadas a nomes excluídos retornam `UNKNOWN_TOOL`. Sessões Standard veem essas ferramentas de host, então o suite não precisa de um preset próprio para Standard. Para uma persona de pesquisa restrita, o preset opcional existente da família é `presets/industry-research.patch.yml` de `dsh-industry-research`; aplique-o com `dsh --profile <name> --patch ./node_modules/dsh-industry-research/presets/industry-research.patch.yml`. Este bundle não fornece um preset de pesquisa unificado: os presets do DSH são listas de plugins autocontidas sem herança nem inclusão, então um preset combinado duplicaria a lista do Standard.

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta a ferramenta doctor (as demais linhas continuam) |
| `root` | `.research-rep` | raiz REP que o doctor lê, resolvida contra o diretório de trabalho do harness |
| `maxScanBytes` | `16777216` | limite de varredura por journal/arquivo; arquivos maiores são contados, não analisados |

O doctor também aceita um `root` por chamada.

## O que este pacote não faz

- **Nenhuma ferramenta própria além do doctor.** Todas as ferramentas de evidências, verificação e relatórios pertencem aos seus plugins.
- **Nenhum reparo automático.** Um journal malformado é relatado, nunca reescrito.
- **Sem telemetria e sem rede.** O doctor lê arquivos locais e `ctx.get`.
- **Sem instalação oculta.** O bundle é uma árvore de dependências normal; desinstale como qualquer outro plugin.

## Desenvolvimento

```sh
pnpm install
pnpm run check:lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm verify:package
```

O lockfile é commitado exatamente como `pnpm install --lockfile-only` o escreve (dois documentos: o do gerenciador de pacotes do pnpm e depois o do projeto), então uma instalação local não o reescreve. `pnpm run check:lockfile` falha quando o lockfile se desvia do `package.json` ou perde essa forma.

## Licença

Apache-2.0. Veja [LICENSE](LICENSE).

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
