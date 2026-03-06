## Context

classhelp는 에듀메모의 자리배치 기능을 독립 앱으로 분리한 프로젝트. 에듀메모는 Supabase 기반 SPA이고, classhelp는 CDN + Vite 기반 standalone. 에듀메모에서 UI/레이아웃이 개선되었으나 classhelp에는 반영되지 않았다.

**소스 참조 (읽기 전용):**
- `D:\커서프로젝트\TEST\edumemo-생활기록부-관리-시스템\pages\SeatingPage.tsx`
- `D:\커서프로젝트\TEST\edumemo-생활기록부-관리-시스템\components\seating\*.tsx`
- `D:\커서프로젝트\TEST\edumemo-생활기록부-관리-시스템\types\seating.ts`

## Goals / Non-Goals

**Goals:**
- classhelp의 UI/레이아웃을 에듀메모 최신 코드와 동기화
- 에듀메모 전용 기능(Supabase, 학급 드롭다운, toast, confirm)은 classhelp standalone 방식으로 대체
- Roulette는 classhelp의 슬롯머신 버전 유지

**Non-Goals:**
- 에듀메모에 Supabase/인증 코드를 classhelp에 추가하지 않음
- 에듀메모 파일을 수정하지 않음
- Roulette.tsx 내용을 변경하지 않음 (import 타입명만 업데이트)

## Decisions

### 결정 1: 타입 이름 동기화

**선택:** classhelp의 `Student` → `SeatingStudent`, 에듀메모의 `types/seating.ts` 구조 그대로 적용.

**이유:** Roulette의 `RouletteItem` 타입도 같은 파일에서 export하므로 일관성 유지.

### 결정 2: App.tsx = SeatingPage.tsx 구조 (Supabase 제외)

**선택:** 에듀메모 `SeatingPage.tsx`의 레이아웃/스타일을 classhelp `App.tsx`로 포팅. Supabase 관련(useAuth, supabase query, 학급 드롭다운) 제거하고 기존 standalone 로직 유지.

- `toast()` → `alert()`
- `await confirm()` → `confirm()`
- 학급 드롭다운 → 제거
- `students` state는 수동 입력 기반 유지

### 결정 3: html-to-image 유지 방식

**선택:** classhelp의 CDN 방식(`window.htmlToImage`) 유지. 에듀메모의 `import('html-to-image')` 방식으로 변경하지 않음.

**이유:** classhelp는 Vite + CDN importmap 기반이라 기존 방식이 더 적합.

### 결정 4: 캡처 CSS 오버라이드 유지

**선택:** `index.html`의 `.capture-mode` CSS 규칙 유지. 에듀메모에 없는 classhelp 전용 개선이므로 그대로 보존.

## Risks / Trade-offs

- [위험] `Student` → `SeatingStudent` 이름 변경 시 Roulette.tsx의 import 깨짐 → Roulette의 import만 업데이트
- [트레이드오프] 에듀메모의 indigo 테마가 classhelp의 green 테마와 부분 충돌 → 에듀메모 기준으로 통일
