# Neon Type Arena

키 입력마다 파티클, 충격파, 콤보, 글로우, Web Audio 효과가 반응하는 영문 타자 연습 페이지입니다.

**🌐 라이브 데모: https://cpk0709.github.io/dohadena_typing/**

`main` 브랜치에 푸시하면 GitHub Actions가 자동으로 GitHub Pages에 배포합니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 여세요.

## 모드

| 모드 | 설명 |
|---|---|
| **DRILL** | 손가락 위치 교정. 화상 키보드가 다음 키와 담당 손가락을 색상으로 가이드 |
| **WORDS** | 단어 세트 연속 타이핑. EASY/MEDIUM/HARD/MIX 난이도 |
| **QUOTES** | 명언·영화 대사. 공용 API(dummyjson) 연동 + 오프라인 폴백 |
| **LONGFORM** | 고전 소설 도입부 장문 타이핑 (오만과 편견, 모비 딕 등) |
| **RAID** | 타이핑 우주 함대전. 단어를 쳐서 적 함선에 레이저 공격, 오타·공격 게이지에 피격, HP 0이면 게임 오버 |

## 주요 조작

- 바로 영문 타이핑 시작
- `Backspace`: 한 글자 삭제
- `Esc`: 현재 줄 초기화
- 완료 후 `Enter`: 다음 문장/재도전
- 상단: 모드 탭, 컬러 테마, 사운드 전환
- 하단 슬라이더: FX 강도 조절
