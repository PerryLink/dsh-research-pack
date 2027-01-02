# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-brightgreen.svg)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

<!-- automd:compat -->
Verified on DeepSeek Harness `dsh-v0.4.0-rc.1` · Node `>=24.9.0 <25 || >=26.13.1` · 12 bundled research plugins + `research_doctor`
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **956** (2026-12-19 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-research-pack); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

## अवलोकन

`dsh-research-pack` PerryLink DeepSeek Harness शोध प्लगइन परिवार के लिए एक-कमांड बंडल है। यह एक ही निर्भरता ट्री और `cordis.patch.yml` के अंतर्गत बारह साक्ष्य, सत्यापन, व्यवस्थित-समीक्षा और रिपोर्टिंग प्लगइन्स को इंस्टॉल और माउंट करता है, तथा `research_doctor` जोड़ता है — `.research-rep` स्टोर, माउंट की गई सेवाओं, जर्नल और नवीनतम सीलबंद रिकॉर्ड के लिए एक केवल-पठन स्वास्थ्य जाँच।

## त्वरित शुरुआत

एक ही कमांड में पूरा बंडल इंस्टॉल करें:

```sh
dsh plugin --profile <name> add dsh-research-pack
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

फिर एजेंट से `research_doctor` चलाने के लिए कहें। एक स्वस्थ प्रोफ़ाइल `research_doctor: ok`, `researchEvidence` और `researchReport` दोनों सेवाओं को सक्रिय, और नवीनतम रिकॉर्ड को `(sealed)` के रूप में रिपोर्ट करता है।

## मुख्य क्षमताएँ

- **एक-कमांड 12-प्लगइन बंडल**: `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger`, और `dsh-statcheck` को उनके कार्यान्वयन को दोहराए बिना एक समन्वित परत के रूप में माउंट करता है।
- **केवल-पठन स्टोर निदान (`research_doctor`)**: `ctx.researchEvidence` और `ctx.researchReport` माउंट सत्यापित करता है, अस्तित्व, बाइट्स, पंक्ति संख्या और विकृत पंक्तियों के लिए सभी छह REP JSONL जर्नल (`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`) का निरीक्षण करता है, और सीलबंद `records/*.rep.json` फ़ाइलों का सारांश देता है।
- **कार्रवाई योग्य सुधार संकेत**: अनुपस्थित स्टोर रूट, अनसील्ड रिकॉर्ड, विकृत जर्नल या अनमाउंट सेवाओं की पहचान करने वाले संरचित `hints[]` लौटाता है।

## यह कैसे काम करता है

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

एक एकल `dsh plugin add` बारह सदस्य प्लगइन पंक्तियों और `research_doctor` पंक्ति वाला बंडल पैच इंस्टॉल करता है। रनटाइम पर, सदस्य प्लगइन `researchEvidence`, `researchReport`, और अपने डोमेन टूल माउंट करते हैं, जबकि `research_doctor` `.research-rep` का केवल-पठन निरीक्षण करता है और स्वास्थ्य स्थिति तथा संकेत रिपोर्ट करता है।

## कमांड, टूल और UI

- `research_doctor` — माउंट की गई सेवाओं, छह REP JSONL जर्नल और `.research-rep` में सीलबंद रिकॉर्ड का निरीक्षण करता है (प्रति-कॉल वैकल्पिक `root` ओवरराइड स्वीकार करता है)।
- सदस्य प्लगइन टूल अपने संबंधित पैकेजों द्वारा पंजीकृत रहते हैं; पूर्ण 12-प्लगइन सूची के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

मुख्य विकल्प: `enabled` (`true` — `false` सेट करने से केवल `research_doctor` अक्षम होता है), `root` (`".research-rep"`), और `maxScanBytes` (`16777216`)। पूर्ण कॉन्फ़िगरेशन और जाँच-फ़ील्ड विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **सख्ती से केवल-पठन डॉक्टर**: `research_doctor` कभी REP फ़ाइलें या जर्नल बनाता, सुधारता, फिर से लिखता या हटाता नहीं है; विकृत जर्नल `error` के रूप में और अनुपस्थित स्टोर रूट `warn` के रूप में रिपोर्ट किए जाते हैं।
- **शून्य टेलीमेट्री और शून्य नेटवर्क**: बंडल डॉक्टर केवल स्थानीय फ़ाइलें और `ctx.get` पढ़ता है।
- **Chat प्रीसेट सीमा**: DSH `0.4.0-rc.1` अंतर्निहित Chat प्रीसेट को `web_search` और `web_fetch` तक सीमित रखता है, इसलिए होस्ट-स्तरीय बंडल टूल Chat सत्रों के बजाय Standard सत्रों में उपलब्ध होते हैं।

## संगतता

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`dsh-v0.4.0-rc.1` पर सत्यापित)।
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (केवल ESM)।
- **Peers**: `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`।

## एक्सटेंशन और उन्नत उपयोग

- **पैकेज पहचान**: `dsh-research-pack` पूर्व अप्रचलित npm नामों (`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`) का उत्तराधिकारी है। [PerryLink/dsh-research-hub](https://github.com/PerryLink/dsh-research-hub) पर एक सहायक सिंक मिरर बनाए रखा जाता है।
- **सीमित शोध प्रीसेट**: वैकल्पिक उद्योग-शोध व्यक्तित्व के लिए, `--patch` के माध्यम से `dsh-industry-research` का `presets/industry-research.patch.yml` लागू करें।

## अक्सर पूछे जाने वाले प्रश्न

- **क्या `research_doctor` विकृत JSONL जर्नल को स्वचालित रूप से ठीक करता है?** नहीं। यह सख्ती से केवल-पठन है और सुधार संकेतों के साथ विकृत पंक्तियों की रिपोर्ट करता है ताकि आप सुरक्षित रूप से ऑडिट और मरम्मत कर सकें।
- **नए प्रोफ़ाइल पर `research_doctor` `warn` क्यों रिपोर्ट करता है?** नए प्रोफ़ाइल में अभी तक `.research-rep` निर्देशिका नहीं होती; जैसे ही कोई सदस्य प्लगइन अपना पहला साक्ष्य रिकॉर्ड लिखता है, चेतावनी हट जाती है।

## इकोसिस्टम और अंतरसंचालनीयता

PerryLink DeepSeek Harness प्लगइन परिवार का हिस्सा। [docs/family.md](docs/family.md) में पूरा कैटलॉग ब्राउज़ करें।

## विकास और लाइसेंस

```sh
pnpm run check
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त। सुरक्षा नीति [SECURITY.md](SECURITY.md) में है।

<!-- automd:footer -->
© PerryLink contributors · Apache-2.0
<!-- /automd:footer -->
