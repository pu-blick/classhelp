## Context

`Roulette.tsx`는 현재 SVG 기반 원형 휠을 `rotation` state로 CSS transform 회전시키고, 타임아웃 후 items 배열을 셔플하여 당첨자를 선택한다. 시각적 회전과 당첨자 선택이 독립적으로 동작(휠 위치와 실제 당첨자 무관).

교체할 슬롯머신 방식은 동일하게 시각 효과와 당첨자 선택을 분리할 수 있으며, CSS `transform: translateY`로 세로 스크롤을 구현한다.

## Goals / Non-Goals

**Goals:**
- 슬롯 드럼: 이름 목록이 세로 스크롤되다가 감속 후 정지하는 시각 효과
- 당첨 인원 N명 → N번 순차 스핀 (각 스핀마다 1명 확정)
- 기존 설정 UI(주제, 당첨 인원, 항목 추가/업로드/삭제, 항목 목록) 레이아웃 유지
- 각 스핀 사이클 충분한 스크롤 시간(4~6초)으로 긴장감 확보

**Non-Goals:**
- 외부 애니메이션 라이브러리 추가
- 복수 슬롯(좌우 나란히) 방식 — 세로 1드럼만 사용
- 실제 당첨 확률 조작(균등 확률 유지)

## Decisions

### 결정 1: CSS transition + translateY 방식

**선택:** 드럼 컨테이너(`overflow: hidden`) 내부에 이름 목록을 반복 배열하고 `transform: translateY`로 스크롤. 감속은 `cubic-bezier(0.15, 0, 0, 1)` 커스텀 easing으로 구현.

**이유:** `requestAnimationFrame` 대비 코드가 단순하고, 기존 휠 코드와 동일한 패턴(rotation state → CSS transition). 브라우저 GPU 가속 적용.

**대안 고려:**
- `requestAnimationFrame` 루프 → 세밀한 제어 가능하지만 코드 복잡도↑
- CSS `animation` keyframes → 동적 당첨자 수 대응 어려움

### 결정 2: 순차 스핀 (당첨자 1명씩 확정)

**선택:** `currentSpinIndex` state로 몇 번째 스핀인지 추적. 각 스핀 완료 시 해당 당첨자를 `winners` 배열에 추가하고 다음 스핀 자동 시작.

**이유:** 당첨 인원이 3명일 때 동시에 공개하면 긴장감 없음. 순차 공개가 교실 이벤트에서 더 드라마틱.

**대안 고려:**
- 전체 동시 공개 → 긴장감 부족

### 결정 3: 드럼 이름 목록 구성

**선택:** `items` 배열을 3회 이상 반복한 긴 배열(`[...items, ...items, ...items, ...]`)을 드럼에 렌더링. translateY 거리를 크게 주어 스크롤 느낌 확보. 최종 정지 위치는 당첨자 이름이 중앙에 오도록 역산.

**이유:** 짧은 목록도 드럼이 길게 도는 느낌을 주기 위해 반복 필요.

### 결정 4: 당첨자 확정 시점

**선택:** 스핀 시작 전에 `shuffle`로 당첨자를 미리 결정하고, 애니메이션은 그 이름이 중앙에 멈추도록 translateY 계산. 시각과 논리 분리 유지.

## Risks / Trade-offs

- [위험] 항목 수가 많으면(30명+) 드럼 DOM 노드가 많아짐 → 반복 배수를 3~5회로 제한하고 `will-change: transform` 적용으로 GPU 가속
- [위험] 스핀 중 항목 삭제 시 레이아웃 깨짐 → 스핀 중 설정 UI 비활성화(disabled)
- [트레이드오프] CSS transition은 중간에 멈출 수 없음 → 스핀 중단 버튼 미제공(스핀 완료까지 대기)
