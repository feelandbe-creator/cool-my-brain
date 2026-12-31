# 자산 제작 기록 (asset provenance) — Cool My Brain

기준일: 2026-12-30 · 캐시 버전 `20261231a` · 배포 `https://feelandbe-creator.github.io/cool-my-brain/` · 저장소 `feelandbe-creator/cool-my-brain`

이 문서는 사이트에 들어 있는 **이미지·아이콘·카드 그림·패 도안·퍼즐 도안·샘플 파일**이 어떻게 만들어졌는지(자체 SVG / 사진을 다시 그린 자체 SVG / 생성 스크립트 후 검증 / 코드로 직접 작성), 언제 만들어졌는지, 원본이 어디 있는지를 자산마다 기록합니다. 기록이 없는 자산은 `'기록 없음'`으로 적습니다 — **현재 기록 없음: 0건**.

## 0. 목록 수 대조표

| 구분 | 자산/도안 묶음 | 기록 항목 | 기록 없음 |
|---|---:|---:|---:|
| 이미지·아이콘 파일 (`assets/`, `tools/icon-source-1024.png`) | 6 | 6 | 0 |
| 카드 그림 (앞면·뒷면) | 3 | 3 | 0 |
| 마작·사천성 패 도안 | 2 | 2 | 0 |
| 퍼즐·시드 도안/뱅크 (로직 그리드·크로스 섬·지뢰찾기·카드 게임 시드 풀) | 4 | 4 | 0 |
| 기타 (효과음·집중 사운드, 글꼴, 홈 미리보기 SVG) | 3 | 3 | 0 |
| **합계** | **18** | **18** | **0** |

> 로직 그리드 도안 106종은 묶음 1개로 세되, 개별 내역은 §5의 표(손으로 직접 입력 29종 · 생성 스크립트 77종)로 분리해 적었습니다.

## 1. 이미지·아이콘 파일

| 자산 | 파일 | 제작 방식 | 제작일 | 원본 파일 경로 / 근거 |
|---|---|---|---|---|
| 브랜드 파비콘 | `assets/favicon.svg` (128×128 SVG) | **사진을 다시 그린 자체 SVG** — 운영자 홈 화면 아이콘 사진(`IMG_7735`)의 구성을 참고해 딥그린 둥근 사각 배경 + 아이보리 둥근 타일 + 초록 스페이드 + 금빛 4각 스파클을 SVG 도형·path로 새로 그림 | 2026-12-30 (`v=20261230d`) | `assets/favicon.svg` (원본 SVG 자체) |
| PWA 아이콘 192 | `assets/icon-192.png` | 자체 SVG를 렌더해 축소 (Chromium 캔버스 → Pillow LANCZOS) | 2026-12-30 (`v=20261230d`) | `tools/make_icons.py` ← `assets/favicon.svg` |
| PWA 아이콘 512 | `assets/icon-512.png` | 위와 같음 | 2026-12-30 (`v=20261230d`) | `tools/make_icons.py` ← `assets/favicon.svg` |
| 홈 화면 아이콘 | `assets/apple-touch-icon.png` (180×180) | 위와 같음 | 2026-12-30 (`v=20261230d`) | `tools/make_icons.py` ← `assets/favicon.svg` |
| 아이콘 원본(고해상도) | `tools/icon-source-1024.png` | 자체 SVG를 1024×1024로 렌더 | 2026-12-30 (`v=20261230d`) | `assets/favicon.svg` |
| OG 대표 이미지 | `assets/og-cover.png` (1200×630) | **자체 생성 스크립트**(Pillow) — 제목·슬로건 글자와 자체 아이콘을 조판 | 2026-12-30 | `tools/make_og.py` |

## 2. 카드 그림

| 자산 | 위치 | 제작 방식 | 제작일 | 원본 파일 경로 |
|---|---|---|---|---|
| 카드 앞면 52장 무늬·핍·에이스·인물(J/Q/K) | `assets/games-common.js` (`SUIT_PATHS`, `pipArtSVG`, `courtArtSVG`, `suitSVG`) | **코드로 직접 작성한 자체 SVG** — 무늬 4종 path, 2~10 핍 배열, A 큰 무늬, J/Q/K 코트 카드를 SVG로 그림. 외부 이미지·라이브러리 없음 | 2026-12-24 ~ 12-25 | `assets/games-common.js` |
| 카드 뒷면 귀면와 도안 | `assets/card-back-gwimyeonwa.svg` (약 100KB) | **사진을 다시 그린 자체 SVG(벡터화)** — 운영자(정준 님)가 확정한 귀면와 계열 네모 기와 시안 사진을 순수 SVG `<path>`로 옮겨 그림. CSS 마스크(`--gw-mask`)로 사용 | 2026-12-30 (`v=20261230c`) | `assets/card-back-gwimyeonwa.svg` ← 운영자 확정 시안 사진(`attachments/2026-12-30/photo-*.jpg`, 저장소 밖) |
| 카드 뒷면 테마 5종 (기본 클래식 네이비 · 한지 아이보리 · 다크 에메랄드 · 밤하늘 · 로얄 골드) | `assets/styles.css` (`.playing-card.back`, `.card-flip-cover`) | **자체 CSS + 위 SVG 마스크** — 배경 그라데이션·금색 이중 테두리·시인성 배킹(`--back-plate`)을 CSS로 조합. 기본 테마 `classic`은 쪽빛 네이비(`#1c325e→#0f1d3a`) | 2026-12-30 (`v=20261230c`~`e`) | `assets/styles.css` · `assets/card-back-gwimyeonwa.svg` |

## 3. 마작 패 · 사천성 패 도안

| 자산 | 위치 | 제작 방식 | 제작일 | 원본 파일 경로 |
|---|---|---|---|---|
| 마작 패 42종 (만수·통수·삭수 27 + 바람 4 + 삼원 3 + 화패 4 + 계절 4) | `js/mahjong.js` (`wanFace`, `dotFace`, `bamFace`, `KINDS`) | **코드로 직접 작성한 자체 SVG** — 글자·구·대나무·꽃 모양을 SVG 도형으로 그림 | 2026-12-24 ~ 12-25 | `js/mahjong.js` |
| 사천성 패 36종 | `js/shisensho.js` (마작 패 도안 `KINDS` 34종 + 화패 계열 재사용) | 위 마작 패 자체 SVG를 그대로 사용 | 2026-12-24 ~ 12-25 | `js/mahjong.js` → `js/shisensho.js` |

## 4. 퍼즐 뱅크 · 시드 풀

| 자산 | 위치 | 제작 방식 | 제작일 | 원본 파일 경로 |
|---|---|---|---|---|
| 크로스 섬(합 맞추기) 퍼즐 뱅크 106판 | `js/sum-island-puzzles.js` | **자체 생성 스크립트**로 생성 후 유일해(백트래킹 솔버)·논리 풀이(조합 후보 소거 전파) 검증 | 2026-12-26 | `tools/build_sum_island_puzzles.py` |
| 지뢰찾기 무추측 판 풀 | `js/mine-field-pool.js` | **자체 생성 스크립트**로 대표 칸별 지뢰 배치를 미리 생성, 제약 풀이(`logicSolve`)로 통과한 판만 수록 | 2026-12-26 | `tools/build_noguess_pool.py` |
| 카드 게임 검증 시드 풀 (프리셀 · 클론다이크 1·3장 · 스파이더 1·2·4무늬) | `js/free-cells.js`, `js/klondike.js`, `js/spider.js` (`VERIFIED_POOL*`) | **자체 해법 검증기**로 풀리는지 확인한 시드만 고정 수록 | 2026-12-24 ~ 12-25 | `tools/build_verified_pools.py` |
| 오늘의 3분 한 수 문제 (스도쿠 · 오목 · 사천성) | `js/daily-puzzle.js`, `js/sudoku.js` | **코드로 직접 작성한 자체 생성·검증기** — 날짜 시드로 매일 새 문제를 만들고 유일해·결정적 추론을 확인 | 2026-12-24 ~ 12-25 | `js/daily-puzzle.js`, `js/sudoku.js`, `js/gomoku.js` |

## 5. 로직 그리드 도안 106종 — 손으로 직접 입력 vs 생성 스크립트

`js/logic-grid.js`의 `RAW_BANK`에 들어 있는 픽셀 그림 도안(5×5 입문 8 · 10×10 보통 90 · 15×15 어려움 8 = **106종**)은 두 갈래로 만들었습니다.

| 구분 | 수 | 제작 방식 | 제작일 | 원본 경로 |
|---|---:|---|---|---|
| 손으로 직접 입력한 도안 — 입문 5×5 8종 (하트·십자가·나무·집·별·화살표·왕관·편지) | 8 | 사람이 도트 문자열(`art`)을 직접 작성. 제작 기록: 2026-12-25 사이트 제작 과정에서 손으로 입력하고, 컴퓨터로 '유일 해답 + 줄 논리만으로 완성 가능'을 확인한 그림만 수록 | 2026-12-25 | `js/logic-grid.js` `RAW_BANK.easy` |
| 손으로 직접 입력한 도안 — 보통 10×10 기본 13종 (하트·우산·배·나무·물고기·버섯·집·달·사과·꽃·음표·열쇠·물음표) | 13 | 위와 같음(손으로 입력) | 2026-12-25 | `js/logic-grid.js` `RAW_BANK.medium` (앞 13종) |
| 손으로 직접 입력한 도안 — 어려움 15×15 8종 (로켓·여우·고래·성·나비·집·안경·별) | 8 | 위와 같음(손으로 입력) | 2026-12-25 | `js/logic-grid.js` `RAW_BANK.hard` |
| **손으로 직접 입력 합계** | **29** | | | |
| 생성 스크립트 도안 — 보통 10×10 무늬 14~90 (이름 '무늬 14'~'무늬 90') | 77 | **생성 스크립트** `tools/build_logic_grid_daily.py`의 무작위 밀기(담금질) 탐색으로 생성 → 각 도안이 '줄 논리 전파'만으로 끝까지 풀리는지 검증해 코드에 수록 | 2026-12-26 (`v=20261226d`) | `tools/build_logic_grid_daily.py` → `js/logic-grid.js` `RAW_BANK.medium` |
| **전체** | **106** | 생성 77 · 손 입력 29 · 교체 0 | | |

- 손으로 입력한 29종은 제작 방식(사람이 직접 도트를 입력, 2026-12-25)과 원본 경로(`js/logic-grid.js` `RAW_BANK`)를 위 표에 기록했으므로 **다시 그려 교체한 도안은 없습니다(교체 0종)**.
- `tools/build_logic_grid_daily.py verify`로 106종 모두의 줄 논리 완주를 다시 확인할 수 있습니다.

## 6. 기타

| 자산 | 위치 | 제작 방식 | 제작일 | 원본 파일 경로 |
|---|---|---|---|---|
| 효과음·집중 사운드 | `assets/games-common.js` (`MD.sound`, 집중 사운드 8종) | **자체 Web Audio API 실시간 합성** — 오실레이터·필터·노이즈로 코드에서 만듦. 오디오 파일 없음 | 2026-12-24 ~ 12-25 | `assets/games-common.js` |
| 글꼴 | `assets/styles.css` (`--font`) | **글꼴 파일 배포 없음** — 기기 시스템 글꼴 스택(`Pretendard`, `Apple SD Gothic Neo`, `Noto Sans KR`, `Malgun Gothic` 등 이름만 지정) | 2026-12-24 | `assets/styles.css` |
| 홈 게임판 미리보기 SVG 12종 | `tools/build_pages.py` (`_pv_*` 함수) | **코드로 직접 작성한 자체 SVG** — 게임판 미니어처를 도형으로 그려 HTML에 인라인 | 2026-12-25 ~ 12-30 | `tools/build_pages.py` |

## 7. 기록이 없는 자산

- 없음 (**0건**). 위 18개 묶음 모두 제작 방식·제작일·원본 경로 기록이 있습니다.
- 이 문서에 없는 새 자산을 추가할 때는 먼저 이 표에 기록을 남기거나, 기록할 수 없으면 자체 SVG로 새로 그려 교체합니다.
