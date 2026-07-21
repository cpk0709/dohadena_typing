# CLAUDE.md

## 프로젝트 개요

**Neon Type Arena** — 키 입력마다 파티클, 충격파, 콤보 연출, 합성 타격음이 반응하는 영문 타자 연습 웹앱. 손가락 드릴부터 우주 함대전 게임까지 5개 모드. 제품 기획은 `PLANNING.md` 참고.

**화면 전체 흔들림 금지** — 사용자가 어지러움을 호소해 전면 제거함(2026-07). 타격감은 파티클/글자 팝/오타 글자 진동/적기·플레이어 요소 애니메이션으로만 전달. 다시 넣지 말 것.

## 명령어

```bash
npm run dev     # 개발 서버 (http://localhost:3000)
npm run build   # 프로덕션 빌드
npm run start   # 프로덕션 서버
```

## 기술 스택

- Next.js 15 (App Router) + TypeScript + React 19
- 외부 UI/애니메이션/오디오 라이브러리 없음 — Canvas 2D, Web Audio API, CSS만 사용

## 구조

```
app/
  layout.tsx              # 루트 레이아웃, 메타데이터
  page.tsx                # TypingArena 렌더링만 담당
  globals.css             # 테마 변수, 배경 레이어, 모든 애니메이션/모드 스타일
components/
  TypingArena.tsx         # 셸: 테마/사운드/FX/모드 탭 + FXEngine·SoundEngine 보유, FxBus 제공
  TypingLine.tsx          # 문장 렌더러 (단어 단위 줄바꿈, 글자별 ref)
  SessionStats.tsx        # WPM/ACC/COMBO/MAX/MISS 스탯 바
  ComboBadge.tsx          # 콤보 5+ 배지
  KeyboardGuide.tsx       # DRILL용 화상 키보드 (손가락별 색상)
  Ships.tsx               # RAID 함선 SVG 아트 (플레이어 + 적 5종 + 보스, --ec 변수로 착색)
  modes/
    DrillMode.tsx         # 손가락 교정 (레슨 커리큘럼 + 키보드 가이드)
    WordsMode.tsx         # 단어 세트 연속 타이핑 (난이도 칩)
    QuotesMode.tsx        # 명언/영화 대사 (dummyjson API + 로컬 폴백)
    LongformMode.tsx      # 고전 장문 (퍼블릭 도메인)
    RaidMode.tsx          # 우주 함대전 게임 (HP/웨이브/공격 게이지, CSS 함선)
lib/
  useTyping.ts            # 공용 타이핑 훅 + FxBus 타입 (키 입력/콤보/스탯/기본 이펙트)
  i18n.ts                 # 번역 언어 타입(Lang/LangChoice/Tr), LANG_OPTIONS
  fx/engine.ts            # Canvas 2D 파티클 엔진 (FXEngine, React 비의존)
  fx/audio.ts             # Web Audio 합성음 (SoundEngine, React 비의존)
  content/words.ts        # 단어 풀 (easy/medium/hard) + wordLine/waveWord
  content/dictionary.ts   # 단어 번역 사전 [ko,ja,fr,es,zh] — words.ts 전 단어 커버 필수
  content/quotes.ts       # 로컬 명언/영화 대사(tr 번역 내장) + fetchOnlineQuotes (dummyjson)
  content/longform.ts     # 퍼블릭 도메인 장문 발췌 (tr 번역 내장)
  content/drills.ts       # 드릴 레슨/생성기 + 키→손가락 매핑 (KEY_FINGER)
```

## 아키텍처 원칙

- **셸/모드/훅 3계층**: `TypingArena`(셸)가 엔진·테마·FX 슬라이더를 소유하고 `FxBus`(engine/sound getter, shake, flash, colors, fxScale, reportCombo)를 각 모드에 내려준다. 모드는 콘텐츠 선택과 전용 UI만 담당하고, 키 입력·콤보·스탯·기본 이펙트는 전부 `useTyping` 훅이 처리한다.
- **useTyping 옵션으로 모드 성격 결정**: `holdOnComplete`(완료 후 정지+결과 카드 vs 즉시 다음 타깃), `baseEffects`(기본 타격 이펙트 — RAID는 끄고 onChar에서 빔/피해 직접 처리), `onChar`/`onComplete`/`onNext` 콜백. 옵션·상태는 ref 스냅샷(`opts`/`st`)으로 읽어 스테일 클로저를 방지한다.
- **세션 스탯은 타깃 교체를 넘어 누적**: `loadTarget`은 typed만 리셋, `resetSession`이 전체 리셋. WPM은 `banked`(완료한 타깃 글자 수) + 현재 정확 글자로 계산.
- **이펙트 엔진과 React 분리**: `FXEngine`/`SoundEngine`은 순수 클래스. 파티클/빔/폭발은 단일 풀스크린 Canvas에서 additive blending(`lighter`) + 단일 rAF. 수명 종료 즉시 splice.
- **줄바꿈은 단어 단위**: `TypingLine`이 글자 span을 `.word`(inline-block, nowrap)로 묶는다. 글자 span을 직접 나열하면 단어 중간에서 개행되는 버그가 재발하니 주의.
- **글자 단위 이펙트 좌표**는 글자 span의 `getBoundingClientRect()` 중심 (Canvas가 뷰포트 고정이므로 클라이언트 좌표 그대로 사용).
- **재트리거 애니메이션**(shake, flash, 몬스터 피격 등)은 클래스 제거 → `void el.offsetWidth` → 클래스 추가 패턴. 배지/스탯 팝은 React `key` 재마운트.
- **랜덤 콘텐츠는 클라이언트에서만 생성**: 초기 타깃은 결정적(빈 문자열 또는 고정 항목)으로 SSR하고, mount effect에서 `loadTarget`으로 랜덤 로드 — hydration mismatch 방지.
- **RAID의 HP 계산은 ref 미러**(`hpRef`/`ehpRef`)로 수행 후 setState — setState updater 안에서 사이드이펙트 금지.
- **테마**는 `.stage[data-theme]` CSS 변수(`--c1`, `--c2`, `--hot`, `--err`)와 셸 `THEMES` 배열의 엔진 색상 두 곳을 함께 수정.
- **오버드라이브**(콤보 25+)는 훅이 `fx.reportCombo`로 셸에 보고 → `data-overdrive` + `engine.overdrive`로 CSS/Canvas 양쪽 연출 강화.

## 게임 규칙 (변경 시 PLANNING.md와 동기화)

- WPM = 정확 글자 ÷ 5 ÷ 경과 분. Accuracy = 정답 키 ÷ 전체 키 (Backspace 제외). 콤보 마일스톤 5/10/25/50/75/100, 오타 시 0.
- 타깃 전체 정확 일치 시 완료 — 오타는 Backspace로 수정해야 진행.
- RAID 밸런스: 적 함선 HP `18+wave*8`(5웨이브 보스 ×1.8), 공격 주기 `max(7-wave*0.35, 3)`초, 공격 12(보스 18), 오타 피해 8, 공격 데미지 = 단어 길이(노미스 크리티컬 ×2), 웨이브 클리어 +10 회복. PLANNING.md §4.5 표와 동기화.
- RAID 컨셉은 우주 함대전(스타워즈풍), **세로 전장** — 적 위/플레이어 아래, 위로 쏘는 구도. 기체는 전부 인라인 SVG(`components/Ships.tsx`, 이모지 금지)로 어두운 선체+네온 아웃라인 스타일, 색은 래퍼의 `--ec` CSS 변수로 주입(적 `--c2`, 보스 `--err`, 플레이어 `--c1`). 스타필드는 아래로 드리프트, 웨이브 클리어 시 `data-warp`로 워프 스트릭 — "격추하면 전진" 연출 유지할 것.
- 콘텐츠: QUOTES는 dummyjson API(3초 타임아웃, ASCII 필터) 실패 시 로컬 풀 폴백 — **외부 API는 반드시 로컬 폴백 유지**.
- **번역은 런타임 MT 금지, 큐레이션 데이터 내장** (PLANNING.md §4.6): 단어는 `dictionary.ts`(words.ts 전 단어 커버 — 단어 추가 시 사전도 함께), 명언/장문은 `tr` 필드(Tr 타입이 5개 언어 전부 강제). 번역 언어 선택 시 QUOTES는 번역 없는 온라인 풀 대신 로컬 풀 사용. 언어 선택은 `localStorage("nta-lang")`에 저장.

## 성능/접근성 제약

- devicePixelRatio는 2로 캡. 파티클 수는 `engine.intensity`(FX 슬라이더)로 스케일.
- **상시 애니메이션은 transform 전용**: 스타필드(`.sf` translateY), RAID 게이지(scaleX), 화염(scaleY) — `background-position`/`width` 애니메이션은 매 프레임 리페인트/리레이아웃을 유발해 금지. 상시 애니메이션 레이어에만 `will-change: transform`.
- **셸은 콤보 숫자를 상태로 저장하지 않는다**: `reportCombo`는 `overdrive` 불리언만 setState — 콤보 값을 저장하면 매 키 입력마다 셸 전체가 리렌더된다.
- **모바일 타이핑**: 셸의 숨김 input(`.mobile-input`, 아레나 탭 시 포커스)이 가상 키보드 입력을 합성 keydown으로 재생. 센티널 공백 1칸으로 Android 백스페이스 감지, `data-nta-mobile` 가드로 useTyping의 이중 처리 방지(Enter/Escape는 통과). 이 파이프라인을 깨뜨리지 말 것.
- `prefers-reduced-motion`: 배경/장식 반복 애니메이션 CSS에서 제거 + 초기 FX 강도 25. RAID 공격 게이지 애니메이션은 게임플레이 정보이므로 유지. 이 동작을 깨뜨리지 말 것.
- AudioContext는 첫 입력(사용자 제스처)에서 lazy 생성 — 모듈 최상위 생성 금지.
- 실제 텍스트는 항상 DOM 유지, 색상 외 밑줄/배경 병행. 화상 키보드는 `aria-hidden`.
