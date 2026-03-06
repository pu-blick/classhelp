## Why

classhelp(스마트-클래스-자리-배치기)는 에듀메모에서 분리된 단독 앱이지만 현재 에듀메모보다 이전 버전의 UI/레이아웃을 사용 중이다. 에듀메모에서 개선된 헤더, 사이드바, 컨트롤, 그리드, 학생입력 등의 코드를 classhelp에 반영하여 두 프로젝트의 UI를 동기화한다. 단, classhelp의 슬롯머신 룰렛은 유지하고, 에듀메모의 Supabase/인증/toast 등 서버 연동 코드는 제외한다.

## What Changes

- `types.ts`: 에듀메모의 `types/seating.ts` 기준으로 동기화 (`SeatingStudent`, `Seat`, `SeatingConfig`, `RouletteItem`)
- `App.tsx`: 에듀메모의 `SeatingPage.tsx` 레이아웃/스타일 반영 (헤더, 사이드바 구조, 칠판 마진, 버튼 스타일). Supabase/toast/confirm은 제외하고 standalone 유지
- `SeatingGrid.tsx`: 에듀메모 최신 버전으로 교체 (텍스트 크기, 그리드 간격, 시크릿모드 등)
- `Controls.tsx`: 에듀메모 최신 버전으로 교체 (인디고 테마, 라벨 스타일)
- `StudentInput.tsx`: 에듀메모 최신 버전으로 교체 (모바일 단축 버튼, Registered 카운트)
- `Roulette.tsx`: **변경 없음** (classhelp 슬롯머신 유지)

## Capabilities

### New Capabilities
- `edumemo-ui-sync`: 에듀메모 최신 UI/레이아웃을 classhelp에 반영

### Modified Capabilities

## Impact

- `스마트-클래스-자리-배치기 (1)/types.ts`: 타입 이름 변경 (`Student` → `SeatingStudent`)
- `스마트-클래스-자리-배치기 (1)/App.tsx`: 레이아웃, 헤더, 사이드바 구조 전면 변경
- `스마트-클래스-자리-배치기 (1)/components/SeatingGrid.tsx`: 스타일/텍스트 크기 변경
- `스마트-클래스-자리-배치기 (1)/components/Controls.tsx`: 테마/라벨 변경
- `스마트-클래스-자리-배치기 (1)/components/StudentInput.tsx`: 모바일 버튼 추가
- `Roulette.tsx`의 import 경로에서 타입명 변경 필요 (`Student` → `SeatingStudent`)
