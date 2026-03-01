## Why

슬롯머신 추첨 UI가 단순 텍스트 스크롤로만 구현되어 있어 시각적 임팩트가 부족하다. 학생들 앞에서 추첨 이벤트로 활용하려면 흥미롭고 극적인 느낌의 디자인 고도화가 필요하다.

## What Changes

- 슬롯 컨테이너에 금속/머신 질감의 테두리 및 그림자 효과 적용
- 스핀 중 속도감을 나타내는 모션 블러 오버레이 추가
- 중앙 하이라이트 바를 네온/글로우 효과로 강화
- 당첨 항목 정지 시 골든 하이라이트 애니메이션 추가
- 배경에 슬롯머신 분위기의 다크 그라디언트 적용
- 스핀 버튼 활성/비활성 상태 시각적 피드백 강화
- 스핀 속도 느낌을 위한 항목 글자 blur 효과 (스핀 중)

## Capabilities

### New Capabilities
- `slot-machine-visual`: 슬롯머신 특유의 시각적 임팩트 디자인 (글로우 하이라이트, 머신 질감, 스핀 중 블러, 당첨 골든 효과)

### Modified Capabilities

## Impact

- `스마트-클래스-자리-배치기/components/Roulette.tsx`: 슬롯 UI 스타일 전면 개편
- CSS transition/animation 추가 (Tailwind inline style 조합)
- 외부 의존성 변경 없음
