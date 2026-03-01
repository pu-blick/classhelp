## 1. 이미지 캡처 크기 고정

- [x] 1.1 `handleExportImage` 내 캡처 직전에 `printRef.current.getBoundingClientRect()`로 `width`·`height` 측정
- [x] 1.2 `toPng()` 옵션에 `width: rect.width, height: rect.height` 추가하여 화면 렌더링 크기로 캡처 제한
