## Context

`handleExportImage`는 `printRef`(div)에 `html-to-image.toPng()`를 호출한다. 현재 `width`, `height` 옵션을 전달하지 않아 라이브러리가 DOM 요소의 `scrollWidth` / `scrollHeight`(콘텐츠 전체 크기)를 기준으로 캡처한다. 화면에서는 부모 컨테이너의 `overflow-hidden`이 여분의 높이를 잘라주지만, 캡처 시에는 그 클리핑이 반영되지 않아 이미지가 더 길게 나온다.

## Goals / Non-Goals

**Goals:**
- 캡처 이미지 크기를 화면에 실제 렌더링된 크기(`getBoundingClientRect`)와 일치시킨다

**Non-Goals:**
- 해상도(pixelRatio) 변경
- 캡처 대상 요소 구조 변경
- 이미지 포맷 변경

## Decisions

**`getBoundingClientRect()`로 실제 렌더 크기 측정 후 옵션에 전달**

캡처 직전에 `const rect = printRef.current.getBoundingClientRect()`를 호출하면 브라우저가 실제로 화면에 그린 `width`·`height`를 픽셀 단위로 반환한다. 이 값을 `toPng({ width: rect.width, height: rect.height, ... })`에 넘기면 라이브러리가 해당 크기로만 캡처를 제한한다.

대안으로 `capture-mode` CSS에 `overflow: hidden; max-height: ...`를 추가하는 방법도 있지만, CSS로 높이를 하드코딩하면 창 크기가 달라질 때 부정확해질 수 있다. `getBoundingClientRect`는 항상 현재 렌더 크기를 반환하므로 더 안정적이다.

## Risks / Trade-offs

- [confirm 다이얼로그 후 state 변경으로 레이아웃이 바뀔 가능성] 현재 `setTimeout 200ms` 이후에 캡처하므로 `rect` 측정 시점은 레이아웃이 안정된 이후다 → 허용 가능
- [고해상도(pixelRatio: 3) 적용 시 크기 불일치] `width`·`height`는 CSS 픽셀 기준이고 `pixelRatio`는 그 배수로 출력 해상도를 높이는 것이므로 충돌 없음
