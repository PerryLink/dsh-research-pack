# dsh-research-pack

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness용 원커맨드 연구 스위트: 12개 핵심 연구 플러그인을 단일 번들 계층으로 설치·마운트하고 `.research-rep` 저장소용 읽기 전용 상태 점검 `research_doctor`를 제공합니다.**

![dsh-research-pack real DSH Web UI screenshot showing Research Suite installed with 13 total and 13 running components](docs/assets/dsh-research-suite-plugins-card-2026-12-13.png)

### 먼저 해보기

> `research_doctor`를 실행해 마운트된 연구 서비스, `.research-rep` 저널, 최신 봉인 기록을 점검하세요.

## 개요

`dsh-research-pack`은 PerryLink DeepSeek Harness 연구 플러그인 제품군의 원커맨드 번들입니다. 단일 의존성 트리와 `cordis.patch.yml` 아래 증거·검증·체계적 문헌고찰·보고서 플러그인 12개를 설치 및 마운트하고, `.research-rep` 저장소와 서비스·저널·최신 봉인 기록을 점검하는 읽기 전용 `research_doctor`를 추가합니다.

## 빠른 시작

한 번의 명령으로 전체 번들을 설치합니다:

```sh
dsh plugin --profile <name> add dsh-research-pack
# macOS / Linux
dsh --profile <name> --dump-config | grep -E 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String -Pattern 'research|cite-verify|doc-anchor|statcheck|claim-verify|sr-ledger|meta-analysis|manuscript|retraction|repro-audit|library'
```

설치 후 채팅에서 `research_doctor` 실행을 요청하세요. 정상 프로필은 `research_doctor: ok`, `researchEvidence`와 `researchReport` 서비스 활성, 최신 기록 `(sealed)`를 보고합니다.

## 핵심 기능

- **원커맨드 12개 플러그인 번들**: `dsh-research-core`, `dsh-claim-verify`, `dsh-cite-verify`, `dsh-doc-anchor`, `dsh-library`, `dsh-manuscript-check`, `dsh-meta-analysis`, `dsh-repro-audit`, `dsh-research-report`, `dsh-retraction-watch`, `dsh-sr-ledger`, `dsh-statcheck`를 중복 구현 없이 단일 계층으로 마운트합니다.
- **읽기 전용 저장소 진단(`research_doctor`)**: `ctx.researchEvidence` 및 `ctx.researchReport` 마운트 확인, 6개 REP JSONL 저널(`snapshots`, `evidence`, `evidence-checks`, `claims`, `verdicts`, `audits`)의 존재·바이트·행 수·손상 행 검사, `records/*.rep.json` 봉인 파일 요약을 수행합니다.
- **실행 가능한 복구 힌트**: 누락된 저장소 루트, 미봉인 기록, 손상된 저널, 미마운트 서비스를 짚어주는 구조화된 `hints[]`를 반환합니다.

## 작동 방식

![dsh-research-pack workflow diagram](docs/assets/dsh-research-suite-flow-v5-light.svg)

한 번의 `dsh plugin add`로 12개 멤버 플러그인 행과 `research_doctor` 행이 담긴 번들 패치가 적용됩니다. 런타임에서 멤버 플러그인은 서비스와 도메인 도구를 등록하고 `research_doctor`는 `.research-rep`를 읽기 전용으로 점검해 상태와 힌트를 보고합니다.

## 명령어, 도구 및 UI

- `research_doctor` — 마운트된 서비스, 6개 REP JSONL 저널, `.research-rep` 봉인 기록을 점검합니다(호출별 `root` 재정의 지원).
- 멤버 플러그인 도구는 각 패키지에서 등록됩니다. 전체 12개 플러그인 목록은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 설정

주요 옵션: `enabled`(`true` — `false`로 설정하면 `research_doctor`만 비활성화), `root`(`".research-rep"`), `maxScanBytes`(`16777216`). 전체 설정과 점검 필드는 [docs/configuration.md](docs/configuration.md)에 있습니다.

## 보안 경계, 권한 및 알려진 제한 사항

- **엄격한 읽기 전용 진단**: `research_doctor`는 REP 파일이나 저널을 생성·복구·덮어쓰기·삭제하지 않습니다. 손상된 저널은 `error`, 없는 루트는 `warn`으로 보고합니다.
- **제로 텔레메트리·제로 네트워크**: 번들 닥터는 로컬 파일과 `ctx.get`만 읽습니다.
- **Chat 프리셋 제한**: DSH `0.4.0-rc.1` / `0.4.1-alpha.1`은 내장 Chat 프리셋을 `web_search`와 `web_fetch`로 제한하므로, 호스트 번들 도구는 Standard / PTC 세션에서 사용합니다.

## 호환성

- **DeepSeek Harness**: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`(`dsh-v0.4.1-alpha.1` PTC 기본 모드 및 `dsh-v0.4.0-rc.1` 검증 완료).
- **Node.js**: `^24.22.3 || >=26.13.1`(ESM 전용).
- **피어 의존성**: `@deepseek-ai/cordis`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery`.

## 확장 및 고급 사용법

- **패키지 식별자**: `dsh-research-pack`은 이전 지원 중단된 npm 이름(`dsh-research-suite-plugin`, `@perrylink/dsh-research-suite`, `perrylink-dsh-research-suite`)을 계승합니다.
- **산업 연구 프리셋**: 선택적 산업 연구 페르소나가 필요하면 `dsh-industry-research`의 `presets/industry-research.patch.yml`을 `--patch`로 적용하세요.

## 자주 묻는 질문

- **`research_doctor`가 손상된 JSONL 저널을 자동으로 고치나요?** 아니요. 엄격히 읽기 전용이며 안전하게 감사·복구할 수 있도록 손상된 행과 힌트만 보고합니다.
- **새 프로필에서 `research_doctor`가 `warn`을 보고하는 이유는 무엇인가요?** 새 프로필에는 아직 `.research-rep` 디렉터리가 없기 때문이며, 멤버 플러그인이 첫 증거를 기록하면 경고가 사라집니다.

## 생태계 및 상호운용성

PerryLink DeepSeek Harness 플러그인 제품군의 일부입니다. 전체 카탈로그는 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```sh
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다. 보안 정책은 [SECURITY.md](SECURITY.md)를 참고하세요. 커뮤니티 플러그인이며 DeepSeek과 무관합니다.
