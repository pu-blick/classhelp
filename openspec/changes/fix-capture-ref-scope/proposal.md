## Why

이미지 저장 시 `printRef`가 `h-full`(화면 전체 높이) 컨테이너에 붙어있어, 캡처 이미지에 flex 가운데 정렬로 생긴 빈 여백이 포함된다. `printRef`를 실제 콘텐츠(제목 + 칠판 + 그리드)만 감싸는 div로 좁혀야 저장 이미지가 화면에 보이는 콘텐츠와 일치한다.

## What Changes

- `printRef`를 현재의 전체 높이 컨테이너 div에서 제거
- 제목·칠판·그리드를 직접 감싸는 내부 div로 `printRef` 이동
- `getBoundingClientRect()`로 측정한 width/height가 이제 콘텐츠 크기와 일치하므로 별도 수정 불필요

## Capabilities

### New Capabilities
- `capture-content-scope`: 이미지 캡처 범위가 화면 전체 높이가 아닌 실제 콘텐츠 영역으로 한정되어야 한다는 요구사항

### Modified Capabilities
- `image-export-size-match`: 캡처 크기 일치 요구사항은 동일하나, 이제 ref 위치 변경으로 완전히 충족됨 (구현 방식 변경, 요구사항 자체 변경 없음)

## Impact

- `App.tsx`: `printRef` 위치만 변경 (로직 변경 없음)
