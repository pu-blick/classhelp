## Why

이미지 저장 시 자리 그리드의 학생 이름이 잘려서 출력된다. 제목과 그리드 사이, 칠판과 그리드 사이의 여백이 커서 그리드가 세로 공간을 충분히 확보하지 못하는 것이 원인이다.

## What Changes

- 제목(`h2`)과 그리드 래퍼 사이의 상단 패딩/마진 축소
- 칠판(Blackboard)과 그리드 래퍼 사이의 간격 축소
- 그리드 래퍼의 상하 패딩 축소
- printRef 캡처 영역 하단 여백 축소

## Capabilities

### New Capabilities

### Modified Capabilities
- `capture-content-scope`: 캡처 영역 내부 여백 조정으로 그리드 높이 확보

## Impact

- `스마트-클래스-자리-배치기/App.tsx`: printRef 내부 div의 패딩/간격 값 조정
- 화면 레이아웃에도 동일하게 적용됨 (캡처 전용 처리 아님)
