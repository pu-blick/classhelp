## ADDED Requirements

### Requirement: 캡처 이미지에서 텍스트 완전 표시
이미지 저장 기능 실행 시 자리 카드 내의 학번 및 이름 텍스트는 캡처 이미지 안에서 잘리지 않고 완전히 표시되어야 한다(SHALL). 캡처 전용 CSS 클래스가 카드 비율, 텍스트 크기, overflow를 적절히 제어해야 한다(SHALL).

#### Scenario: 이름이 긴 학생의 텍스트가 잘리지 않음
- **WHEN** 이미지 저장 버튼을 클릭하고 capture-mode가 적용된 상태에서 모든 자리가 공개된 경우
- **THEN** 저장된 PNG 이미지에서 각 자리 카드의 학번과 이름이 카드 영역 내에 완전히 보여야 한다

#### Scenario: 화면 표시는 변경 없음
- **WHEN** 이미지 저장을 실행하지 않은 일반 화면 상태인 경우
- **THEN** capture-mode 관련 CSS 오버라이드가 적용되지 않아 기존 반응형 레이아웃이 그대로 유지되어야 한다

### Requirement: 캡처 시 카드 비율 고정
capture-mode 활성 시 자리 카드의 aspect ratio는 `aspect-video(16:9)`가 아닌 `4/3` 비율로 강제되어야 한다(SHALL). 이를 통해 텍스트가 들어갈 충분한 세로 공간을 확보한다.

#### Scenario: 넓은 캡처 폭에서 카드 비율 유지
- **WHEN** capture-mode가 width 1400px로 적용된 상태인 경우
- **THEN** 자리 카드의 세로 높이가 `aspect-video` 비율보다 충분히 확보되어야 한다
