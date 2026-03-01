## Context

`handleExportImage`는 `printRef` DOM에 `.capture-mode` 클래스를 추가한 뒤 `html-to-image`로 PNG를 생성한다.
`.capture-mode`는 `width: 1400px`을 강제하며, 이 넓이에서 Tailwind CDN의 `sm:`(640px+), `lg:`(1024px+) 브레이크포인트가 모두 활성화된다.

**현재 문제:**
| 요소 | 화면 표시 | 캡처 시 |
|------|-----------|---------|
| 카드 비율 | `aspect-[4/3]` (모바일) | `sm:aspect-video` = 16:9 (납작) |
| 학번 텍스트 | `10px` | `lg:text-2xl` = 24px |
| 이름 텍스트 | `11px` | `lg:text-3xl` = 30px |
| 컨테이너 | `overflow-hidden` | 동일 → 텍스트 잘림 |

## Goals / Non-Goals

**Goals:**
- 캡처 이미지에서 학번·이름 텍스트가 잘리지 않고 완전히 표시
- 화면 표시(일반 모드)에는 변경 없음
- 최소한의 코드 변경으로 수정

**Non-Goals:**
- 캡처 이미지 레이아웃의 전면 재설계
- 반응형 클래스 구조 변경
- 캡처 해상도나 픽셀 비율 조정

## Decisions

### 결정 1: CSS 오버라이드 방식 (capture-mode CSS 추가)

**선택:** `index.html`의 `.capture-mode` 블록에 CSS 규칙 추가

**이유:** 캡처 관련 스타일은 이미 `.capture-mode`로 격리되어 관리 중. 같은 패턴을 따르는 것이 일관성 있고 예측 가능함.

**대안 고려:**
- JS에서 캡처 전에 인라인 스타일 주입 → 캡처 후 복원 필요, 복잡도↑
- 반응형 클래스 자체를 제거 → 화면 표시에도 영향, 과도한 변경

### 결정 2: 타겟 클래스명 방식

**선택:** `SeatingGrid.tsx`에 `capture-seat-content`, `capture-text-id`, `capture-text-name` 클래스 추가 후 CSS에서 선택

**이유:** Tailwind의 반응형 클래스(`lg:text-3xl` 등)는 CSS 선택자로 직접 오버라이드하기 어려움 (`lg\:text-3xl` 이스케이프 필요, 불안정). 전용 클래스로 명확하게 타겟팅하는 것이 안전함.

**대안 고려:**
- `[class*="aspect-"]` 선택자로 비율만 오버라이드 → 비율은 가능하지만 텍스트 크기는 별도 필요
- 인라인 style prop → React 코드 복잡도↑

## Risks / Trade-offs

- [위험] `capture-text-name`의 고정 폰트 크기가 행/열 설정에 따라 카드가 매우 작을 때 여전히 잘릴 수 있음 → `font-size`를 충분히 작게 설정(14-16px)하고, `overflow: visible`로 잘림 방지
- [위험] `.capture-mode .capture-seat-content { overflow: visible }`이 카드 테두리 밖으로 텍스트를 밀어낼 수 있음 → 카드에도 `overflow: hidden` 유지하여 카드 경계는 지킴(카드는 `.capture-seat-content`의 부모)
