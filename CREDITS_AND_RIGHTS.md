# Cool My Brain — 출처 · 라이선스 · 권리 정리 (CREDITS_AND_RIGHTS)

기준일: 2026-12-29 · 대상: `projects/classic-games/` (배포: `https://feelandbe-creator.github.io/cool-my-brain/` · 저장소 `https://github.com/feelandbe-creator/cool-my-brain`) · 캐시 버전 `20261229g`
저장소 라이선스: 루트 `LICENSE` 파일 (사이트 콘텐츠 — 무단 복제·재배포 금지 · 게임 규칙·아이디어와 구체적 표현(코드·그래픽·문구)은 구분되며 권리 범위 및 공개 알고리즘은 아래 추가 검토 참고)
브랜드 · 슬로건: **Cool My Brain** · **뇌를 위한 건강한 휴식** (2026-12-28 이전 이름 `Hey, My Brain!`에서 교체. 주소는 아직 GitHub Pages URL 그대로 사용)
운영 원칙: **사이트의 코드·그래픽·효과음을 관리**하고, 외부 CDN·폰트·이미지·라이브러리를 불러오지 않습니다. 사이트는 자체 작성한 코드와 그림(SVG·CSS·생성 PNG)을 사용합니다.
게임 규칙 자체는 오래된 전통 게임의 아이디어에 바탕을 두었으며, 구현 코드와 그래픽의 제작 설명은 아래에 기록하되, 독립 창작 여부는 별도 증빙 대상입니다. 아래의 권리 정리는 사이트 운영자의 자체 점검 기록일 뿐 법률 자문이 아닙니다.

## 추가 검토 및 정정 — 2026-12-29

이 문서의 '자체 제작', '복제 없음', '상업 이용 가능' 표시는 기존 제작 설명이며, 파일에 코드나 SVG가 들어 있다는 사실만으로 독립 창작·권리 귀속·비침해가 입증되지는 않습니다. 외부 라이브러리를 로드하지 않는 것과 공개 알고리즘·코드를 참고하지 않는 것은 별개입니다. 아래 제한 사항이 기존 표의 단정보다 우선합니다.

- `assets/games-common.js`의 `mulberry32`는 공개된 Mulberry32 알고리즘과 동일한 상수·연산 구조를 사용합니다. 공개 JavaScript 참고 구현: [bryc/code](https://github.com/bryc/code/blob/master/jshash/PRNGs.md#mulberry32), 해당 문서 표기: Public domain. 원 알고리즘: Tommy Ettinger. 실제 작성 시 참조한 경로는 제작 기록 확인이 필요합니다. 이 알고리즘/공개 구현에 사이트의 독점 권리를 주장하지 않습니다. 시드와 게임 기록 호환을 위해 연산은 변경하지 않았습니다.
- Sudoku를 모든 국가에서 권리 제한 없는 일반 명칭으로 단정하지 않습니다. [Nikoli 공식 안내](https://www.nikoli.co.jp/ja/copyright/)에는 일본의 Sudoku 등록상표(제9·28·41류 등)가 기재되어 있습니다. 이 사실만으로 한국에서의 침해 여부를 판단하지 않으며, 서비스 대상 국가의 등록·지정상품·사용태양 확인이 필요합니다.
- Cool My Brain 및 로고의 KIPRIS/WIPO 등 공식 등록부 유사상표 조사는 완료되지 않았습니다. 일반 웹 검색은 상표 사용 가능 확인을 대신하지 않습니다.
- 아이콘 원본, 픽셀 도안, 카드/패 SVG, 설명문은 제작 원본·참조 자료·AI 사용 시 서비스/생성일/적용 약관을 별도 보존해야 합니다. 현재 소스와 기존 자체 설명만으로 외부 작품과의 비유사성을 보증하지 않습니다.
- 사이트 운영자가 실제 보유한 권리만 유보하며 공개 알고리즘·제3자 자료·법이 허용하는 이용에 독점권을 주장하지 않습니다.

## 1. 요약표

| 구분 | 내용 | 출처 / 제작 | 라이선스 · 상업 이용 | 자체 제작 | 비고 |
|---|---|---|---|---|---|
| 게임 구현 코드 (HTML/CSS/JS) | 12종 게임·홈·오늘의 3분 한 수·공략 데모·PWA(service worker) | 자체 작성 (2026-12-21 ~ 12-25 · 2026-12-29 이름·디자인 정리) | 소유·운영: 사이트 운영자. 외부 라이브러리 MIT/Apache/GPL 코드 없음 | 자체 작성 | 빌드 도구 `tools/build_pages.py`, `tools/build_verified_pools.py`, `tools/build_noguess_pool.py`, `tools/build_sum_island_puzzles.py`, `tools/build_logic_grid_daily.py`도 자체 작성. HTML·sitemap.xml·sw.js·manifest.json은 `tools/build_pages.py`가 생성 |
| 트럼프 카드 디자인 | 4색(♠♥♦♣) 카드 앞·뒤(카드 뒷면 5종), 모서리 인덱스, 무늬 배지, J·Q·K 인물화 — 전부 코드로 그린 SVG·CSS | 자체 작성 (2026-12-23 "실감 카드 아트") — J·Q·K 코트 인물화는 `assets/games-common.js`의 `courtArtSVG`가 SVG 문자열로 직접 그림 | 자체 작성 · 상업 이용 가능 | 자체 작성 | 전통 트럼프 문양에서 출발한 자체 도형. 외부 카드 세트·덱 이미지·벡터를 가져오지 않았고, 카드 앞뒤 모든 그림이 `assets/games-common.js`의 SVG 함수와 CSS로만 그려지며 이미지 파일이 아닙니다 |
| 마작패 · 사천성 패 | 패 앞면 글자·무늬 SVG 42종(만수·통수·삭수 27 + 바람 4 + 삼원 3 + 화패 4 + 계절 4), 패 배면 | 자체 작성 — `js/mahjong.js`의 `wanFace`·`dotFace`·`bamFace`·`windFace`·`whiteDragonFace`·`flowerFace`·`seasonFace`와 `js/shisensho.js`의 자체 SVG 함수가 패 그림을 문자열로 그리며, 사천성 패 36종도 `js/shisensho.js`의 자체 함수로 그림 | 자체 작성 · 상업 이용 가능 | 자체 작성 | 전통 마작 문양(一~九, 中·發·白, 동·남·서·북 등)을 단순 도형으로 새로 그린 것. 상용 마작 게임·앱의 타일 세트 이미지·아트워크를 쓰지 않았습니다 |
| 아이콘 · 파비콘 · PWA 아이콘 · 로고 | 게임별 아이콘 SVG, `favicon.svg`, `icon-192/512.png`, `apple-touch-icon.png`, 헤더·사이드바 인라인 로고 | 제작자: 사이트 운영자. 2026-12-25 아이콘 시안 3안(딥 포레스트 그린 배경 · 아이보리 타일 · 에메랄드 스페이드 & 금빛 스파크)을 64×64 벡터 `favicon.svg`로 직접 작성하고, PWA 아이콘 3종은 원본 도안 `tools/icon-source-1024.png`(1024×1024, 운영자 자체 도안)을 `tools/make_icons.py`(Python Pillow `LANCZOS`)로 리샘플링. 헤더·사이드바 인라인 로고는 `tools/build_pages.py` `logo_mark()`가 같은 도안을 64×64 인라인 SVG로 재구성 | 자체 작성 · 상업 이용 가능 | 자체 작성 | 이모지(📌🔗💡 등)는 운영체제 글꼴 글리프로, 이미지 파일 아님. 헤더 `hmb-logo-h-*` · 사이드바 `hmb-logo-s-*` 그라데이션 id. 지뢰찾기 아이콘은 레이더 심볼로 자체 작성 |
| 게임판 미리보기 SVG · OG 대표 이미지 | 홈 카드의 작은 게임판 미리보기 12종, `assets/og-cover.png` (1200×630 — Cool My Brain · 뇌가 좋아하는 똑똑한 쉼표) | 제작자: 사이트 운영자. 미리보기 SVG는 `tools/build_pages.py`의 `_pv_*` 함수가 도형을 직접 그리고, `assets/og-cover.png`는 `tools/make_og.py`가 Python Pillow로 도형과 글자를 렌더링(아이콘은 자체 `assets/icon-192.png`, 글꼴 `LiberationSerif-Bold.ttf`·`NotoSansCJKkr-Regular.ttf`). 2026-12-29 `tools/build_pages.py`가 재생성 | 자체 작성 · 글꼴 라이선스는 아래 부록 참고 | 자체 작성 | 외부 일러스트·사진 미사용 · 글꼴 파일은 저장소·사이트에 배포하지 않고 이미지로만 렌더링 |
| 글꼴 | `assets/styles.css`의 `--font`: `"Pretendard", "Pretendard Variable", "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "Malgun Gothic", "맑은 고딕", "NanumGothic", system-ui, -apple-system, "Segoe UI", "Noto Color Emoji", sans-serif` 등 시스템 글꼴 스택 | 이용자 기기에 설치된 시스템 폰트 | 기기 폰트 라이선스에 따름 (사이트가 폰트 파일을 배포·호스팅하지 않음) | ➖ (미포함) | 웹폰트 파일·외부 폰트 CDN 없음 · `@font-face` 0건 |
| 효과음 · 집중 사운드 | 카드 이동·매치·승리음·바둑돌 소리, 빗소리·화이트노이즈 | Web Audio API 실시간 합성 (`assets/games-common.js`의 `MD.sound` — OscillatorNode·noise buffer·BiquadFilterNode로 생성) | 자체 작성 · 상업 이용 가능 | 자체 작성 | 녹음 파일·샘플·음원 라이브러리 미사용 |
| 홈·게임 UI 텍스트(규칙·공략·FAQ) | 각 게임 규칙 요약, 공략, FAQ, 인터랙티브 공략 | 자체 작성 | 자체 제작 | ✅ | 규칙 사실 확인을 위해 일반 백과·공식 규칙 설명을 참고하고 문장은 새로 씀 (아래 3항) |
| 지뢰찾기 추측 없는 판 풀 | `js/mine-field-pool.js` — 대표 칸별 무추측 지뢰 배치 | 자체 생성기로 사전 생성·검증 (`tools/build_noguess_pool.py`, 로컬 Playwright로 페이지를 열어 탐색) | 자체 작성 | 자체 작성 | 특정 상용 지뢰찾기의 리소스·코드·화면 디자인 미사용. 지뢰·위험 표시는 자체 레이더 핑 SVG, 숫자 색은 자체 팔레트 |
| 프리셀·클론다이크·스파이더 시드 풀 | `tools/build_verified_pools.py`가 자체 해법 검증기로 검증 | 자체 생성·검증 | 자체 제작 | ✅ | 외부 덱·시드 목록 복사 없음 |
| 오늘의 3분 한 수 문제 생성기 | 스도쿠 생성·단독/숨은 단독 추론, 오목 패턴 평가 엔진 | 자체 작성 (`js/daily-puzzle.js`) | 자체 제작 | ✅ | 날짜 시드 결정론 (같은 날 같은 문제) |
| 스도쿠 생성·해법 검증 | 자체 구현 백트래킹 풀이(유일해 검사)와 휴리스틱으로 매번 새로 만드는 퍼즐(쉬움·보통·어려움 3단계)과 날짜 시드 ‘오늘의 퍼즐’ | 자체 작성 (`js/sudoku.js`, `js/daily-puzzle.js`) | 자체 제작 | ✅ | **예제 퍼즐을 가져온 곳이 없습니다** — 어떤 스도쿠 문제집·앱·웹사이트의 퍼즐도 복사·변형하지 않았고, 모든 문제는 실행 시 자체 생성기로 만들며 유일해(답이 하나) 검증을 통과한 것만 냅니다 |
| 크로스 섬 (`js/sum-island.js`) 퍼즐 뱅크·힌트 엔진 | 입문 5×5 8판 · 보통 7×7 90판 · 어려움 9×9 8판(총 106판 · 보통 90판으로 데일리 90일분), 유일해·논리 풀이(단독·합 조합 추론) 검증, 3단계 이유 힌트, 배우기 튜토리얼 | 자체 작성 (`js/sum-island.js`, `js/sum-island-puzzles.js`, `tools/build_sum_island_puzzles.py`) | 자체 작성 · 상업 이용 가능 | 자체 작성 | 수록한 문제는 자체 생성기로 무작위 생성해 백트래킹 솔버(유일해)와 조합 후보 소거 논리 완주로 사전 검증한 것만 수록 |
| 로직 그리드 픽셀 그림 도안 (`js/logic-grid.js`) | 입문 5×5 8종 · 보통 10×10 90종(기본 13종 + 무늬 14~90 · 데일리 90일분) · 어려움 15×15 8종, 총 106종 픽셀 그림과 제목·색 | 자체 작성 (2026-12-25 · 보통 무늬 2026-12-26 추가) | 자체 작성 · 상업 이용 가능 | 자체 작성 | 도안 106종은 `tools/build_logic_grid_daily.py`로 자체 생성·검증했습니다 — 단서(행·열 숫자)는 그림에서 자동 계산하고, 줄 논리 전파로 끝까지 풀리는지 검증합니다 |
| 피라미드 카드 배치·규칙 (`js/pyramid.js`) | 시드 셔플 덱(52장), 28장 피라미드·덱·버린 카드 더미, 합 13 짝 판정, 재활용 2·5회, 3단계 힌트, 빛꽃 연출(공용) | 자체 작성 (2026-12-25) | 자체 작성 · 상업 이용 가능 | 자체 작성 | 전통 트럼프 카드와 전통 규칙을 바탕으로 하며, 카드 아트는 자체 제작 트럼프 카드 재사용 |
| 기억력 카드 (`js/memory.js`) | 자체 작성 트럼프 카드 SVG(52장, 해금형 카드 뒷면 5종) · 쉬움 4×3(6쌍) · 보통 4×4(8쌍) · 어려움 6×4(12쌍) 판, 뒤집기 3D·콤보, 틀리면 잠깐 보여주기, 3단계 이유 설명 힌트, 날짜 시드 오늘의 도전, 배우기 튜토리얼 | 자체 작성 (2026-12-25) | 자체 작성 · 상업 이용 가능 | 자체 작성 | 놀이 규칙은 오래된 ‘카드 짝 맞추기(Concentration)’ 규칙이며, 카드 그림·효과·힌트·문구는 전부 자체 작성입니다 |

## 2. 참고한 게임의 기원(규칙 참고 — 전통 놀이 아이디어)

게임 규칙(방법·승리 조건)은 일반적으로 저작권이 미치지 않는 아이디어·전통 놀이 영역으로 보며, 아래는 규칙 사실을 확인하기 위한 참고입니다. 명칭·상표·구체적 표현의 권리는 국가와 사용 방식에 따라 달라질 수 있으므로, 각 명칭의 상표권 상태를 법적으로 보증하지는 않습니다.
코드·그래픽·문장의 제작 설명은 아래와 같습니다. 특정 제품의 구체적 표현과의 대조 감정은 실시하지 않았습니다.

| 게임 | 규칙의 기원(참고) | 사용한 명칭·주의점 |
|---|---|---|
| 프리셀 | Paul Alfille(1978)이 고안한 공개 규칙의 카드 놀이 (전통 규칙) | 화면에는 한글 명칭 '프리셀'만 표기하며 영문 병기를 쓰지 않음. 상표 로고·아트워크 미사용 |
| 클론다이크 | 19세기 말부터 알려진 전통 솔리테어 규칙 | 일반 명칭 사용 |
| 스파이더 | 전통 솔리테어 변형 규칙 | 일반 명칭 사용 |
| 스도쿠 | Howard Garns(1979) 'Number Place'에서 유래, 1984년 일본에서 '스도쿠'로 보급된 규칙 | 문제는 생성기로 만들며, Sudoku 명칭의 국가별 상표 상태는 추가 검토 참고 |
| 지뢰찾기 | 1970~80년대 컴퓨터 게임으로 널리 퍼진 전통 추리 규칙 | 화면에는 한글 명칭 '지뢰찾기'만 표기. 특정 상용 지뢰찾기 제품의 그래픽(웃는 얼굴 단추·뾰족한 지뢰 아이콘·입체 회색 버튼·전통 숫자 색)·사운드·코드 미사용 — 레이더 아이콘·소프트 타일·자체 숫자 팔레트로 구성 |
| 마작 솔리테어 | 전통 마작패를 이용한 짝 맞추기 솔리테어 규칙 | 명칭 '마작 솔리테어' 사용 |
| 사천성 | 전통 마작패 짝 잇기 퍼즐 규칙 | 일반 명칭 사용 |
| 오목 · 금수 규칙 | 전통 오목 규칙과 금수 규칙(흑 3-3·4-4·장목 금지) | 규칙 그대로 구현, 문제·평가 엔진은 자체 작성. 화면 문구 '금수 규칙 (3·3·4·4·장목 금지)' |
| 크로스 섬 (`js/sum-island.js`) | 1950년 미국 Dell 매거진에서 소개된 숫자 빈칸 채우기 퍼즐 규칙(가로·세로 합계 단서, 한 구간 안 숫자 중복 금지) | 표시명은 '크로스 섬'만 사용(영문 병기 없음) — 주소 `sum-island.html`, 배포 파일명 `js/sum-island.js`·`js/sum-island-puzzles.js`, 내부 식별자까지 `sum-island`로 통일. 다른 회사의 등록 상표 명칭·로고·문제는 화면·주소·파일명·식별자에 쓰지 않으며 모든 퍼즐은 자체 생성 |
| 피라미드 | 전통 트럼프 카드 솔리테어 규칙(7줄 피라미드, 합 13 짝 맞추기) | 일반 명칭 사용, 카드 아트는 자체 제작 트럼프 카드 |
| 로직 그리드 | 행·열 숫자 단서로 픽셀 그림을 완성하는 전통 논리 퍼즐 규칙 | 표시명은 '로직 그리드'만 사용(영문 병기 없음) — 주소 `logic-grid.html`, `js/logic-grid.js`, 내부 식별자 `logic-grid`. 도안 106종은 `tools/build_logic_grid_daily.py`로 자체 생성·검증 |
| 기억력 카드 (Concentration) | 뒤집힌 카드 두 장을 짝지어 맞히는 전통 카드 놀이 규칙 (전통 놀이) | 사이트에는 한글 명칭 '기억력 카드'만 표기하며, 영문 'Memory'(Ravensburger 상표) 표기는 사용하지 않음. 트럼프 카드 그림은 자체 SVG, 특정 게임의 아트워크·코드 미사용 |

## 3. 참고한 자료 · 사이트

| 항목 | 활용 범위 | 라이선스/약관과의 관계 |
|---|---|---|
| 일반 백과·게임 규칙 설명(예: 위키백과 영문·한국어의 각 게임 규칙 개요) | 규칙 사실 확인, 용어 표기 확인에만 참고 | 문장을 복사·번역해 싣지 않고 자체 문장으로 서술 |
| 금수 규칙 정의(흑 3-3·4-4·장목) | 규칙 사실 확인 | 규칙·사실의 정의는 아이디어로 보고 자체 구현 |
| 숫자 합계 퍼즐 기원(1950년 미국 Dell 매거진) · 일본의 등록 상표 명칭은 사용하지 않음 | 규칙 기원과 명칭 선택 확인 | 표시명 '크로스 섬'과 중립 식별자 `sum-island`만 사용하고, 등록 상표 명칭·로고·문제는 화면·주소·파일명·식별자에 미사용 |
| Google AdSense · GitHub Pages 약관 | 수익화·호스팅 요건 검토 | **현재 광고 코드·분석 스크립트는 미삽입** — 향후 도입 시 `privacy.html` 개정 및 사전 안내 |
| 다른 게임 사이트(참고용 조사) | 기능·문구 아이디어 참고만 (콘텐츠·코드·이미지 복사 없음) | — |

## 4. 명칭 · 파일명 · 내부 식별자 (2026-12-29 정리 · v=20261229e)

- 2026-12-29 `v=20261229e` 운영자 확정 표시명 — 12종 모두 한국어 이름과 부제를 함께 씁니다: 프리셀 (빈칸 카드 옮기기) · 클론다이크 (종류별 카드 쌓기) · 스파이더 (카드 한 종류 잇기) · 피라미드 (카드 2장 더해 13 지우기) · 스도쿠 (숫자 채우기) · 지뢰찾기 (숫자로 지뢰 찾기) · 마작 솔리테어 (같은 짝 찾기) · 사천성 (선 이어 짝 지우기) · 오목 (바둑알 5개 연결하기) · 크로스 섬 (합 맞추기) · 로직 그리드 (칸 칠해 그림 찾기) · 기억력 카드 (뒤집어 짝 찾기). 게임 이름의 영문 병기는 화면·제목·설명·공략에 쓰지 않습니다.
- 공개 표시명은 한글만 씁니다: **크로스 섬** · **로직 그리드** · **지뢰찾기** · **프리셀** (영문 병기 없음).
- 페이지 주소·배포 파일명·도구 이름도 같은 중립 이름으로 통일했습니다.
  - 크로스 섬: `sum-island.html` · `js/sum-island.js` · `js/sum-island-puzzles.js` · `tools/build_sum_island_puzzles.py`
  - 로직 그리드: `logic-grid.html` · `js/logic-grid.js` · `tools/build_logic_grid_daily.py`
  - 지뢰찾기: `mine-field.html` · `js/mine-field.js` · `js/mine-field-pool.js`
  - 프리셀: `free-cells.html` · `js/free-cells.js`
- 내부 식별자도 같은 중립 이름으로 바꿨습니다: `data-page`·`data-game-stats`, localStorage 키(`md:sum-island:*`, `md:logic-grid:*`, `md:mine-field:*`, `md:free-cells:*`), 설정 키(`sum-island:diff`, `logic-grid:mode`, `mine-field:mode`, `free-cells:save` 등), 배지 ID `sum-island-clear`, 익명 카운터 게임 ID(`trackGameUse('sum-island')` 등).
- 이전 이름으로 저장된 브라우저 기록을 새 키로 옮기는 마이그레이션 코드는 두지 않았습니다. 새 주소·새 키는 이전 기록과 분리되어 시작하며, Cloudflare Worker `cmb-game-counter`의 허용 게임 ID 목록도 새 ID(`sum-island`, `logic-grid`, `mine-field`, `free-cells`)로 갱신했습니다.
- 오목의 금수 규칙은 화면·코드·문서에서 '금수 규칙'으로 표기하며, 버튼 ID는 `btn-forbidden`, 저장 키는 `gomoku:forbidden`, 공유 규칙 토큰은 `forbidden`입니다.
- '자체 제작', '복제 없음' 같은 표현은 제작 경위를 적은 설명이며 독립 창작·비침해를 법적으로 증명하는 말이 아닙니다. 명칭·파일명 정리는 공개 배포물과 문서의 사실관계를 맞추기 위한 것이며, 상표권 등 권리 문제가 모두 해결되었다는 뜻은 아닙니다. 각 명칭·문양의 권리 상태는 법적으로 확인·보증하지 않았으므로 필요하면 변리사 등 전문가 검토를 거쳐야 합니다.

## 5. 외부 자산 미사용 확인 (자체 점검)

- 외부 CDN / 외부 폰트 / 외부 스크립트 요청: **없음** (모든 페이지가 동일 출처의 `assets/`, `js/` 파일만 사용)
- 익명 게임 이용 횟수 집계(2026-12-28): 게임 시작 시(그 판의 첫 수) 게임 식별자 하나만 자체 Cloudflare Worker(`cmb-game-counter.feelandbe.workers.dev/api/count`)로 전송합니다. 외부 라이브러리·광고·분석 스크립트가 아니며 개인·기기 식별 정보는 전송하지 않습니다(자세한 내용은 `privacy.html` 1·5항).
- 외부 이미지 파일: **없음** (카드·패·아이콘·미리보기·OG 이미지 모두 자체 작성 SVG 또는 자체 생성 PNG)
- 오디오 파일: **없음** (Web Audio API 합성)
- 오픈소스 라이브러리(번들·패키지): **없음** (Playwright는 개발·검증용 도구로만 사용하며 사이트에 포함하지 않음)
- 상표권: 'Tetris' 등 상용 브랜드·상표를 사용하지 않도록 주의하고 있으며, 게임 이름은 널리 쓰이는 전통 게임 명칭과 자체 브랜드 'Cool My Brain'을 사용합니다. 다만 모든 명칭의 상표권 상태를 법적으로 확인·보증한 것은 아니며, 필요하면 전문가 검토를 거쳐야 합니다. 카드(무늬·핍·J·Q·K 인물화)·마작패·사천성 패 그림은 모두 자체 작성 SVG이고, 효과음·집중 사운드는 Web Audio API로 직접 합성합니다.
- 문의: `j2doc@naver.com` (공개 페이지에 한의원 명칭 등 개인 사업 정보는 표기하지 않음)

## 6. 저장소 라이선스 (`LICENSE`)

- 루트 `LICENSE` 파일에 사이트 콘텐츠(코드·그래픽·글·효과음 합성 코드)의 저작권과 이용 조건, 게임 규칙의 아이디어적 성격과 게임 이름·상표 사용 범위, 외부 구성 요소 없음(개발 도구 Playwright·Pillow는 배포하지 않음)을 정리했습니다.
- 요약: 사이트 콘텐츠는 © 2026 Cool My Brain — 무단 복제·재배포·상업 이용 금지. 규칙·아이디어와 구체적 표현(코드·그래픽·문구)은 구분되며 독립 제작 여부의 확인 범위는 추가 검토 참고. 링크 공유와 브라우저 플레이는 자유.
- 현재 저장소 루트를 배포하므로 `CREDITS_AND_RIGHTS.md`와 `LICENSE`도 사이트 URL에서 공개됩니다. 별도 허용 목록 배포를 실제 적용하기 전까지 비공개 문서로 취급해서는 안 됩니다.

## 7. 게임별 제작 경위 · 출처 확인표 (2026-12-29 소스 직접 확인)

2026-12-29 `projects/classic-games/`의 실제 파일(`js/*.js`, `assets/games-common.js`, `assets/styles.css`, `*.html`, `tools/*.py`)과 git 이력(파일별 첫 추가 커밋)을 직접 확인해 적은 기록입니다. 아래 확인 결과는 위 소스 범위를 정적으로 살펴본 것이며, 과장하거나 법률상 무결성을 보증하는 표현이 아니고 제3자 제품과의 독립적인 표절 감정·법률 검토 결과도 아닙니다. 각 게임에 대해 ① 규칙은 어떤 자료·장르에서 확인했는지 ② 코드는 어떤 파일·방식으로 작성했는지 ③ 그림·퍼즐·문구·소리는 어디서 왔는지 ④ 특정 제품의 구체적인 코드·이미지·음원을 가져오거나 복제한 부분이 있는지를 적었습니다.

### 7-1. 12종 공통 (모든 게임에 적용)

- **카드 그림**: `assets/games-common.js`의 `createCardEl`·`cardArtSVG`·`suitSVG`·`courtArtSVG`가 SVG 문자열로 만들고 `assets/styles.css`가 배치·색을 담당합니다. 카드 52장과 카드 뒷면 5종(`CARD_BACKS`)이 모두 코드로 그려지며 카드 이미지 파일은 없습니다.
- **효과음·집중 사운드**: `assets/games-common.js`의 `MD.sound`가 Web Audio API(`OscillatorNode`, `createBuffer`로 만든 무작위 노이즈, `BiquadFilterNode`)로 실시간 합성합니다. 빗소리·화이트노이즈(`AMBIENT_MODES`)도 같은 방식이며 녹음·샘플·음원 파일은 없습니다.
- **글꼴**: `assets/styles.css`의 `--font`가 기기에 설치된 글꼴만 순서대로 지정합니다. `@font-face` 0건, 웹폰트 파일·외부 폰트 요청 없음.
- **규칙·공략·FAQ·힌트·튜토리얼 문구**: `tools/build_pages.py`(정적 HTML 생성)와 각 게임 HTML·게임 JS·`js/guides.js`에 직접 작성했습니다.
- **게임 아이콘·사이드바 로고**: `tools/build_pages.py`의 `svg()`·`logo_mark()`에 인라인 SVG로 직접 정의했습니다. 파비콘·PWA 아이콘·OG 이미지는 §1 참고.

### 7-2. 게임별 확인표 (현행 12종 + 오늘의 3분 한 수)

| 게임 (배포 파일) | ① 규칙 확인 자료·장르 | ② 코드 파일 · 방식 (첫 추가 커밋) | ③ 그림·퍼즐·문구·소리 출처 | ④ 특정 제품의 코드·이미지·음원 복제 |
|---|---|---|---|---|
| **프리셀** (`free-cells.html` · `js/free-cells.js`) | 전통 프리셀 규칙(§2 기원 표) — 4 프리셀·4 파운데이션·8 캐스케이드 | 시드 `MD.mulberry32` → `buildFcCols`로 52장 분배. `fcSearch`(자체 DFS 해법 탐색)로 풀리는 판만 출제하고, 실패 시 사전 검증 시드 풀 `VERIFIED_POOL`(64시드)만 사용. 풀은 `tools/build_verified_pools.py`가 갱신 | 카드: 7-1 공통 자체 SVG · 퍼즐: 위 시드 분배 · 문구: `free-cells.html`·`js/free-cells.js` · 소리: 공통 Web Audio 합성 | 확인된 복제 없음 — 외부 덱·시드 목록·카드 이미지·코드 없음 |
| **클론다이크** (`klondike.html` · `js/klondike.js`) | 전통 클론다이크 규칙(§2) — 1장/3장 뽑기, 7열 | `klGen`(시드·뽑기 방식별 생성) → `klVerify` 자체 검증, 사전 검증 시드 풀 `KL_POOL_1`·`KL_POOL_3` 각 32시드(`tools/build_verified_pools.py`) (2026-12-21 `e8b1aa4`) | 공통 자체 카드 SVG · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 |
| **스파이더** (`spider.html` · `js/spider.js`) | 전통 스파이더 규칙(§2) — 1·2·4수트, 10열, K→A 세트 제거 | `spGen`(수트 수별 생성) → `spVerify` 자체 검증, 사전 검증 시드 풀 `SP_POOL_1`·`SP_POOL_2`·`SP_POOL_4` 각 24시드(`tools/build_verified_pools.py`) (2026-12-21 `e8b1aa4`) | 공통 자체 카드 SVG · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 |
| **피라미드** (`pyramid.html` · `js/pyramid.js`) | 전통 피라미드 규칙(§2) — 7줄 28장, 합 13 짝 | `buildDeal`이 시드 `MD.mulberry32`와 `MD.shuffle`로 52장을 섞어 28장 피라미드·24장 스톡으로 나눔(별도 해법 검증 없음) (2026-12-25 `6b38c6e`) | 공통 자체 카드 SVG · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 |
| **스도쿠** (`sudoku.html` · `js/sudoku.js`) | 전통 스도쿠 규칙(§2) — 9×9, 행·열·3×3 상자 | 실행 시 `fillSolution`로 해답을 만들고 `generatePuzzle`이 칸을 지우며 `countSolutions(puzzle, 2) === 1`(유일해)인 경우만 남김. 쉬움·보통·어려움 3단계, 날짜 시드 오늘의 퍼즐 (2026-12-21 `e8b1aa4`) | 격자·숫자: HTML/CSS·DOM · 퍼즐: 위 실행 시 자체 생성(외부 예제 없음) · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 — 어떤 문제집·앱·웹사이트의 퍼즐도 복사·변형하지 않음 |
| **지뢰찾기** (`mine-field.html` · `js/mine-field.js` · `js/mine-field-pool.js`) | 전통 지뢰찾기 규칙(§2) — 초급 9×9·10, 중급 16×16·40, 고급 30×16·99 | `logicSolve`(제약 풀이)와 무추측 사전 생성 풀(`MD_MS_NOGUESS_POOL`: 초급 15대표칸 45판·중급 36대표칸 72판·고급 120대표칸 240판)을 `tools/build_noguess_pool.py`로 생성·검증. 힌트는 `solveStep` 추론 | 위험 표시: `MINE_SVG`(자체 레이더 핑 동심원)·`FLAG_SVG` 인라인 SVG, 칸·숫자는 자체 소프트 타일 CSS와 자체 숫자 팔레트(`--n1`~`--n8`), 새 판 단추는 순환 화살표 아이콘 · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 — 특정 상용 지뢰찾기의 그래픽(웃는 얼굴 단추·뾰족한 지뢰·입체 회색 버튼·전통 숫자 색)·사운드·코드 미사용 |
| **마작 솔리테어** (`mahjong.html` · `js/mahjong.js`) | 전통 마작패 짝 맞추기 솔리테어 규칙(§2) — 144패 | `LAYOUTS`에 거북이·성·피라미드 3종 판의 좌표(`runs`)를 직접 정의하고, `generateBoard`가 `findRemovalOrder`(역산 제거 순서)로 풀리는 배치를 생성 | 패 앞면 42종: `wanFace`·`dotFace`·`bamFace`·`windFace`·`whiteDragonFace`·`flowerFace`·`seasonFace`가 문자열로 그리는 자체 SVG, 패 배면 CSS · 문구 자체 작성 · 소리 공통 Web Audio 합성 | 확인된 복제 없음 — 상용 마작 게임·앱의 타일 세트 이미지·아트워크 미사용 |
| **사천성** (`shisensho.html` · `js/shisensho.js`) | 전통 사천성(Shisen-sho) 규칙(§2) — 같은 패 두 장을 2번 이하로 꺾이는 길로 연결 | 42종 그림·36종 짝 무리 144패를 18×8(가로)·9×16(세로)에 배치. `connectPath`(2번 이하 꺾임) 판정, `generateOrder` 역산으로 풀리는 판을 생성 | 패 36종 SVG는 `js/shisensho.js`의 자체 함수(`ssSvg`·`ssText` 등, 마작패와 같은 계열 도형), 연결 빔 SVG · 문구 자체 작성 · 소리 공통 Web Audio 합성 | 확인된 복제 없음 |
| **오목** (`gomoku.html` · `js/gomoku.js`) | 전통 오목 규칙과 금수 규칙(흑 3-3·4-4·장목 금지) (규칙 사실 확인, §3) | 15×15 판. AI는 `windowStr`·`analyzeMove`·`scoreList`·`chooseMove`(패턴 가중치 평가 + 위협 차단 + 미니맥스) 자체 구현, 금수 판정은 `forbiddenMoveCheck` | 판 선·화점: `.go-lines` 인라인 SVG, 돌: CSS `.go-stone` · 문구 자체 작성 · 돌 소리 `MD.sound('stone')` Web Audio 합성 | 확인된 복제 없음 — AI·평가 함수·이미지·소리 모두 자체 작성 |
| **크로스 섬** (`sum-island.html` · `js/sum-island.js` · `js/sum-island-puzzles.js`) | 1950년 미국 Dell 매거진에서 소개된 숫자 합계 퍼즐 규칙(§2·§3) — 가로·세로 합계 단서, 한 구간 숫자 중복 금지 | 퍼즐 뱅크 106판(입문 5×5 8 · 보통 7×7 90 · 어려움 9×9 8)을 `tools/build_sum_island_puzzles.py`가 무작위 생성 → 자체 백트래킹 솔버 유일해 + 조합 후보 소거 논리 완주로 검증. 힌트는 `computeHint`·`logicState`·`permsOf` | 격자·숫자: CSS/DOM · 퍼즐: 위 자체 생성기 뱅크 · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 — 외부 퍼즐·문제집·앱 미사용(명칭은 4항 참고) |
| **로직 그리드** (`logic-grid.html` · `js/logic-grid.js`) | 행·열 숫자 단서로 픽셀 그림을 완성하는 전통 논리 퍼즐 규칙(§2) | `RAW_BANK`에 도안 106종(입문 5×5 8 · 보통 10×10 90 · 어려움 15×15 8)의 픽셀 문자열(`art`)·색(`c1`/`c2`)·제목·설명을 직접 수록, 행·열 단서는 `runsOfLine`이 그림에서 자동 계산. 이 106종은 `tools/build_logic_grid_daily.py`로 자체 생성·검증한 도안이며, 줄 논리 전파만으로 끝까지 풀리는지 확인합니다 | 그림: 위 `art` 문자열을 CSS 칸으로 렌더 · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 — 외부 도안·이미지 없음 |
| **기억력 카드** (`memory.html` · `js/memory.js`) | 전통 카드 짝 맞추기(Concentration) 규칙(§2) — 뒤집힌 두 장을 짝지어 맞히기 | 52장 중 시드 무작위로 6·8·12쌍을 골라 4×3·4×4·6×4 판 구성. 카드 앞면은 공통 `MD.createCardEl` 사용 (2026-12-26 `4d075b1`) | 공통 자체 트럼프 카드 SVG·해금형 카드 뒷면 5종 · 문구 자체 작성 · 소리 공통 합성 | 확인된 복제 없음 — 특정 기억력 게임의 아트워크·코드 미사용 |
| **오늘의 3분 한 수** (`daily-puzzle.html` · `js/daily-puzzle.js`) | 전통 스도쿠·오목·사천성 규칙(§2)을 날짜별 한 문제로 푸는 자체 형식 — 스도쿠 '결정적 한 칸', 오목 '결정적 한 수', 사천성 '3분 10쌍' | 날짜 시드 결정론(같은 날 같은 문제). 스도쿠: `makeSudokuPuzzle`(`fillSolution` + `countSolutions === 1` 유일해, `deduceAll`로 지금 바로 확정할 수 있는 칸이 하나인 문제만). 오목: `makeGomokuPuzzle`(`GO_TYPE_ORDER` 6유형, `makeGomokuVcf2`·`makeGomokuVcf3` 등 VCF 검증으로 정답 한 수가 결정되는 문제만). 사천성: `makeShisenshoPuzzle`(6×4 24칸에서 2쌍을 미리 비워 10쌍, `ssRemovalOrder` 역산 생성 뒤 `ssPathOf` 경로 재검증) | 스도쿠·오목: DOM/CSS·문자 · 사천성 패: `ssSvg`·`ssText` 자체 SVG · 문구 자체 작성 · 승리음 공통 `MD.sound('win')` 합성 | 확인된 복제 없음 — 외부 문제·앱·이미지 없음 |

### 7-3. 외부 라이브러리·CDN·외부 자산 코드 확인 결과 (2026-12-29)

- **HTML 참조**: 18개 HTML의 `<script src>`·`<link rel="stylesheet">`는 모두 `assets/`·`js/`의 같은 출처 상대 경로입니다. 외부에서 불러오는 `<script>`·`<link>`는 없습니다. 2026-12-29(`v=20261229e`)부터 HTML 18종·`sitemap.xml`·`sw.js`·`manifest.json`·`assets/og-cover.png`는 `tools/build_pages.py`가 한 번에 재생성합니다.
- **제3자 코드 표식**: `js/`, `assets/*.js`, `assets/styles.css`, `*.html`, `sw.js`에서 `Copyright`·`MIT License`·`Apache License`·`GPL`·`BSD-`·`@license`·`sourceMappingURL`·`min.js`·`cdn.` 문자열 0건. `js/*.js` 17개와 `assets/games-common.js`·`assets/site.js`는 압축·번들되지 않은 원본 소스이며, 그중 `js/mine-field-pool.js`·`js/sum-island-puzzles.js`는 생성기가 만든 데이터 파일입니다.
- **CSS·미디어**: HTML·`assets/styles.css`의 `url(...)`는 모두 문서 안 SVG 그라데이션 참조(`url(#…)`)이고 외부 URL이 아닙니다. `@font-face`·`@import` 0건, `<img>`·`<audio>`·`<video>`·`<iframe>` 태그 0건, `data:image` 0건.
- **저장소 파일**: git에 추적되는 이미지 파일은 `assets/favicon.svg`·`assets/icon-192.png`·`assets/icon-512.png`·`assets/apple-touch-icon.png`·`assets/og-cover.png`와 아이콘 원본 `tools/icon-source-1024.png`뿐이며 전부 §1의 자체 제작 아이콘·OG 이미지입니다. 테스트가 만드는 `preview-*.png`는 `.gitignore` 대상으로 저장소에 커밋하지 않습니다. 오디오·동영상·웹폰트 파일 없음.
- **외부 주소**: 소스에 나오는 http(s) 주소는 `feelandbe-creator.github.io/cool-my-brain`(canonical·og:url·사이트맵 등 사이트 자기 주소), JSON-LD 문맥 문자열 `https://schema.org`, `privacy.html`의 Google 광고 설정 안내 링크 `https://adssettings.google.com`, 자체 카운터 `https://cmb-game-counter.feelandbe.workers.dev/api/count`뿐입니다.
- **실제 네트워크 호출 코드**: `assets/games-common.js`의 `trackGameUse`(그 판의 첫 수에 `navigator.sendBeacon` 또는 `fetch` POST로 `{"tool": "<게임 ID>"}` 1건을 자체 Cloudflare Worker로 전송, 로컬·비HTTPS·허용 도메인 외에는 전송 안 함)와 `sw.js`의 같은 출처 캐시용 `fetch`뿐입니다. 외부 라이브러리·분석·광고 스크립트 요청은 없습니다(광고 미게재는 §3·`privacy.html`).
- **확인 범위의 한계**: 위 내용은 소스 정적 검사 결과입니다. 외부 제품과의 독립 표절 감정, 모든 그림의 역이미지 검색, 해외 상표·특허·디자인권 조사는 포함하지 않았습니다.

> 이 문서는 공개되는 권리·출처 정리 기록입니다. 기존 제작 설명은 독립적인 권리 확인 결과가 아닙니다.

## 부록: 로고 · 파비콘 · OG 이미지 제작 경위

- **제작자**: 사이트 운영자(Cool My Brain). 아이콘·로고·OG 대표 이미지는 모두 운영자가 자체 도안·문구로 정하고 도구로 렌더링한 것이며, 외부 일러스트·사진·유료 아이콘 세트를 사용하지 않았습니다.
- **favicon.svg**: 2026-12-25 고른 아이콘 시안 3안(딥 포레스트 그린 배경 · 둥근 아이보리 타일 · 에메랄드 스페이드 · 금빛 스파크)을 64×64 벡터 SVG로 작성(`assets/favicon.svg`). 헤더·사이드바의 인라인 브랜드 로고도 같은 도안을 `tools/build_pages.py`의 `logo_mark()`가 64×64 인라인 SVG로 재구성한 것입니다.
- **PWA 아이콘**(`assets/icon-192.png` · `icon-512.png` · `apple-touch-icon.png`): 운영자가 만든 원본 도안 `tools/icon-source-1024.png`(1024×1024)을 `tools/make_icons.py`가 Python Pillow `LANCZOS`로 각 크기로 리샘플링합니다.
- **OG 대표 이미지**(`assets/og-cover.png`, 1200×630): `tools/make_og.py`가 Python Pillow(PIL)로 배경·도형·글자를 렌더링합니다. 아이콘은 자체 `assets/icon-192.png`를 합성하고, 글자는 빌드 환경에 설치된 다음 두 글꼴 파일로만 래스터화합니다.
  - `LiberationSerif-Bold.ttf` — 영문 브랜드명 `Cool My Brain` (경로: `/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf`)
  - `NotoSansCJKkr-Regular.ttf` — 한글 슬로건·게임 이름 (경로: `/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf`)
  - 두 글꼴 파일은 저장소와 사이트에 배포하지 않고 이미지 생성에만 쓰며, `tools/build_pages.py`가 2026-12-29에 `assets/og-cover.png`를 다시 생성했습니다.
- **한계**: 위 두 글꼴 파일의 배포처·패키지 버전·라이선스 사본은 아직 확보하지 못했습니다. 파일명만으로 적용 라이선스나 상업 이용 허용을 단정하지 않으며, 확인 전에는 §1의 OG 이미지 '상업 이용 가능' 표기를 권리 확인 완료로 해석하면 안 됩니다.

## 2026-12-29 v=20261229f — 모방 이슈 전수 점검·반영

특정 온라인 게임 사이트의 화면·그림·연출·문구와 겹칠 수 있는 요소를 12종 전 게임에서 점검하고, 애매한 요소를 자체 도안으로 바꿨습니다.

- **카드 뒷면 5종**(`assets/styles.css` `.playing-card.back`): 격자 체크 무늬와 가운데 다이아몬드 문양을 없애고, 세로 금실 핀스트라이프와 둥근 8꽃잎 메달(conic-gradient)로 다시 그렸습니다. 미리보기 카드 뒷면(`tools/build_pages.py` `_pv_back_pattern`·`_pv_back`)도 같은 도안입니다.
- **승리 연출**(`assets/games-common.js` `startFx`): 카드가 쏟아지던 연출과 색종이·리본 조각 대신, 파운데이션(또는 보드 가운데)에서 둥근 빛의 고리가 번지고 별가루(4각 별·빛점)가 떠오르는 '빛꽃' 캔버스 연출로 바꿨습니다. 함수 이름(`celebrate`·`confetti`·`stopCelebrate`·`fxActive`)과 `fanfare`/`win` 합성음, 지속 시간은 유지했습니다.
- **스파이더 덱 나누기**(`js/spider.js`): 열마다 순차 지연(60ms/16ms 시차)을 없애고, 10열에 동시에 출발해 천천히 부드럽게 자리 잡는 애니메이션(스톡 10장 780ms, 새 판 54장 980ms, 시차 0)으로 바꿨습니다.
- **크로스 섬**(`assets/styles.css` `.kk-*`, `tools/build_pages.py` `_pv_sum_island`): 남색 단서 칸과 파랑 강조를 깊은 솔숲색(#123f35) 단서 칸 + 대각선 구분선 + 초록 강조(#15803d·#14532d)로 바꿨습니다.
- 나머지 항목(카드 앞면 핍·에이스·J/Q/K 자체 SVG 코트, 마작·사천성 자체 SVG 패, 지뢰찾기 소프트 타일·자체 숫자 팔레트, 오목 나무판·입체 돌, 스도쿠 초록 강조, 로직 그리드 초록 채움, 기억력 카드 공통 카드)은 특정 사이트의 그림·연출을 가져오지 않은 자체 구현으로 확인되어 유지했습니다. 효과음은 Web Audio 실시간 합성(마림바 계열)이며 외부 음원이 없습니다.

## 2026-12-29 v=20261229g — 모방 잔존 항목 정리

교차검증에서 남은 것으로 지적된 색 조합·문구·명칭을 우리 표현으로 정리했습니다. 규칙 자체와 아래의 차별 요소는 그대로 유지했습니다.

- **오목 표시**(`assets/styles.css` `.go-pt.last`·`.go-pt.win`·`.go-win-line`·`.go-win-comma`, `js/gomoku.js` `drawWinLine`, `tools/build_pages.py` `goWinLine`): 마지막 착수의 빨간 점(#ef4444)을 브랜드 청록색 고리로, 5목 완성의 금빛(#facc15) 링·펄스를 브랜드 청록색 선과 돌마다 쉼표 마커(SVG)로 바꿨습니다. 두 번 탭 미리보기·포커스 표시도 같은 청록색 계열을 씁니다.
- **사천성 연결선**(`assets/styles.css` `.ss-beam-*`): 금빛 계열(노랑 글로우 + 크림 선)을 브랜드 청록색 계열(연한 청록 선 + 청록 글로우 + 민트 점)로 바꿨습니다. 힌트 미리보기는 가늘고 옅은 하늘색 점선으로 스타일·농도 차이를 유지합니다.
- **테이블 테마 표시명**(`assets/games-common.js` `TABLE_THEME_LABEL`, `tools/build_pages.py` 설정·FAQ·소개·개인정보): 한국 소재 이름으로 통일 — 솔숲(green) · 바다(navy) · 눈 덮인 산(emerald) · 한옥 마당(wood) · 밤하늘(sky) · 미니멀 화이트(white) · 단풍(gold). 내부 키와 저장 값은 바꾸지 않았습니다.
- **연상 문구·명칭**: 승리 연출 문구를 '빛꽃'으로, 신기록 배지의 이름·아이콘을 '쉼표 배지'(comma)로, 무추측 판 설정 이름의 영문 병기를 빼고, 옛 자동 정리 버튼 이름을 '마무리 자동 정리'로 바꿨습니다. 승리 연출 옵션 이름은 `lightBloom`으로 정리하고 옛 이름 `cascade`는 호환용으로만 읽습니다.
- **판 번호**: 프리셀·클론다이크·마작 솔리테어·피라미드·사천성·스파이더의 옛 번호 입력 이름을 '판 번호'로 바꾸고 범위를 1~99,999의 자체 생성 시드로 좁혔습니다. 설명·FAQ·도움말에 자체 시드임을 밝혔습니다.
- **업데이트 소식·죽은 스타일**: 홈 업데이트 소식을 최근 항목 위주로 정리하고, 사이트에서 이미 빠진 게임의 남은 CSS 블록을 지웠습니다. 지뢰찾기 리셋 안내는 현재의 순환 화살표 아이콘 기준으로 적었습니다.
- **유지 확인**: 스파이더 10열 동시·천천히 뿌리기(시차 0), 카드 뒷면 세로 핀스트라이프+원형 메달, 승리 빛꽃, 크로스 섬 솔숲색 팔레트, 점수 공식, 지뢰찾기 숫자 색상표, 3단계 이유 설명 힌트, 로직 그리드 106종·크로스 섬 퍼즐 뱅크 자체 생성 스크립트와 기록, 문서의 '독립 검증 아님' 한계 표기는 그대로입니다.
