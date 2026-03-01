## Context

`App.tsx`의 캡처 대상 div(`printRef`)는 현재 `w-full h-full flex flex-col items-center justify-center` 클래스를 가진 전체 높이 컨테이너에 붙어있다. 이 컨테이너는 화면 가용 영역 전체를 차지하며, 내부 콘텐츠(제목, 칠판, 그리드)를 flex로 세로 가운데 정렬한다. html-to-image는 이 컨테이너 전체를 찍으므로 콘텐츠 위아래의 빈 여백이 이미지에 포함된다.

## Goals / Non-Goals

**Goals:**
- 캡처 이미지에 불필요한 여백 없이 콘텐츠만 포함

**Non-Goals:**
- 화면 레이아웃 변경
- `getBoundingClientRect` / `toPng` 옵션 추가 변경
- 캡처 해상도(pixelRatio) 조정

## Decisions

**`printRef`를 콘텐츠 래퍼 div로 이동**

현재 구조:
```
div.flex-1.overflow-auto (스크롤 컨테이너)
  └─ div[ref=printRef].w-full.h-full.flex.items-center.justify-center  ← 전체 높이
       ├─ h2 (제목)
       ├─ Blackboard
       ├─ div.flex-1 (그리드 래퍼)
       └─ SeatingGrid
```

변경 후 구조:
```
div.flex-1.overflow-auto (스크롤 컨테이너)
  └─ div.w-full.h-full.flex.items-center.justify-center  (가운데 정렬 유지)
       └─ div[ref=printRef].w-full.bg-[#f8f5f2].rounded-xl  ← 콘텐츠만 감쌈
            ├─ h2 (제목)
            ├─ Blackboard
            ├─ div (그리드 래퍼)
            └─ SeatingGrid
```

`printRef` div는 `h-full` 없이 콘텐츠 높이에 맞게 자연스럽게 늘어나므로 `getBoundingClientRect().height`가 콘텐츠 실제 높이와 일치한다.

## Risks / Trade-offs

- [그리드 래퍼의 flex-1이 작동 안 할 수 있음] `printRef` div 안에서 `flex-1`은 부모가 고정 높이여야 의미 있음 → 그리드 래퍼에서 `flex-1` 제거하고 자연 높이로 변경 필요
- [화면 레이아웃 변화] 가운데 정렬 div는 바깥에 유지하므로 화면 표시에는 영향 없음
