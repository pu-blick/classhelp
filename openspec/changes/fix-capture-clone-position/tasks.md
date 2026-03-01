## 1. clone DOM 배치 방식 수정

- [x] 1.1 `App.tsx` `doCapture` 내 `clone.style.position = 'fixed'` 및 `clone.style.left = '-9999px'` 인라인 스타일 제거
- [x] 1.2 `overflow:hidden; width:0; height:0; position:fixed; top:0; left:0; pointer-events:none; z-index:-1` 스타일의 `wrapper` div 생성 코드 추가
- [x] 1.3 clone을 `document.body`가 아닌 `wrapper` 안에 appendChild하도록 변경
- [x] 1.4 `document.body.appendChild(wrapper)`로 래퍼를 body에 삽입하도록 변경
- [x] 1.5 `finally` 블록에서 `document.body.removeChild(clone)` → `document.body.removeChild(wrapper)`로 교체

## 2. 빌드 및 배포

- [x] 2.1 `dist` 삭제 후 `node node_modules/vite/bin/vite.js build` 로 빌드
- [x] 2.2 Netlify 배포 (`netlify deploy --site smart-class-seating --dir dist --prod --no-build`)
