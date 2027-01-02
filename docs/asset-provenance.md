# 자산 제작 기록 (asset provenance) — GamesOnDevice

기준일: 2027-01-02 · 캐시 버전 `20270102a` · 배포 `https://feelandbe-creator.github.io/cool-my-brain/` · 저장소 `feelandbe-creator/cool-my-brain`

이 문서는 사이트에 들어 있는 **이미지·아이콘·카드 그림·패 도안·퍼즐 도안·샘플 파일**이 어떻게 만들어졌는지(자체 SVG / 사진을 다시 그린 자체 SVG / 생성 스크립트 후 검증 / 코드로 직접 작성), 언제 만들어졌는지, 원본이 어디 있는지를 자산마다 기록합니다. 기록이 없는 자산은 `'기록 없음'`으로 적습니다 — **현재 기록 없음: 0건**.

> **'기록 없음 0건'은 이 문서의 목록표에 자산마다 제작 방식·제작일·경로를 빠짐없이 적었다는 뜻(목록 기입 상태)입니다.** 저장소 밖 원본의 실재, 촬영·제작 주체, 사용 허락 같은 **원본 권리 확인 상태는 별도이며 §8에 따로 적습니다.** 목록에 기록이 있다고 해서 원본 권리가 확인된 것은 아닙니다.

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
| OG 대표 이미지 | `assets/og-cover.png` (1200×630) | **자체 생성 스크립트**(Pillow) — 제목·슬로건 글자와 자체 아이콘을 조판. 글자 렌더 글꼴은 `LiberationSerif-Bold.ttf`(Liberation Serif Bold 2.1.5 · SIL OFL 1.1 · `/usr/share/fonts/truetype/liberation/`)와 `NotoSansCJKkr-Regular.ttf`(Noto Sans CJK KR Regular 2.004 · SIL OFL 1.1 · `/usr/share/fonts/pickle-hwp/`) 두 파일이며, 글꼴 파일은 저장소·사이트에 배포하지 않음. 2027-01-02에 `tools/make_og.py` 재실행 결과가 배포 PNG와 바이트 동일함을 확인(164,759 bytes · SHA-256 `99e21640…`). dpkg 패키지 버전·Noto 파일 설치 출처는 미확인([CREDITS_AND_RIGHTS.md](../CREDITS_AND_RIGHTS.md) 부록 참고) | 2026-12-30 (2027-01-01 `v=20270101a` 문구 갱신) | `tools/make_og.py` |

## 2. 카드 그림

| 자산 | 위치 | 제작 방식 | 제작일 | 원본 파일 경로 |
|---|---|---|---|---|
| 카드 앞면 52장 무늬·핍·에이스·인물(J/Q/K) | `assets/games-common.js` (`SUIT_PATHS`, `pipArtSVG`, `courtArtSVG`, `suitSVG`) | **코드로 직접 작성한 자체 SVG** — 무늬 4종 path, 2~10 핍 배열, A 큰 무늬, J/Q/K 코트 카드를 SVG로 그림. 외부 이미지·라이브러리 없음 | 2026-12-24 ~ 12-25 | `assets/games-common.js` |
| 카드 뒷면 '팔각 별·나침반' 도안(기본 클래식 네이비) | `assets/card-back-octagram.svg` (3,669 bytes, SHA-256 `9f259c23e7b2cf6212176276c70009fb9a82c9843df2ca2f31908950ca659e8a`) | **코드로 직접 작성한 자체 기하학 SVG** — 운영자(정준 님)가 승인한 2안 `option-2-octagram.svg`를 그대로 배치. 바탕 그라데이션·금색 이중 테두리·팔각 별·나침반 문양·네 모서리 다이아몬드를 한 파일에 담은 완결형 SVG(viewBox 0 0 100 140), 도형 31개(rect 6 · circle 3 · line 16 · polygon 6). 외부 이미지·AI 생성 이미지·이전 시안 좌표 0 | 2026-12-31 (`v=20261231b`) | `assets/card-back-octagram.svg` ← 작업 폴더 `work/card-back-original/option-2-octagram.svg`(저장소 밖 시안 폴더, 바이트 동일 · SHA-256 일치) · 생성 스크립트 `work/card-back-original/make_cards.py` |
| 카드 뒷면 테마 5종 (기본 클래식 네이비 · 한지 아이보리 · 다크 에메랄드 · 밤하늘 · 로얄 골드) | `assets/styles.css` (`.playing-card.back`, `.card-flip-cover` · `--back-art`) · 변형 SVG 4종 `assets/card-back-octagram-hanji.svg`(4,323 B) · `-emerald.svg`(3,699 B) · `-nightsky.svg`(3,935 B) · `-gold.svg`(3,687 B) | **자체 CSS + 위 완결형 SVG의 팔레트 변형** — 기본 `classic`은 승인 SVG(`assets/card-back-octagram.svg`) 그대로, 나머지 4종은 같은 도형(좌표·도형 수 동일)의 색·테두리·문양 대비만 바꾼 변형 SVG를 배경 한 장으로 사용. 한지 아이보리=종이 결 가로줄 · 밤하늘=별가루 점 3개를 변형 SVG 안에 포함 | 2026-12-31 (`v=20261231b`) | `assets/styles.css` · `assets/card-back-octagram.svg` (변형은 `work/card-back-original` 계열 도형을 그대로 사용) |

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

- 없음 (**0건**). 위 18개 묶음 모두 제작 방식·제작일·원본 경로 기록이 있습니다. 이 항목은 **목록 기입 상태**만을 뜻하며, 원본 권리 확인 상태는 §8과 [권리 후속 기록](rights-followup-2026-12-31.md)을 봅니다.
- 이 문서에 없는 새 자산을 추가할 때는 먼저 이 표에 기록을 남기거나, 기록할 수 없으면 자체 SVG로 새로 그려 교체합니다.

## 8. 원본 권리 확인 상태 (2026-12-31 확인)

§1~§6의 '원본 파일 경로' 칸에는 저장소 안의 결과물 경로가 적혀 있을 뿐, 그 결과물이 어디서 왔는지를 말해 주는 저장소 밖 원본의 권리가 확인됐다는 뜻이 아닙니다. 2026-12-31에 저장소 밖 원본 파일의 실재·크기·SHA-256·EXIF와 대화 기록을 확인해 비공개 증빙 표에 적었고, 공개할 수 있는 결과만 아래에 적습니다.

| 자산 | 저장소 밖 원본 | 원본에서 확인한 사실 | 원본 권리 확인 상태 |
|---|---|---|---|
| ~~카드 뒷면 귀면와 도안 `assets/card-back-gwimyeonwa.svg`~~ (2026-12-31 `v=20261231b` 제거) | 시안 이미지 JPEG 1328×1872, 1,028,290 bytes, SHA-256 `5b7905168e15ed55…`(같은 내용의 파일 두 경로 확인), EXIF 없음 | 2026-12-30 사용자 첨부. 벡터화 스크립트 출력 해시가 배포 SVG와 일치(윤곽 92개·점 3,991개, 102,772 bytes, SHA-256 `ac0d75a3c30ccde2…`). **2026-12-31 `v=20261231b`에 `assets/card-back-gwimyeonwa.svg`를 저장소·활성 CSS에서 제거**하고, 카드 뒷면은 100% 자체 코드 기하학 SVG `assets/card-back-octagram.svg`(도형 31개, SHA-256 `9f259c23…`)로 교체 | 미확인(제거 전 기록) — 시안의 제작 주체와 이용 허락 범위 기록 없음. 현재 저장소·사이트에 이 시안·벡터화 파일은 포함되지 않음 |
| 아이콘 `assets/favicon.svg` 및 파생 PNG·`tools/icon-source-1024.png` | 아이폰 홈 화면 스크린샷 JPEG 946×2048, 371,529 bytes, SHA-256 `654204aaa3f07da4…`, EXIF는 가로·세로 픽셀 크기만 | 2026-12-30 사용자 지시와 함께 첨부. 화면 속 아이콘은 2026-12-25 자체 제작 아이콘(v=20261225e)과 같은 구성. 스크린샷 자체와 화면의 다른 앱 아이콘은 저장소 자산에 쓰지 않음 | 아이콘 도안은 자체 제작 아이콘과 같은 구성으로 확인(스크린샷은 참고용, 저장소 미포함) |
| 코드·퍼즐·게임 도안 | 비공개 백업의 이전 저장소 이력 110 커밋(2026-12-21~12-29) | 첫 게임 커밋 2026-12-21, 자체 SVG 아이콘 2026-12-24, 아이보리 타일·스페이드 아이콘 2026-12-25 등 제작 이력 존재 | 현 공개 저장소 첫 커밋(ca1afbf, 2026-12-29)만으로는 과거 창작 시점을 증명하지 않음. 과거 이력은 비공개 백업에 있음 |

- 원본 파일 전체 표(경로·해시·촬영·생성 주체·날짜와 근거·사용 서비스 약관·타인 자료 여부·허락 범위·현재 배포 파생물·확인자·상태)는 작업 공간의 비공개 증빙 파일에 보관하며 저장소에 넣지 않습니다.
- 카드 뒷면은 2026-12-31 `v=20261231b`에 100% 자체 코드 기하학 SVG '팔각 별·나침반'(`assets/card-back-octagram.svg`, 도형 31개)으로 교체했고, 위 시안 이미지를 벡터화한 `assets/card-back-gwimyeonwa.svg`는 저장소·사이트에서 제거했습니다. 이 기록은 자산 교체 사실이며, 권리 문제가 모두 해소되었거나 법적으로 안전하다는 판단이 아닙니다.
- 2026-12-31 `v=20261231c`: 새 자산 없음 — 카드 뒷면 해금 조건 상수(`BACK_UNLOCK`) 변경, 해금 토스트 [바로 적용] 버튼(`assets/games-common.js`·`assets/styles.css`), 홈 미리보기 미세 애니메이션(`tools/build_pages.py`의 `_pv_*` 빌더와 `assets/styles.css`의 자체 CSS 키프레임 — 외부 이미지·스크립트·SMIL 0, 기존 자체 SVG 도형만 사용). 카드 뒷면 `assets/card-back-octagram*.svg`(SHA-256 `9f259c23…`) 도안과 2026-12-31 `v=20261231b`에 제거한 `assets/card-back-gwimyeonwa.svg` 기록은 그대로입니다.
- 2026-12-31 `v=20261231d`: 새 자산 없음 — 홈 게임 카드 12종 "미니 플레이" 모션(`tools/build_pages.py`의 `_pv_*` 빌더가 그리는 자체 SVG 도형 — 4각 별 path `_PV_STAR`, 링·선·카드 — 와 `assets/styles.css`의 자체 CSS 키프레임 `pv*`만 사용). 외부 이미지(GIF 포함)·스프라이트·외부 스크립트·SMIL 0, 기존 자체 카드·패·아이콘 도안 그대로입니다.
- 2026-12-31 `v=20261231e`: 새 자산 없음 — 홈 게임 카드 두 동작 모션 개편(프리셀·클론다이크·스파이더·피라미드·스도쿠·기억력 카드)과 스도쿠 다크 색 구분은 `tools/build_pages.py`의 `_pv_*` 빌더가 그리는 자체 SVG 도형(4각 별 `_PV_STAR`·링·글로우·스윕 그라데이션·clipPath)과 `assets/styles.css`의 자체 CSS 키프레임 `pv*`, `js/sudoku.js`의 클래스 추가만 사용했습니다. 외부 이미지(GIF 포함)·스프라이트·외부 스크립트·SMIL 0, 기존 자체 카드·패·아이콘 도안 그대로입니다.
- 2026-12-31 `v=20261231f`: 새 자산 없음 — 도메인 이전 전 수정(1·2·3·5·6). 백업 파일(.json)에 이어하기 판 포함(새 파일 없음 · 기존 localStorage `md:<게임>:save` 값 그대로), 복원 토스트 상단 슬림 바(CSS `#toast.toast-top`), 도구줄 고정(CSS sticky + `::before`), 이전 판 복원 배지(자체 CSS 배지), 스파이더 초기 배분은 기존 자체 카드·CSS 전환만 사용. 외부 이미지·스크립트·폰트·라이브러리 0. 아이콘(4번)은 변경하지 않음.

- 2027-01-01 `v=20270101a`: 브랜드 전환(`Cool My Brain` → `GamesOnDevice`, 슬로건 `설치와 가입 없이, 뇌를 위한 건강한 휴식`)과 함께 **로고 1안(딥그린 클래식 계승 — 금빛 4각 별 스파클 제거)** 자산을 다시 만들었습니다. `assets/favicon.svg`(128×128 SVG: 딥그린 둥근 사각 배경 `#236f4f→#16543c→#0b2e24` · 아이보리 둥근 사각 타일 `#fbf6e9/#f0e7d2/#cdb894`·`#fffdf7/#f9f2e3/#eee2c8` · 초록 스페이드 `#3f9068→#2a7753→#1e5c41→#133f2c` · 왼쪽 어깨 광택 `#a9d6bd`) · `tools/icon-source-1024.png` · `assets/icon-512.png` · `assets/icon-192.png` · `assets/apple-touch-icon.png` · `assets/og-cover.png`(문구 2줄 갱신)를 새로 생성했습니다. 2026-12-30 `v=20261230d` 도안의 금빛 스파클(`#fae9ae→#c99e52`, 경로 `M77.6 42.8 …`)과 `spark` 그라데이션은 제거했습니다. 외부 이미지·AI 이미지·타 브랜드 트레이싱은 새로 들이지 않았습니다(로고 1안은 2027-01-01 `deliverables/god-brand-proposals/logo-1.svg` 시안을 기반으로 손으로 쓴 SVG 경로만 사용).

- 2027-01-02 `v=20270102a`: 새 자산 없음 — 공개 권리 안내 문구 완화(`credits.html` 2문장 · `about.html` 같은 문장 1곳). `assets/og-cover.png` 제작 글꼴 두 파일의 경로·버전·라이선스(SIL OFL 1.1) 표기를 위 §1 OG 행에 보강하고 재현 렌더 일치를 확인했습니다.


