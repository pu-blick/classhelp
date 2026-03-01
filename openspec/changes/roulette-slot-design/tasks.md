## 1. 슬롯 컨테이너 다크 머신 스타일

- [x] 1.1 슬롯 컨테이너 배경을 `bg-slate-900`으로 변경
- [x] 1.2 컨테이너 테두리를 금속 질감으로 변경 (`border-slate-600`, box-shadow로 외부 광택 표현)
- [x] 1.3 좌측 추첨 패널 전체 배경을 어두운 그라디언트(`from-slate-900 to-slate-800`)로 변경
- [x] 1.4 슬롯 컨테이너 상하에 머신 볼트/리벳 느낌 장식 요소 추가 (작은 원형 dot)

## 2. 중앙 하이라이트 네온 글로우

- [x] 2.1 중앙 하이라이트 바 색상을 초록 네온(`border-green-400`)으로 변경
- [x] 2.2 하이라이트 바에 `box-shadow: 0 0 12px #4ade80, 0 0 24px #4ade8066` 글로우 적용
- [x] 2.3 하이라이트 배경을 `rgba(74,222,128,0.08)`로 설정

## 3. 스핀 중 속도감 효과

- [x] 3.1 `isSpinning` 상태일 때 슬롯 내부 div에 `filter: blur(2px)` 적용
- [x] 3.2 스핀 중 항목 텍스트 색상을 `text-slate-500`으로 낮추고, 정지 시 `text-white`로 복귀 (CSS transition)
- [x] 3.3 페이드 그라디언트 오버레이를 `slate-900` 기반으로 업데이트

## 4. 당첨 정지 반짝임 효과

- [x] 4.1 `winnerFlash` boolean state 추가
- [x] 4.2 스핀 완료 setTimeout 내에서 `winnerFlash = true` → 600ms 후 `false` 설정
- [x] 4.3 `winnerFlash` 가 true일 때 하이라이트 바에 `animate-pulse` 및 글로우 강화 적용

## 5. 슬롯 항목 스타일 정리

- [x] 5.1 각 항목 텍스트를 흰색(`text-white`)으로 변경 (다크 배경 대응)
- [x] 5.2 중앙 당첨 위치 항목에 추가 강조 없음 (정지 후 winnerFlash로 충분)
