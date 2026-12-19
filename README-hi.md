<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-hero-en-light.webp" width="100%" alt="dsh-research-suite: बारह अनुसंधान प्लगइन एक ही bundle के रूप में माउंट, research_doctor status ok बताता है — researchEvidence और researchReport दोनों on, evidence.jsonl 1 पंक्ति और 0 malformed, नवीनतम ok.rep.json सीलबद्ध">
</picture>

# dsh-research-pack

**अनुसंधान परिवार के लिए एक ही कमांड — साथ में एक doctor जो बताता है कि एविडेंस स्टोर स्वस्थ है या नहीं।**

*बारह एविडेंस, सत्यापन, व्यवस्थित समीक्षा और रिपोर्ट प्लगइन को एक ही bundle परत के रूप में इंस्टॉल करता है — पैकेज `dsh-research-pack` है — और `research_doctor` माउंट करता है: REP रूट, माउंट की गई सेवाओं, हर journal और नवीनतम सीलबद्ध रिकॉर्ड की केवल-पढ़ने वाली जाँच।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## bundle क्यों

अनुसंधान परिवार जानबूझकर अलग-अलग पैकेजों में बँटा है: `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-check`, `dsh-statcheck`, `dsh-retraction-watch`, `dsh-repro-audit`, `dsh-sr-ledger`, `dsh-meta-analysis`, `dsh-manuscript-check`, `dsh-research-report` और `dsh-library`। यह जोड़ने के लिए अच्छा है और शुरुआत के लिए बुरा: नए profile को बारह इंस्टॉल चाहिए, और यह पता करने का कोई तरीका चाहिए कि पंक्तियाँ सचमुच माउंट हुईं या नहीं।

यह पैकेज उसी समूह का **bundle** है। एक ही dependency ट्री, एक ही `cordis.patch.yml`, एक ही `research_doctor` पंक्ति। यह किसी भी टूल को दोबारा लागू नहीं करता।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-research-suite-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-flow-v5-light.svg" width="100%" alt="dsh-research-suite संरचना: एक dsh plugin add कॉल बारह dependency पंक्तियों और doctor पंक्ति वाला bundle patch इंस्टॉल करता है, पंक्तियाँ researchEvidence, researchReport और एक टूल माउंट करती हैं, और research_doctor .research-rep स्टोर को केवल-पढ़ने के तौर पर जाँचकर status और hints लौटाता है">
</picture>

*संरचना: इंस्टॉल → माउंट → जाँच; `research_doctor` ही इस पैकेज का एकमात्र नया टूल है और वह कभी मरम्मत नहीं करता। डायग्राम के अंदर केवल असली सेवा नाम, journal फ़ाइलें और कॉन्फ़िग कुंजियाँ हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

## इंस्टॉल

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-check|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

**npm पहचान।** पैकेज अब `dsh-research-pack` है। पुराने npm नाम `dsh-research-suite-plugin` (latest `0.1.8`), `@perrylink/dsh-research-suite` (latest `0.1.18`) और `perrylink-dsh-research-suite` (latest `0.1.22`) इस नाम के पक्ष में बंद कर दिए गए हैं। GitHub रिपॉज़िटरी अब `PerryLink/dsh-research-pack` है; पुराने URL स्वतः रीडायरेक्ट होते हैं। ऐतिहासिक `v0.1.16` बिल्ड GitHub Release `v0.1.16` के रूप में उपलब्ध है।
**Auxiliary sync mirror.** <https://github.com/PerryLink/dsh-research-hub> इस रिपॉज़िटरी को स्वतः सिंक करता है; इसका npm मेटा पैकेज `dsh-research-hub` `dsh-research-pack` पर निर्भर करता है।

फिर agent से कहें:

```text
Run research_doctor.
```

स्वस्थ profile `research_doctor: ok`, दोनों सेवाएँ `on`, और नवीनतम रिकॉर्ड `(sealed)` बताता है।

## `research_doctor` क्या जाँचता है

![dsh-research-suite टेस्ट सूट: इस checkout में vitest का इलस्ट्रेटिव मॉकअप — पैकेज कॉन्ट्रैक्ट, माउंट, research_doctor और REP निरीक्षण के 9 टेस्ट — फिर verify:package गेट जो 12 dependency पंक्तियाँ बताता है](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-demo.gif)

*एनिमेटेड: 2026-11-21 को `pnpm exec vitest run` का असली आउटपुट (3 टेस्ट फ़ाइलें, 9 टेस्ट), फिर `pnpm run verify:package`। इस bundle का अपना कोई CLI नहीं है, इसलिए doctor कॉन्ट्रैक्ट और पैकेज गेट ही वह रन हैं; पास मार्कर और समय हटा दिए गए हैं।*

**DSH वेब UI का वास्तविक स्क्रीनशॉट** (2026-12-13 को अलग `DSH_HOME` में `dsh plugin --profile web add` से इस पैकेज को इंस्टॉल करके `dsh web` से कैप्चर किया गया: Plugins → Installed प्लगइन विवरण पृष्ठ, जिसमें नाम, संस्करण और कंपोनेंट स्थिति `13 total · 13 running` दिखती है):

![dsh-research-suite का वास्तविक DSH वेब UI स्क्रीनशॉट: Plugins → Installed प्लगइन विवरण पृष्ठ, जिसमें नाम Research Suite, संस्करण v0.1.16 और कंपोनेंट स्थिति 13 total · 13 running दिखती है](https://raw.githubusercontent.com/PerryLink/dsh-research-pack/main/docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

*यह छवि DSH वेब UI का वास्तविक स्क्रीनशॉट है, रेंडर नहीं; ऊपर की पुरानी छवियाँ इलस्ट्रेटिव मॉकअप ही हैं।*

| जाँच | अर्थ |
|---|---|
| `services.researchEvidence` | `ctx.researchEvidence` माउंट है (core सक्रिय) |
| `services.researchReport` | `ctx.researchReport` माउंट है (`dsh-research-report` सक्रिय) |
| `journals[]` | `snapshots/evidence/evidence-checks/claims/verdicts/audits.jsonl`: मौजूदगी, bytes, पंक्तियाँ, खराब पंक्तियाँ |
| `records` | सीलबद्ध `records/*.rep.json` की गिनती, खराब फ़ाइलें, और नवीनतम रिकॉर्ड का id/createdAt/evidence/claims/sealed |
| `hints[]` | आगे क्या ठीक करना है (रूट नहीं है, रिकॉर्ड नहीं है, रिकॉर्ड सीलबद्ध नहीं है, journal खराब है, सेवा नहीं है) |

यह **केवल-पढ़ने** वाला है। यह कभी मरम्मत, मिटाव, संपादन या रिकॉर्ड निर्माण नहीं करता। खराब journal होने पर status `error` होता है, क्योंकि उससे निकला हर आँकड़ा अविश्वसनीय होगा; स्टोर का न होना केवल `warn` है (नए profile में अभी कोई रिकॉर्ड नहीं होता)।

## क्षमता तालिका

| आप पूछते हैं | यह क्या जाँचता है | यह क्या नहीं आँकता |
|---|---|---|
| एक बार इंस्टॉल करने पर सभी रिसर्च प्लगइन माउंट हो जाते हैं? | बारह रिसर्च प्लगइन को एक bundle परत के रूप में इंस्टॉल करता है और `research_doctor` माउंट करता है, जो दोनों माउंट किए गए सेवाएँ, `services.researchEvidence` / `services.researchReport`, बताता है | सदस्यों का कोई टूल दोबारा लागू नहीं करता और यह तय नहीं करता कि किसी प्रोजेक्ट को कौन-से प्लगइन इंस्टॉल करने चाहिए |
| साक्ष्य भंडार स्वस्थ है? | REP रूट, सभी छह journals (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`; प्रत्येक के लिए `exists`, `bytes`, `lines`, `malformed`), सील किए गए `records/*.rep.json` की संख्या और नवीनतम रिकॉर्ड पढ़ता है, और `hints[]` देता है | किसी रिकॉर्ड की मरम्मत, हटाना, संपादन या निर्माण नहीं करता: doctor केवल पढ़ने योग्य है, और ख़राब journal की सूचना दी जाती है, कभी फिर से नहीं लिखा जाता |
| आगे क्या ठीक करना है? | `hints[]` अगला कदम बताता है: रूट गायब, कोई रिकॉर्ड नहीं, रिकॉर्ड सील नहीं, journal ख़राब, सेवा माउंट नहीं | शोध-सामग्री या साक्ष्य की गुणवत्ता को नहीं आँकता, और हर सदस्य प्लगइन के अपने सत्यापन का विकल्प नहीं है |
| क्या doctor को किसी दूसरे भंडार पर लगा सकता हूँ? | `root` कॉन्फ़िगरेशन कुंजी, और प्रति-कॉल `root` ओवरराइड; `maxScanBytes` प्रति-फ़ाइल स्कैन सीमा तय करता है | सीमा से बड़ी फ़ाइलें गिनी जाती हैं पर पढ़ी नहीं जातीं, और doctor केवल पढ़ने योग्य ही रहता है: गायब रूट वह नहीं बनाएगा |

## अनुकूलता

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (2026-12-18 को सत्यापित); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer श्रेणियाँ `package.json` में हैं। |
| Node | `^24.22.3 \|\| >=26.13.1` (`24.22.3` पर परीक्षित), केवल ESM |
| Peers | `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| रनटाइम निर्भरताएँ | बारह अनुसंधान प्लगइन (पिन किए गए) |
| स्टोर | `.research-rep` (`dsh-research-core` के समान डिफ़ॉल्ट) |

### एजेंट प्रीसेट और Chat

DSH 0.3.0-rc.4 `tool-registry-native` के माध्यम से अंतर्निहित Chat प्रीसेट के टूल को `web_search` और `web_fetch` तक सीमित करता है, इसलिए इस bundle की host पंक्तियों द्वारा पंजीकृत टूल — `research_doctor` सहित और सदस्य प्लगइनों के टूल — Chat सत्रों में उपलब्ध नहीं होते; बाहर किए गए नामों की कॉल `UNKNOWN_TOOL` लौटाती है। Standard सत्रों में ये host-स्तरीय टूल दिखते हैं, इसलिए suite को Standard के लिए अपना कोई प्रीसेट नहीं चाहिए। सीमित शोध persona के लिए, family का मौजूदा वैकल्पिक प्रीसेट `dsh-industry-research` का `presets/industry-research.patch.yml` है; इसे `dsh --profile <name> --patch ./node_modules/dsh-industry-research/presets/industry-research.patch.yml` से लागू करें। यह bundle एकीकृत research प्रीसेट नहीं देता: DSH प्रीसेट स्व-निहित प्लगइन सूचियाँ हैं जिनमें वंशानुक्रम या include तंत्र नहीं है, इसलिए संयुक्त प्रीसेट Standard सूची की नकल बन जाएगा।

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` होने पर doctor टूल माउंट नहीं होता (बाकी पंक्तियाँ बनी रहती हैं) |
| `root` | `.research-rep` | doctor जिस REP रूट को पढ़ता है, harness के कार्य-निर्देशिका के सापेक्ष हल किया जाता है |
| `maxScanBytes` | `16777216` | प्रति journal/फ़ाइल स्कैन सीमा; बड़ी फ़ाइलें गिनी जाती हैं पर पढ़ी नहीं जातीं |

doctor प्रति-कॉल `root` ओवरराइड भी स्वीकार करता है।

## यह पैकेज क्या नहीं करता

- **doctor के अलावा अपना कोई टूल नहीं।** एविडेंस, सत्यापन और रिपोर्ट के सारे टूल अपने-अपने प्लगइन के हैं।
- **कोई स्वचालित मरम्मत नहीं।** खराब journal की सूचना मिलती है, उसे कभी दोबारा नहीं लिखा जाता।
- **कोई टेलीमेट्री नहीं, कोई नेटवर्क नहीं।** doctor स्थानीय फ़ाइलें और `ctx.get` पढ़ता है।
- **कोई छिपा इंस्टॉल नहीं।** bundle एक सामान्य dependency ट्री है; किसी भी अन्य प्लगइन की तरह अनइंस्टॉल करें।

## विकास

```sh
pnpm install
pnpm run check:lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm verify:package
```

lockfile ठीक वैसा ही commit होता है जैसा `pnpm install --lockfile-only` लिखता है (दो दस्तावेज़: pnpm का अपना पैकेज-मैनेजर दस्तावेज़, फिर प्रोजेक्ट का दस्तावेज़), इसलिए स्थानीय इंस्टॉल उसे नहीं बदलता। `pnpm run check:lockfile` तब विफल होता है जब lockfile `package.json` से हट जाए या वह रूप खो दे।

## लाइसेंस

Apache-2.0। देखें [LICENSE](LICENSE)।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
