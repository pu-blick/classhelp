## 1. 슬롯머신 UI 구조 교체

- [x] 1.1 기존 SVG 파이차트 휠 div 제거
- [x] 1.2 슬롯 컨테이너 div 추가 (고정 너비·높이, `overflow-hidden`, 상대 위치)
- [x] 1.3 중앙 하이라이트 바(상·하 경계선 2개) absolute 배치
- [x] 1.4 위아래 페이드 그라디언트 오버레이 absolute 배치

## 2. 슬롯 스크롤 로직 구현

- [x] 2.1 항목 리스트를 3배 복제한 배열 생성 (무한 루프 효과)
- [x] 2.2 각 항목 셀 높이(ITEM_HEIGHT) 상수 정의 (예: 72px)
- [x] 2.3 `slotOffset` state 추가 — translateY 값 관리
- [x] 2.4 `startSpin` 내 기존 SVG rotation 로직 제거, `slotOffset` 애니메이션으로 교체
- [x] 2.5 당첨 인덱스 계산: 랜덤 셔플 후 목표 항목의 위치로 offset 계산
- [x] 2.6 CSS transition(`cubic-bezier(0.15, 0, 0.1, 1)`, 4500ms)으로 감속 정지 구현

## 3. 이름 표시 처리

- [x] 3.1 슬롯 내 각 항목은 이름만 표시 (학번 `(10101)` 제거 — `replace` 정규식 사용)
- [x] 3.2 당첨자 화면에서는 기존 전체 텍스트(`item.text`) 유지
