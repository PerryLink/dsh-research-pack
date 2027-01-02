# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Suite de recherche en une commande pour DeepSeek Harness : installe et monte douze plugins de recherche clés en une seule couche coordonnée, avec l'outil de diagnostic en lecture seule `research_doctor` pour le magasin `.research-rep`.**

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

### À essayer en premier

> Exécutez `research_doctor` pour vérifier les services de recherche montés, les journaux `.research-rep` et le dernier enregistrement scellé.

## Aperçu

`dsh-research-pack` est le pack tout-en-un de la famille de plugins de recherche PerryLink pour DeepSeek Harness. Il installe et monte douze plugins de preuves, vérification, revue systématique et rédaction de rapports sous un seul arbre de dépendances et `cordis.patch.yml`, tout en ajoutant `research_doctor`, un contrôle de santé en lecture seule du magasin `.research-rep`.

## Démarrage rapide

Installez la suite complète en une seule commande :

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

Demandez ensuite dans le chat d'exécuter `research_doctor`. Un profil sain renvoie `research_doctor: ok`, les services `researchEvidence` et `researchReport` actifs et le dernier enregistrement `(sealed)`.

## Capacités principales

- **Pack 12 plugins en une commande** : Monte `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger` et `dsh-statcheck` sans dupliquer leurs implémentations.
- **Diagnostic en lecture seule (`research_doctor`)** : Vérifie le montage de `ctx.researchEvidence` et `ctx.researchReport`, inspecte les six journaux REP JSONL (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`) et résume les fichiers scellés `records/*.rep.json`.
- **Conseils de remédiation exploitables** : Retourne `hints[]` signalant les racines manquantes, enregistrements non scellés, journaux corrompus ou services non montés.

## Fonctionnement

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

Un seul `dsh plugin add` installe le patch contenant les douze plugins membres et `research_doctor`. Au runtime, les membres exposent `researchEvidence`, `researchReport` et leurs outils métier, tandis que `research_doctor` inspecte `.research-rep` en lecture seule.

## Commandes, outils et interface

- `research_doctor` — Inspecte les services montés, les six journaux REP JSONL et les enregistrements scellés dans `.research-rep` (accepte un paramètre `root` par appel).
- Les outils des plugins membres restent enregistrés par leurs paquets respectifs ; liste complète dans [docs/configuration.md](docs/configuration.md).

## Configuration

Options principales : `enabled` (`true` ; `false` désactive uniquement `research_doctor`), `root` (`".research-rep"`) et `maxScanBytes` (`16777216`). Détails complets dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Strictement en lecture seule** : `research_doctor` ne crée, répare, réécrit ni ne supprime aucun fichier REP ; un journal corrompu est signalé `error`, une racine absente `warn`.
- **Zéro télémétrie, zéro réseau** : Lit uniquement les fichiers locaux et `ctx.get`.
- **Restriction du préréglage Chat** : DSH `0.4.0-rc.1` / `0.4.1-alpha.1` limite le mode Chat intégré à `web_search` et `web_fetch` ; utilisez les sessions Standard / PTC pour les outils du pack.

## Compatibilité

- **DeepSeek Harness** : `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (vérifié sur `dsh-v0.4.1-alpha.1` en mode PTC par défaut et `dsh-v0.4.0-rc.1`).
- **Node.js** : `^24.22.3 || >=26.13.1` (ESM uniquement).
- **Dépendances paires** : `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## Extensions et utilisation avancée

- **Identité du paquet** : `dsh-research-pack` remplace les anciens noms npm dépréciés (`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`).
- **Préréglage recherche sectorielle** : Pour un persona de recherche sectorielle optionnel, appliquez `presets/industry-research.patch.yml` de `dsh-industry-research` via `--patch`.

## FAQ

- **`research_doctor` répare-t-il automatiquement les journaux JSONL corrompus ?** Non. Il est strictement en lecture seule et fournit des indices précis pour auditer et réparer en sécurité.
- **Pourquoi `research_doctor` renvoie-t-il `warn` sur un nouveau profil ?** Aucun répertoire `.research-rep` n'existe encore ; l'avertissement disparaît dès le premier enregistrement de preuve.

## Écosystème et interopérabilité

Membre de la famille de plugins PerryLink pour DeepSeek Harness. Catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm run check
```

Sous licence [Apache-2.0](LICENSE). Politique de sécurité dans [SECURITY.md](SECURITY.md). Plugin communautaire non affilié à DeepSeek.
