## 1. SeatingGrid.tsx 클래스명 추가

- [x] 1.1 공개된 자리 카드 텍스트 컨테이너 `<div>`에 `capture-seat-content` 클래스 추가
- [x] 1.2 학번 `<span>`에 `capture-text-id` 클래스 추가
- [x] 1.3 이름 `<span>`에 `capture-text-name` 클래스 추가

## 2. index.html capture-mode CSS 오버라이드 추가

- [x] 2.1 `.capture-mode [class*="aspect-"]` 규칙 추가: `aspect-ratio: 4/3 !important`
- [x] 2.2 `.capture-mode .capture-text-id` 규칙 추가: 고정 폰트 크기 (14px)
- [x] 2.3 `.capture-mode .capture-text-name` 규칙 추가: 고정 폰트 크기 (16px)
- [x] 2.4 `.capture-mode .capture-seat-content` 규칙 추가: `overflow: visible !important`

## 3. 빌드 및 배포

- [x] 3.1 tmp 경로에서 vite 빌드 실행
- [x] 3.2 dist를 원본 폴더로 복사
- [x] 3.3 Netlify 배포
