## 1. printRef 위치 변경

- [x] 1.1 `App.tsx`에서 외부 컨테이너 div(`w-full h-full flex flex-col items-center justify-center`)의 `ref={printRef}` 제거
- [x] 1.2 제목·칠판·그리드를 직접 감싸는 내부 div를 추가하고 `ref={printRef}` 이동
- [x] 1.3 내부 div에서 `h-full` 제거하여 콘텐츠 높이에 맞게 자연스럽게 늘어나도록 설정
- [x] 1.4 그리드 래퍼 div의 `flex-1` 제거 (부모가 고정 높이 아니므로 불필요)
