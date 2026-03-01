## Why

이미지 저장 시 `html-to-image`가 캡처 대상 요소의 실제 렌더링 크기가 아닌 콘텐츠 전체 높이를 기준으로 찍어, 화면에서 보이는 것보다 이미지가 세로로 길게 출력된다. 자리배치표를 인쇄물로 사용하는 교사가 화면 그대로의 비율로 저장해야 한다.

## What Changes

- `handleExportImage`에서 캡처 전에 `printRef.current.getBoundingClientRect()`로 실제 렌더된 `width`·`height`를 측정
- `html-to-image`의 `toPng` 옵션에 `width`, `height`를 명시적으로 전달하여 클리핑된 화면 크기 그대로 캡처

## Capabilities

### New Capabilities
- `image-export-size-match`: 이미지 저장 결과물이 화면에 표시된 크기와 일치해야 한다는 요구사항

### Modified Capabilities
- (없음)

## Impact

- `App.tsx`: `handleExportImage` 함수만 수정
