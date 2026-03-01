## Context

`html-to-image` 라이브러리는 대상 DOM 요소를 SVG `<foreignObject>` 안에 렌더링하여 캔버스로 변환한다. CSS 스펙상 SVG `foreignObject` 내부에서 `position: fixed`는 화면 뷰포트가 아니라 해당 foreignObject를 뷰포트로 삼아 고정된다. 따라서 clone에 `position: fixed; left: -9999px`를 인라인으로 부여하면, foreignObject 안에서도 -9999px 위치에 배치되어 1400px 캔버스 영역 밖으로 날아가 백지가 된다.

현재 코드 (`App.tsx` doCapture):
```
clone.style.position = 'fixed';
clone.style.left = '-9999px';
clone.style.width = '1400px';
document.body.appendChild(clone);
```

## Goals / Non-Goals

**Goals:**
- clone을 사용자 눈에 보이지 않게 DOM에 삽입
- html-to-image가 clone을 (0,0) 기준으로 정상 렌더링하도록 보장
- 교사시점/학생시점 DOM 구조 그대로 캡처

**Non-Goals:**
- 이미지 해상도, 여백, 폰트 등 캡처 품질 변경
- 캡처 흐름(useEffect, shouldCapture 패턴) 구조 변경

## Decisions

### clone 배치: `overflow:hidden` 래퍼 사용

clone 자체에 `position` 인라인 스타일을 부여하지 않는다. 대신 아래 래퍼 div를 body에 삽입하고, clone을 그 안에 넣는다:

```
wrapper.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;overflow:hidden;pointer-events:none;';
```

- wrapper는 0×0 크기, overflow:hidden → 유저에게 보이지 않음
- clone은 position 없이 (static) 래퍼 안의 (0,0) 위치에 렌더링
- html-to-image가 clone에서 읽는 computed style: `position: static` → foreignObject (0,0)에 정상 배치
- `clone.scrollHeight`: overflow:hidden 부모와 무관하게 clone 자체 내용 높이를 반환

**대안 검토:**
- `position:fixed; left:-9999px` (현재): foreignObject 안에서도 -9999px 적용 → 백지
- `position:absolute; top:-99999px`: html-to-image가 getBoundingClientRect로 y=-99999를 읽을 경우 캔버스 오프셋 오류 가능
- `visibility:hidden; position:absolute; top:0; left:0`: 사용자에게 순간적으로 보일 위험

## Risks / Trade-offs

- [wrapper가 0×0임에도 순간 레이아웃에 영향] → `pointer-events:none; z-index:-1` 추가로 완화
- [clone.scrollHeight가 정상 계산되지 않을 경우] → 래퍼가 overflow:hidden이어도 scrollHeight는 자식 자체 기준이므로 영향 없음 (브라우저 스펙)
