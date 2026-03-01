## Why

이미지 저장 시 자리 카드 안의 학번·이름 텍스트가 세로로 잘려 출력된다. `capture-mode`가 `width: 1400px`을 강제해 Tailwind `lg:` 브레이크포인트가 활성화되면서 카드는 `aspect-video(16:9)`로 납작해지고, 텍스트는 `lg:text-3xl(30px)`로 커지지만 컨테이너의 `overflow-hidden`이 넘치는 텍스트를 잘라내기 때문이다.

## What Changes

- `SeatingGrid.tsx`: 공개된 자리 카드의 텍스트 컨테이너 `<div>`에 `capture-seat-content` 클래스 추가
- `SeatingGrid.tsx`: 학번 `<span>`에 `capture-text-id` 클래스 추가
- `SeatingGrid.tsx`: 이름 `<span>`에 `capture-text-name` 클래스 추가
- `index.html`: `.capture-mode` CSS 블록에 아래 오버라이드 3개 추가
  - 카드 비율: `aspect-video` → `4/3` 강제 (`[class*="aspect-"]` 선택자)
  - 텍스트 크기: `capture-text-id`, `capture-text-name`에 고정 크기 적용
  - overflow 해제: `capture-seat-content`에 `overflow: visible`

## Capabilities

### New Capabilities

- `image-export-text`: 이미지 캡처 시 자리 카드 텍스트가 잘리지 않고 완전히 표시되는 기능

### Modified Capabilities

(없음)

## Impact

- `components/SeatingGrid.tsx`: 클래스명 3개 추가 (로직 변경 없음)
- `index.html`: `<style>` 블록 내 `.capture-mode` CSS에 규칙 추가
- 화면 표시에는 영향 없음 (capture-mode 클래스는 캡처 시에만 적용)
