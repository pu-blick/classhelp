## 1. 타입 및 상태 준비

- [x] 1.1 `types.ts`의 `Seat` 인터페이스에 `pinnedStudentId: string | null` 필드 추가
- [x] 1.2 `App.tsx`에 `isSecretMode`, `selectedSecretStudent`, `logoClickCount` ref 상태 추가
- [x] 1.3 `useEffect`에서 초기 seatingPlan 생성 시 `pinnedStudentId: null` 포함

## 2. 시크릿 모드 진입 로직

- [x] 2.1 `App.tsx` 로고 아이콘 클릭 핸들러(`handleLogoClick`) 구현: 2초 타이머 + 5회 카운트 시 `isSecretMode` 토글
- [x] 2.2 로고 아이콘 버튼에 `onClick={handleLogoClick}` 연결

## 3. 핀 설정 UI

- [x] 3.1 시크릿 모드 활성 시 사이드바에 학생 선택 패널 렌더링 (학생 목록 버튼 리스트)
- [x] 3.2 학생 클릭 시 `selectedSecretStudent` 상태 설정, 선택된 학생 하이라이트 표시
- [x] 3.3 선택 취소 버튼(또는 재클릭) 구현

## 4. 자리 클릭 핀 처리

- [x] 4.1 `handleSeatClick`에 시크릿 모드 분기 추가
- [x] 4.2 학생이 선택된 상태에서 자리 클릭 → `pinnedStudentId` 설정 (기존 핀 교체 포함)
- [x] 4.3 학생이 선택되지 않은 상태에서 핀된 자리 클릭 → `pinnedStudentId: null` 해제

## 5. 셔플 로직 수정

- [x] 5.1 `handleShuffle`에서 핀된 자리(`pinnedStudentId`가 있는 자리) 먼저 처리
- [x] 5.2 핀된 `pinnedStudentId`가 현재 학생 명단에 없으면 무시하고 랜덤 배치 대상에 포함(fallback)
- [x] 5.3 나머지 학생(핀되지 않은 학생)을 나머지 자리에 랜덤 배치

## 6. SeatingGrid 핀 표시

- [x] 6.1 `SeatingGrid` 컴포넌트에 `isSecretMode: boolean` prop 추가
- [x] 6.2 시크릿 모드에서 `pinnedStudentId`가 있는 자리에 `Lock` 아이콘(lucide-react) 오버레이 렌더링
- [x] 6.3 일반 모드에서는 핀 표시 완전 미노출 확인
