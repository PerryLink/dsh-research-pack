# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Ein-Befehl-Forschungssuite für DeepSeek Harness: installiert und mountet zwölf zentrale Forschungs-Plugins als koordinierte Bundle-Schicht samt schreibgeschütztem Gesundheitscheck `research_doctor` für den `.research-rep`-Speicher.**

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

### Zuerst ausprobieren

> Führen Sie `research_doctor` aus, um gemountete Forschungsdienste, `.research-rep`-Journale und den letzten versiegelten Datensatz zu prüfen.

## Überblick

`dsh-research-pack` ist das Ein-Befehl-Bundle der PerryLink-Forschungs-Plugin-Familie für DeepSeek Harness. Es installiert und mountet zwölf Beweis-, Prüf-, Review- und Berichts-Plugins unter einem gemeinsamen Abhängigkeitsbaum und `cordis.patch.yml` und ergänzt `research_doctor` als schreibgeschützten Gesundheitscheck für `.research-rep`.

## Schnellstart

Komplettes Bundle mit einem Befehl installieren:

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

Anschließend im Chat `research_doctor` ausführen lassen. Ein gesundes Profil meldet `research_doctor: ok`, aktive Dienste `researchEvidence` und `researchReport` sowie den letzten Datensatz als `(sealed)`.

## Kernfunktionen

- **Ein-Befehl-12-Plugin-Bundle**: Mountet `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger` und `dsh-statcheck` als koordinierte Schicht ohne doppelte Implementierung.
- **Schreibgeschützte Speicherdiagnose (`research_doctor`)**: Prüft `ctx.researchEvidence` und `ctx.researchReport`, inspiziert alle sechs REP-JSONL-Journale (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`) und fasst versiegelte `records/*.rep.json`-Dateien zusammen.
- **Konkrete Behebungshinweise**: Liefert strukturierte `hints[]` für fehlende Speicherwurzeln, unversiegelte Datensätze, beschädigte Journale oder nicht gemountete Dienste.

## Funktionsweise

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

Ein einzelnes `dsh plugin add` installiert den Bundle-Patch mit zwölf Mitglieder-Plugins plus `research_doctor`. Zur Laufzeit registrieren die Mitglieder ihre Dienste und Fach-Tools, während `research_doctor` `.research-rep` schreibgeschützt prüft.

## Befehle, Tools & UI

- `research_doctor` — Prüft gemountete Dienste, die sechs REP-JSONL-Journale und versiegelte Datensätze in `.research-rep` (unterstützt optionales `root`-Override pro Aufruf).
- Tools der Mitglieder-Plugins werden von ihren jeweiligen Paketen registriert; vollständige Liste in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Wichtige Optionen: `enabled` (`true` — `false` deaktiviert nur `research_doctor`), `root` (`".research-rep"`) und `maxScanBytes` (`16777216`). Alle Konfigurations- und Prüffelder siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Strikt schreibgeschützt**: `research_doctor` erstellt, repariert, überschreibt oder löscht niemals REP-Dateien oder Journale; beschädigte Journale melden `error`, fehlende Wurzeln `warn`.
- **Keine Telemetrie, kein Netzwerk**: Liest ausschließlich lokale Dateien und `ctx.get`.
- **Chat-Preset-Einschränkung**: DSH `0.4.0-rc.1` / `0.4.1-alpha.1` beschränkt das integrierte Chat-Preset auf `web_search` und `web_fetch`; nutzen Sie Standard-/PTC-Sitzungen für Bundle-Tools.

## Kompatibilität

- **DeepSeek Harness**: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (verifiziert auf `dsh-v0.4.1-alpha.1` PTC-Standardmodus und `dsh-v0.4.0-rc.1`).
- **Node.js**: `^24.22.3 || >=26.13.1` (nur ESM).
- **Peer-Abhängigkeiten**: `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Erweiterungen & fortgeschrittene Nutzung

- **Paketidentität**: `dsh-research-pack` löst frühere veraltete npm-Namen (`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`) ab.
- **Branchenforschungs-Preset**: Für eine optionale Branchenforschungs-Persona wenden Sie `presets/industry-research.patch.yml` aus `dsh-industry-research` per `--patch` an.

## FAQ

- **Repariert `research_doctor` beschädigte JSONL-Journale automatisch?** Nein. Das Tool ist strikt schreibgeschützt und meldet fehlerhafte Zeilen samt Hinweisen zur sicheren Prüfung.
- **Warum meldet `research_doctor` bei einem neuen Profil `warn`?** Ein neues Profil hat noch kein `.research-rep`-Verzeichnis; nach dem ersten geschriebenen Beleg verschwindet die Warnung.

## Ökosystem & Interoperabilität

Teil der PerryLink-DeepSeek-Harness-Plugin-Familie. Gesamtkatalog unter [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```sh
pnpm run check
```

Lizenziert unter [Apache-2.0](LICENSE). Sicherheitsrichtlinie in [SECURITY.md](SECURITY.md). Community-Plugin, nicht mit DeepSeek verbunden.
