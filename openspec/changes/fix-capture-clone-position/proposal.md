## Why

이미지 저장 기능에서 `cloneNode(true)`로 복제한 DOM에 `position: fixed; left: -9999px` 인라인 스타일을 적용했는데, `html-to-image`가 내부적으로 foreignObject 안에 HTML을 삽입할 때 `position: fixed`는 화면 뷰포트가 아닌 foreignObject 자체를 기준으로 고정되어 내용이 캔버스 밖으로 날아가 백지 이미지가 출력된다.

## What Changes

- `App.tsx`의 `doCapture` 내 clone 배치 방식 변경: `position: fixed; left: -9999px` → `overflow: hidden; width: 0; height: 0` 래퍼 div 안에 clone을 position 없이 삽입
- clone 자체에는 특수 position 인라인 스타일을 부여하지 않아 foreignObject 안에서 (0,0)에 정상 렌더링되도록 수정

## Capabilities

### New Capabilities

없음

### Modified Capabilities

- `image-export`: clone 기반 이미지 캡처 시 DOM 배치 방식 수정 (백지 → 정상 이미지)

## Impact

- `스마트-클래스-자리-배치기/App.tsx`: `doCapture` 함수 내 clone 생성 및 DOM 삽입 로직
- 교사시점/학생시점 모두 캡처 정상화
