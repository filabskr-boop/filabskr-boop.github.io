# FI Labs 홈페이지 — 구현 태스크 목록

> 버전: 1.0 · 작성일: 2026-12-07  
> 각 태스크는 `requirements.md`의 요구사항 ID, `design.md`의 섹션과 대응된다.  
> 태스크는 순서대로 완료를 권장하나, 같은 단계(Phase) 내 항목은 병렬 작업 가능하다.

---

## Phase 0 — 프로젝트 기반

### TASK-001 · 디렉터리 구조 초기화
**참조**: design.md §1.2  
**설명**: `services/`, `research/`, `about/`, `insights/`, `contact/`, `en/`(및 하위), `js/`, `assets/` 디렉터리를 생성한다.  
**완료 기준**:
- [ ] 모든 디렉터리가 존재한다
- [ ] `/hanjulkkuk/`와 `/google2171760ad2be24bb.html`은 변경되지 않았다

---

### TASK-002 · 전역 CSS 토큰 및 기반 스타일 작성
**참조**: REQ-10, REQ-11, design.md §3.2 ~ §3.5  
**설명**: `style.css`(또는 `main.css`)에 색상 토큰, 타이포그래피, 간격 변수, 반응형 중단점, `:focus-visible`, `prefers-reduced-motion` 미디어 쿼리를 작성한다.  
**완료 기준**:
- [ ] CSS 사용자 정의 속성(`--color-*`, `--space-*`)이 선언되어 있다
- [ ] `@media (prefers-reduced-motion: reduce)` 블록에서 모든 `transition`·`animation`이 비활성화된다
- [ ] `:focus-visible` 스타일이 `outline: 2px solid var(--color-accent)` 이상으로 명시되어 있다
- [ ] 모바일 360px에서 가로 스크롤이 발생하지 않는다

---

### TASK-003 · 글꼴 CDN 연결
**참조**: REQ-10-AC4, design.md §3.3  
**설명**: 모든 HTML 파일의 `<head>`에 Google Fonts(`Inter`, `Noto Sans KR`) `<link rel="preconnect">` 및 스타일시트 링크를 추가한다.  
**완료 기준**:
- [ ] `preconnect` 힌트가 `fonts.googleapis.com`과 `fonts.gstatic.com`에 각각 선언되어 있다
- [ ] `display=swap` 파라미터가 포함되어 있다
- [ ] 외부 JS 라이브러리 의존성이 없다

---

### TASK-004 · 공통 HTML 헤드 템플릿 작성
**참조**: REQ-08-AC3, REQ-10-AC3, design.md §9  
**설명**: 모든 페이지에 공통으로 적용할 `<head>` 메타 블록(charset, viewport, canonical, hreflang, OG 태그)의 표준 형식을 정의하고, 각 페이지에 맞게 채울 수 있는 주석 가이드를 포함한다.  
**완료 기준**:
- [ ] `<meta charset="UTF-8">`과 `<meta name="viewport">` 선언
- [ ] `<link rel="canonical">`, `hreflang` 쌍 선언
- [ ] 한국어 파일에 `<html lang="ko">`, 영어 파일에 `<html lang="en">` 적용

---

## Phase 1 — 전역 컴포넌트

### TASK-005 · 전역 내비게이션 HTML·CSS 구현
**참조**: REQ-07-AC1, REQ-07-AC3, design.md §4.1  
**설명**: `<header>`와 `<nav>` 마크업, 6개 메뉴 항목, 언어 전환 링크, 현재 페이지 강조 스타일을 구현한다.  
**완료 기준**:
- [ ] `<nav aria-label="주 내비게이션">`이 존재한다
- [ ] 각 링크에 적절한 `href`가 연결되어 있다
- [ ] 활성 링크에 `aria-current="page"`와 시각적 강조(하단 선)가 적용된다
- [ ] 1024px 이상에서 가로 메뉴가 표시된다

---

### TASK-006 · 햄버거 메뉴 JS 구현
**참조**: REQ-07-AC2, design.md §4.1  
**설명**: `js/nav.js`에서 768px 미만에서 메뉴 토글, `aria-expanded` 갱신, `Escape` 키 닫힘, 열림 시 첫 항목 포커스 이동을 구현한다.  
**완료 기준**:
- [ ] 768px 미만에서 메뉴가 접힌 상태로 시작한다
- [ ] 버튼 클릭 시 `aria-expanded`가 `true`/`false`로 토글된다
- [ ] `Escape` 키로 메뉴가 닫히고 버튼으로 포커스가 돌아온다
- [ ] JS가 비활성화된 환경에서도 내비게이션 링크가 접근 가능하다 (graceful degradation)

---

### TASK-007 · Footer 구현
**참조**: REQ-06-AC1, REQ-08, design.md §4.5  
**설명**: 회사명, 이메일 mailto 링크, 언어 전환 링크, 저작권 문구를 포함한 `<footer>`를 구현한다.  
**완료 기준**:
- [ ] `<footer role="contentinfo">`가 존재한다
- [ ] `filabs.kr@gmail.com`이 `<a href="mailto:filabs.kr@gmail.com">`으로 표시된다
- [ ] 언어 전환 링크(`/en/` ↔ `/`)가 있다
- [ ] 저작권 연도가 표시된다

---

### TASK-008 · 404 페이지 구현
**참조**: REQ-09, design.md §8.3  
**설명**: `404.html`을 작성하여 "페이지를 찾을 수 없습니다" 메시지와 홈 링크를 제공한다.  
**완료 기준**:
- [ ] `404.html`이 루트에 존재한다
- [ ] 홈(`/`)으로 이동하는 링크가 있다
- [ ] 전역 내비게이션과 같은 구조를 공유한다

---

## Phase 2 — 한국어 페이지 구현

### TASK-009 · 홈 페이지 (`/index.html`)
**참조**: REQ-01, design.md §2.1  
**설명**: Hero, 서비스 개요, 연구 소개, 대표 소개, 문의 CTA 섹션을 포함한 홈 페이지를 구현한다.  
**완료 기준**:
- [ ] Hero 섹션에 "FILABS", "Future Intelligence Lab", 서비스 3종 태그라인, CTA 2개가 있다
- [ ] 렌즈 플레어·글리터 등 과장 효과가 없다
- [ ] 서비스·연구·소개 각 섹션에 해당 페이지 링크가 있다
- [ ] 360px 화면에서 가로 스크롤이 없다

---

### TASK-010 · 서비스 페이지 (`/services/index.html`)
**참조**: REQ-02, design.md §2.2  
**설명**: AI Strategy, Consulting, Software Development 세 섹션과 "곧 공개" 고객 사례 플레이스홀더를 구현한다.  
**완료 기준**:
- [ ] 세 서비스 섹션이 각각 독립적으로 표시된다
- [ ] 각 섹션에 서비스명·설명·문의 CTA가 있다
- [ ] 고객 사례 영역에 미공개 수치나 케이스가 없다
- [ ] "곧 공개" 플레이스홀더가 있다

---

### TASK-011 · 연구 페이지 (`/research/index.html`)
**참조**: REQ-03, design.md §2.3  
**설명**: PoP-AI Lab 소개, SINDy 방법론, 4개 실험 목록, 범위 명시 문구를 구현한다.  
**완료 기준**:
- [ ] "연세 2026 AI Showcase", "PoP-AI Lab", SINDy 설명이 있다
- [ ] Cart-Pole, Lorenz-63, Silverbox, AEK 실험이 표시된다
- [ ] AEK 항목에 "(시뮬레이션 모델만)" 또는 동의어 범위 명시가 있다
- [ ] 연구 결과와 고객 성과를 직접 연결하는 서술이 없다
- [ ] 블랙박스 대신 항·계수 확인, 실패 사전 진단 내용이 포함된다

---

### TASK-012 · 연구소 소개 페이지 (`/about/index.html`)
**참조**: REQ-04, design.md §2.4  
**설명**: 이재현 Lab Director 소개와 연구소 비전을 사실 기반으로 구현한다.  
**완료 기준**:
- [ ] 이재현, Lab Director, 공학박사, 연세대학교 인공지능대학원, KAIST Professional MBA가 표시된다
- [ ] 검증되지 않은 수상·수치·인증이 없다

---

### TASK-013 · 인사이트 페이지 (`/insights/index.html`)
**참조**: REQ-05, design.md §2.5  
**설명**: 아티클 목록과 빈 상태("곧 발행 예정") UI를 구현한다.  
**완료 기준**:
- [ ] 아티클이 없을 때 "곧 발행 예정" 안내 문구가 표시된다
- [ ] 아티클이 있을 때 발행일 최신순 목록이 표시된다
- [ ] 각 아티클 항목에 제목·발행일·요약이 포함된다

---

### TASK-014 · 문의 페이지 (`/contact/index.html`)
**참조**: REQ-06, design.md §2.6  
**설명**: 이메일 연락처와 선택적 문의 양식(서버리스)을 구현한다.  
**완료 기준**:
- [ ] `filabs.kr@gmail.com`이 `mailto:` 링크로 표시된다
- [ ] 미공개 전화번호·SNS 계정이 없다
- [ ] 양식이 있을 경우 모든 입력 필드에 `<label>`이 연결되어 있다
- [ ] 양식 제출이 서버리스 방식(Formspree 또는 mailto)으로 처리된다

---

## Phase 3 — 영어 페이지 구현

### TASK-015 · 영어 홈 페이지 (`/en/index.html`)
**참조**: REQ-08, design.md §7  
**설명**: Phase 2 한국어 홈 페이지와 동일한 구조·정보를 영어로 구현한다.  
**완료 기준**:
- [ ] `<html lang="en">` 선언
- [ ] 모든 UI 텍스트가 영어
- [ ] `hreflang="ko"` 대응 한국어 페이지 링크 포함
- [ ] 언어 전환 링크가 `/`로 연결된다

---

### TASK-016 · 영어 서비스 페이지 (`/en/services/index.html`)
**참조**: REQ-02, REQ-08  
**완료 기준**: TASK-010과 동일한 기준을 영어로 충족

---

### TASK-017 · 영어 연구 페이지 (`/en/research/index.html`)
**참조**: REQ-03, REQ-08  
**완료 기준**: TASK-011과 동일한 기준을 영어로 충족

---

### TASK-018 · 영어 연구소 소개 페이지 (`/en/about/index.html`)
**참조**: REQ-04, REQ-08  
**완료 기준**: TASK-012와 동일한 기준을 영어로 충족

---

### TASK-019 · 영어 인사이트 페이지 (`/en/insights/index.html`)
**참조**: REQ-05, REQ-08  
**완료 기준**: TASK-013과 동일한 기준을 영어로 충족

---

### TASK-020 · 영어 문의 페이지 (`/en/contact/index.html`)
**참조**: REQ-06, REQ-08  
**완료 기준**: TASK-014와 동일한 기준을 영어로 충족

---

## Phase 4 — 경로 보존 검증

### TASK-021 · 기존 경로 무결성 확인
**참조**: REQ-09, design.md §8.2  
**설명**: 구현 작업으로 기존 경로가 변경되거나 손상되지 않았는지 확인한다.  
**완료 기준**:
- [ ] `/hanjulkkuk/index.html` 원본 내용 유지
- [ ] `/hanjulkkuk/privacy.html` 원본 내용 유지
- [ ] `/hanjulkkuk/privacy_20261205.html` 원본 내용 유지
- [ ] `/hanjulkkuk/try/index.html` 원본 내용 유지
- [ ] `/google2171760ad2be24bb.html` 원본 내용 유지

---

## Phase 5 — 품질 검증

### TASK-022 · 반응형 레이아웃 검증
**참조**: REQ-01-AC4, REQ-10, design.md §3.5  
**설명**: 360px·640px·768px·1024px·1280px 뷰포트에서 모든 페이지의 레이아웃을 확인한다.  
**완료 기준**:
- [ ] 360px에서 가로 스크롤이 없다
- [ ] 768px 미만에서 햄버거 메뉴가 표시된다
- [ ] 모든 텍스트가 각 중단점에서 잘리지 않는다

---

### TASK-023 · 접근성 검증
**참조**: REQ-11, design.md §5  
**설명**: Lighthouse Accessibility 감사, 키보드 탐색, 스크린 리더(NVDA 또는 VoiceOver) 기본 동작을 확인한다.  
**완료 기준**:
- [ ] Lighthouse Accessibility 점수 90점 이상 (모든 주요 페이지)
- [ ] 키보드만으로 내비게이션·버튼·폼을 조작할 수 있다
- [ ] 모든 이미지에 적절한 `alt`가 있다
- [ ] 제목 계층이 h1→h2→h3 순서를 지킨다
- [ ] WCAG 2.1 AA 명도 대비(4.5:1)를 충족한다

---

### TASK-024 · 성능 검증
**참조**: REQ-10-AC1, REQ-10-AC4, design.md §6  
**설명**: Lighthouse Performance 감사와 외부 의존성 목록을 확인한다.  
**완료 기준**:
- [ ] Lighthouse Performance 점수 90점 이상 (홈 페이지 기준)
- [ ] 외부 리소스가 글꼴 CDN 1개뿐이다
- [ ] 모든 이미지에 `width`·`height`가 명시되어 있다
- [ ] JS 파일에 `defer` 속성이 있다

---

### TASK-025 · `prefers-reduced-motion` 동작 확인
**참조**: REQ-10-AC5, design.md §4.3·§4.4  
**설명**: OS/브라우저에서 모션 감소 설정을 활성화한 뒤, 모든 전환·애니메이션이 비활성화되는지 확인한다.  
**완료 기준**:
- [ ] `prefers-reduced-motion: reduce` 환경에서 CSS 전환·애니메이션이 없다
- [ ] 기능적 동작(메뉴 열림·닫힘)은 여전히 동작한다

---

### TASK-026 · 다국어 전환 동작 확인
**참조**: REQ-08  
**설명**: 각 한국어 페이지의 언어 전환 링크가 대응하는 영어 페이지로, 각 영어 페이지의 언어 전환 링크가 대응하는 한국어 페이지로 올바르게 이동하는지 확인한다.  
**완료 기준**:
- [ ] 모든 6개 페이지 쌍(홈·서비스·연구·소개·인사이트·문의)에서 언어 전환이 정확히 동작한다
- [ ] `hreflang` 속성이 올바르게 선언되어 있다

---

## 태스크 — 요구사항 추적 매트릭스

| 태스크 | REQ-01 | REQ-02 | REQ-03 | REQ-04 | REQ-05 | REQ-06 | REQ-07 | REQ-08 | REQ-09 | REQ-10 | REQ-11 |
|--------|:------:|:------:|:------:|:------:|:------:|:------:|:------:|:------:|:------:|:------:|:------:|
| TASK-001 | | | | | | | | | ✓ | | |
| TASK-002 | | | | | | | | | | ✓ | ✓ |
| TASK-003 | | | | | | | | | | ✓ | |
| TASK-004 | | | | | | | | ✓ | | ✓ | |
| TASK-005 | | | | | | | ✓ | | | | ✓ |
| TASK-006 | | | | | | | ✓ | | | | ✓ |
| TASK-007 | | | | | | ✓ | | ✓ | | | |
| TASK-008 | | | | | | | | | ✓ | | |
| TASK-009 | ✓ | | | | | | | | | | |
| TASK-010 | | ✓ | | | | | | | | | |
| TASK-011 | | | ✓ | | | | | | | | |
| TASK-012 | | | | ✓ | | | | | | | |
| TASK-013 | | | | | ✓ | | | | | | |
| TASK-014 | | | | | | ✓ | | | | | ✓ |
| TASK-015~020 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | | ✓ | | | |
| TASK-021 | | | | | | | | | ✓ | | |
| TASK-022 | ✓ | | | | | | ✓ | | | ✓ | |
| TASK-023 | | | | | | | | | | | ✓ |
| TASK-024 | | | | | | | | | | ✓ | |
| TASK-025 | | | | | | | | | | ✓ | |
| TASK-026 | | | | | | | | ✓ | | | |
