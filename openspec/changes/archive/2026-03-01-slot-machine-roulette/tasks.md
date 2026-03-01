## 1. Roulette.tsx 슬롯머신 교체

- [x] 1.1 휠 관련 state/ref 제거: `rotation`, `pastelColors`, 휠 SVG 렌더링 블록 삭제
- [x] 1.2 슬롯 드럼 state 추가: `currentSpinIndex`, `isSpinning`, `winners`, `drumOffset`(translateY px값), `pendingWinners`(미리 결정된 당첨자 순서)
- [x] 1.3 `startSpin` 함수 교체: 스핀 시작 전 전체 당첨자 셔플 결정 → `pendingWinners` 저장 → 첫 번째 스핀 사이클 시작
- [x] 1.4 `runSpinCycle(index)` 함수 작성: 드럼 offset을 빠르게 스크롤하다 감속 정지. 정지 위치는 `pendingWinners[index]` 이름이 중앙에 오도록 translateY 계산. 완료 후 winners에 추가 → 다음 인덱스 있으면 자동 재호출
- [x] 1.5 드럼 DOM 구성: items 배열을 5회 반복한 긴 목록 렌더링, `overflow-hidden` 컨테이너 내부에서 `transform: translateY` 애니메이션 적용. `will-change: transform` 추가
- [x] 1.6 중앙 강조 표시: 드럼 중앙에 하이라이트 바(배경색 강조 띠) 고정 렌더링
- [x] 1.7 스핀 진행 중 누적 당첨자 표시: 드럼 하단 또는 우측에 확정된 당첨자 목록 표시
- [x] 1.8 스핀 중 UI 잠금: `isSpinning` 시 START 버튼 및 설정 입력(주제, 당첨인원, 항목 추가) disabled 처리
- [x] 1.9 모든 사이클 완료 시 기존 당첨자 오버레이 트리거 (winners.length === winnerCount 조건)

## 2. 빌드 및 배포

- [x] 2.1 D:/tmp_build에 소스 복사 후 vite 빌드
- [x] 2.2 dist를 원본 폴더로 복사
- [x] 2.3 Netlify 배포
