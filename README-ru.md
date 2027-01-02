# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Исследовательский пакет одной командой для DeepSeek Harness: устанавливает и подключает 12 базовых исследовательских плагинов единым слоем и добавляет инструмент диагностики только для чтения `research_doctor` для хранилища `.research-rep`.**

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

### С чего начать

> Запустите `research_doctor`, чтобы проверить подключенные исследовательские сервисы, журналы `.research-rep` и последнюю запечатанную запись.

## Обзор

`dsh-research-pack` — это единый комплект семейства исследовательских плагинов PerryLink для DeepSeek Harness. Он устанавливает и подключает двенадцать плагинов доказательств, верификации, систематического обзора и отчетности через единое дерево зависимостей и `cordis.patch.yml`, добавляя `research_doctor` — проверку состояния хранилища `.research-rep` только для чтения.

## Быстрый старт

Установите весь комплект одной командой:

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

Затем попросите агента выполнить `research_doctor`. Исправный профиль вернет `research_doctor: ok`, активные сервисы `researchEvidence` и `researchReport` и последнюю запись в статусе `(sealed)`.

## Основные возможности

- **Комплект из 12 плагинов одной командой**: Подключает `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger` и `dsh-statcheck` без дублирования реализации.
- **Диагностика хранилища только для чтения (`research_doctor`)**: Проверяет подключение `ctx.researchEvidence` и `ctx.researchReport`, анализирует все шесть журналов REP JSONL (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`) и выводит сводку по запечатанным файлам `records/*.rep.json`.
- **Практические подсказки по исправлению**: Возвращает структурированный массив `hints[]` с указанием отсутствующего корня, незапечатанных записей, поврежденных журналов или неподключенных сервисов.

## Принцип работы

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

Одна команда `dsh plugin add` применяет патч комплекта из двенадцати плагинов-участников и `research_doctor`. Во время выполнения участники регистрируют сервисы и инструменты, а `research_doctor` выполняет чтение `.research-rep` без изменений.

## Команды, инструменты и интерфейс

- `research_doctor` — Проверяет подключенные сервисы, шесть журналов REP JSONL и запечатанные записи в `.research-rep` (поддерживает переопределение `root` на вызов).
- Инструменты участников регистрируются соответствующими пакетами; полный список 12 плагинов см. в [docs/configuration.md](docs/configuration.md).

## Конфигурация

Основные параметры: `enabled` (`true`; `false` отключает только `research_doctor`), `root` (`".research-rep"`) и `maxScanBytes` (`16777216`). Подробная справка в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и известные ограничения

- **Строго только чтение**: `research_doctor` никогда не создает, не исправляет, не перезаписывает и не удаляет файлы REP; поврежденные журналы отмечаются как `error`, отсутствующий корень — как `warn`.
- **Без телеметрии и сети**: Инструмент диагностики читает только локальные файлы и `ctx.get`.
- **Ограничение пресета Chat**: В DSH `0.4.0-rc.1` / `0.4.1-alpha.1` встроенный режим Chat ограничен `web_search` и `web_fetch`, поэтому инструменты комплекта доступны в сессиях Standard / PTC.

## Совместимость

- **DeepSeek Harness**: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (проверено на `dsh-v0.4.1-alpha.1` в режиме PTC по умолчанию и `dsh-v0.4.0-rc.1`).
- **Node.js**: `^24.22.3 || >=26.13.1` (только ESM).
- **Peer-зависимости**: `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Расширения и продвинутое использование

- **История имени пакета**: `dsh-research-pack` пришел на смену устаревшим именам npm (`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`).
- **Пресет отраслевых исследований**: Для опциональной роли отраслевого аналитика примените `presets/industry-research.patch.yml` из `dsh-industry-research` через `--patch`.

## Частые вопросы

- **Исправляет ли `research_doctor` поврежденные журналы JSONL автоматически?** Нет. Инструмент работает строго на чтение и выводит диагностику с подсказками для безопасного исправления.
- **Почему в новом профиле `research_doctor` выдает `warn`?** В новом профиле еще нет каталога `.research-rep`; предупреждение исчезнет после первой записи доказательств.

## Экосистема и совместимость

Часть семейства плагинов PerryLink для DeepSeek Harness. Полный каталог см. в [docs/family.md](docs/family.md).

## Разработка и лицензия

```sh
pnpm run check
```

Лицензия [Apache-2.0](LICENSE). Политика безопасности в [SECURITY.md](SECURITY.md). Плагин сообщества, не связан с DeepSeek.
