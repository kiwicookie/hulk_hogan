# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

정적 생일 축하 페이지 (`hulk_page`). 빌드 도구, 패키지 매니저, 프레임워크, 테스트 스위트가 없는 순수 HTML/CSS/JS 사이트이며 GitHub Pages에 그대로 배포된다. UI 문구는 전부 한국어다.

파일은 세 개뿐이다: `index.html`(마크업), `style.css`(스타일), `script.js`(모든 동작). 기능이 늘어도 이 3분할을 유지하고, 번들러나 의존성 매니저를 추가하지 않는다.

## 실행 / 검증

```bash
node --check script.js
```

- 브라우저에서 `index.html`을 직접 열면 실행된다 (서버 불필요).
- 자동화 테스트가 없으므로 변경은 데스크톱/모바일 뷰포트에서 수동 확인한다: 앵커 네비게이션, 미니게임 3종의 start/reset, 키보드·터치 조작, BGM 토글, 관리자 모달, 콘솔 에러.
- Supabase Edge Function 배포는 아래 참고. Windows PowerShell에서 `npm.ps1` 실행 정책 오류가 나면 `npx` 대신 `npx.cmd`를 쓴다.

```bash
npx supabase functions deploy visitor-track --project-ref sdxubxgrucablahubyue
npx supabase functions deploy visitor-admin-stats --project-ref sdxubxgrucablahubyue
```

## 구조

`script.js`는 모듈 없이 위에서 아래로 실행되는 단일 스크립트다. 파일 상단에서 `document.querySelector`로 DOM 참조를 전역 `const`에 모아두고, 그 아래에 기능별 함수와 이벤트 바인딩이 순서대로 이어진다. 대략적인 구간:

1. 방문자 분석 설정(`visitorAnalyticsConfig`) + 운세/점심 메뉴 데이터
2. 달 위상 계산(`renderMoonTracker`, 율리우스일 기반 자체 계산 — 외부 라이브러리 없음)과 D-day
3. 앨범/무대 사진 캐러셀 및 모달
4. 방문 기록 수집·조회 (`recordVisit`, `loadVisitStats`)
5. 관리자 로그인/패널 모달
6. 캔버스 미니게임 3종: 하트 줍기(`#heartGame`), 검객 탄막(`#swordGame`), 별빛 기억(`#memoryGame`) — 각각 자체 `requestAnimationFrame` 루프와 `draw*`/`update*`/`start*`/`reset*` 함수 세트를 가진다
7. BGM 제어, 화면을 돌아다니는 펫 캐릭터, 이스터에그(펫 연타, 달 20회 클릭 → `startMoonlightMode` 달빛 공연 모드)

### localStorage 키

기존 브라우저 데이터에 영향을 주므로 변경 시 PR에 명시한다.

- `hulk_page_best_score` — 하트 줍기 최고 점수
- `hulk_page_visitor_id` — 방문자 식별용 UUID

### 방문자 분석 (Supabase)

GitHub Pages가 정적이므로 방문 기록은 Supabase로 보낸다. 경로는 두 가지이며 `script.js`의 `visitorAnalyticsConfig`가 어느 쪽을 쓸지 결정한다:

- **Function 모드** (`functionsBaseUrl`가 있을 때, 현재 기본값): 브라우저 → `visitor-track` / `visitor-admin-stats` Edge Function → service role 키로 REST 호출. 관리자 비밀번호는 Function secret `ADMIN_PASSWORD`로 서버에서 검증한다.
- **REST 폴백** (`functionsBaseUrl`가 비었을 때): anon 키로 `visitor_logs` 테이블에 직접 insert/select. RLS 정책은 anon insert만 허용하므로 조회는 테이블 권한을 따로 열어야 동작한다.

스키마와 RLS 정책은 `supabase-visitor-logs.sql`, Function 코드는 `supabase/functions/*/index.ts`(Deno). 대략적 위치는 `ipapi.co` IP 조회로 채우며, 실패해도 페이지 동작을 막지 않도록 전부 조용히 무시한다.

`script.js`의 `adminPasswordValue`는 프런트 게이트일 뿐이고, 실제 데이터 접근은 Edge Function의 `ADMIN_PASSWORD`가 통제한다. 둘을 함께 바꿔야 관리자 패널이 동작한다.

## 코딩 스타일

- HTML/CSS/JS 모두 2-space 들여쓰기.
- CSS 공용 색상·효과는 `:root` 커스텀 프로퍼티로. 반응형 규칙은 관련 레이아웃 규칙 근처에 둔다.
- JS는 순수 DOM API, `const`/`let`, camelCase, `renderMemos()`/`drawGame()`처럼 동작이 바로 드러나는 짧은 함수명.
- 클래스명은 UI 역할을 그대로 쓴다 (`game-panel`, `memo-grid`, `hero-actions`).
- 새 정적 자산은 `assets/` 아래에 두고 상대 경로로 참조한다. 파일명에 공백/따옴표가 있으면 URL 인코딩한다 (예: `assets/bgm/don%27t%20hate%20me.mp3`).
- 커밋 메시지는 짧은 명령형 영어 (`Update game controls`).
