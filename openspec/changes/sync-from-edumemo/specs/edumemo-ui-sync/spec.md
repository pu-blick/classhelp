## ADDED Requirements

### Requirement: types.ts 에듀메모 동기화
types.ts는 에듀메모의 `types/seating.ts`와 동일한 인터페이스 구조를 사용해야 한다(SHALL): `SeatingStudent`, `Seat`, `SeatingConfig`, `RouletteItem`.

#### Scenario: 타입 이름 일치
- **WHEN** types.ts를 참조하면
- **THEN** `SeatingStudent` (not `Student`), `Seat`, `SeatingConfig`, `RouletteItem` 인터페이스가 export되어야 한다

### Requirement: SeatingGrid 에듀메모 동기화
SeatingGrid.tsx는 에듀메모의 최신 `components/seating/SeatingGrid.tsx`와 동일한 스타일/구조를 사용해야 한다(SHALL). 그리드 간격 `gap-1.5 sm:gap-5`, 텍스트 크기 `text-[9px] sm:text-sm lg:text-base`(ID), `text-[10px] sm:text-base lg:text-lg`(이름), `aspect-[4/3]`.

#### Scenario: 그리드 스타일 일치
- **WHEN** SeatingGrid가 렌더링되면
- **THEN** 에듀메모와 동일한 간격, 텍스트 크기, 좌석 비율이 적용되어야 한다

### Requirement: Controls 에듀메모 동기화
Controls.tsx는 에듀메모의 최신 `components/seating/Controls.tsx`와 동일한 스타일을 사용해야 한다(SHALL). Indigo focus 색상, `text-xs font-semibold` 라벨, `text-indigo-600` 용량 표시.

#### Scenario: 컨트롤 스타일 일치
- **WHEN** Controls가 렌더링되면
- **THEN** 에듀메모와 동일한 인디고 테마와 라벨 스타일이 적용되어야 한다

### Requirement: StudentInput 에듀메모 동기화
StudentInput.tsx는 에듀메모의 최신 `components/seating/StudentInput.tsx`와 동일한 기능/스타일을 사용해야 한다(SHALL). `onRevealAll`, `onShuffle` 모바일 단축 버튼, "Registered" 카운트 표시 포함.

#### Scenario: 모바일 단축 버튼 표시
- **WHEN** 모바일 뷰에서 StudentInput이 렌더링되면
- **THEN** 결과공개/셔플 단축 버튼이 표시되어야 한다

### Requirement: App.tsx 레이아웃 에듀메모 동기화
App.tsx는 에듀메모 SeatingPage.tsx의 레이아웃/스타일을 반영해야 한다(SHALL). 헤더 구조, 사이드바 구조, 칠판 마진(`mt-4 sm:mt-[25px]`/`mb-4 sm:mb-[25px]`), 버튼 스타일(인디고 테마). Supabase/toast/confirm은 standalone 방식으로 대체.

#### Scenario: 헤더 레이아웃
- **WHEN** App이 렌더링되면
- **THEN** 에듀메모와 동일한 헤더 구조(로고+제목+시크릿 뱃지 좌측, 액션 버튼 우측)가 표시되어야 한다

### Requirement: Roulette import 타입 업데이트
Roulette.tsx의 import에서 `Student` → `SeatingStudent`로 변경해야 한다(SHALL). 로직/UI 변경 없음.

#### Scenario: 타입 import 정합성
- **WHEN** Roulette.tsx가 컴파일되면
- **THEN** `SeatingStudent` 타입을 사용하여 타입 에러 없이 빌드되어야 한다
