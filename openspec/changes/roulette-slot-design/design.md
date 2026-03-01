## Context

현재 슬롯머신 UI는 기본 CSS transition으로 translateY를 변경하는 단순 스크롤 방식이다. 텍스트가 흰 배경 위에서 움직이며 슬롯머신 특유의 흥미로운 시각 효과가 없다. 학생들 앞에서 추첨 이벤트로 사용할 때 임팩트가 부족하다.

## Goals / Non-Goals

**Goals:**
- 슬롯 컨테이너를 고급 머신처럼 보이게 스타일링 (다크 배경, 금속 테두리)
- 스핀 중 속도감을 blur + 투명도 변화로 표현
- 중앙 하이라이트를 네온 글로우로 강화
- 당첨 정지 시 반짝임(pulse) 애니메이션
- 전체 룰렛 패널의 분위기를 어둡고 극적으로

**Non-Goals:**
- 3D CSS transform (원근감 perspective) - 복잡도 대비 효과 불확실
- 사운드 이펙트 변경
- 완전한 좌우 레이아웃 재구성

## Decisions

### 1. 스핀 중 blur 효과: CSS filter 사용
- 스핀 중 `filter: blur(Xpx)` inline style을 슬롯 내부 div에 적용
- 빠를 때 blur 강하게, 멈추면 0으로 transition
- 대안: clip-path + gradient만 사용 → 속도감 표현 약함

### 2. 당첨 하이라이트: keyframe animation 대신 Tailwind animate-pulse
- 정지 후 `isTransitioning === false && winners.length === 0` 상태가 아닌, 당첨자 선택 직전 잠깐 pulse 클래스 토글
- `winnerFlash` state로 관리
- 대안: CSS @keyframes → `<style>` 태그 내 정의, 더 세밀하지만 코드 복잡

### 3. 컨테이너 스타일: 다크 그라디언트 + 내부 glow
- 슬롯 컨테이너 배경: `bg-slate-900`
- 테두리: 금속 느낌의 gradient border (box-shadow 활용)
- 중앙 하이라이트: `border-color: #4ade80` + `box-shadow: 0 0 12px #4ade80`

### 4. 스핀 중 항목 색상
- 스핀 중 텍스트 color를 `text-slate-400`로 낮추고, 정지 시 `text-white`로 복귀
- CSS transition으로 부드럽게 전환

## Risks / Trade-offs

- [blur 성능] 모바일에서 CSS filter blur가 무거울 수 있음 → blur 값 작게 유지 (max 3px)
- [winnerFlash 타이밍] setTimeout 중첩이 늘어남 → 기존 4500ms timeout 구조 유지하면서 추가
