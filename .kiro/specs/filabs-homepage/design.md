# FI Labs 홈페이지 — 디자인 명세

> 버전: 1.0 · 작성일: 2026-12-07  
> 범위: GitHub Pages 정적 사이트 (HTML · CSS · JS, 빌드 도구 없음)

---

## 1. 정보 구조 (IA)

### 1.1 사이트맵

```
/                          ← 홈 (한국어)
├── services/              ← 서비스
├── research/              ← 연구
├── about/                 ← 연구소 소개
├── insights/              ← 인사이트
│   └── [slug]/            ← 개별 아티클 (추후 추가)
├── contact/               ← 문의
│
/en/                       ← 홈 (영어)
├── en/services/
├── en/research/
├── en/about/
├── en/insights/
└── en/contact/
│
/hanjulkkuk/               ← 기존 경로 (변경 금지)
│   ├── index.html
│   ├── privacy.html
│   ├── privacy_20261205.html
│   └── try/index.html
└── google2171760ad2be24bb.html  ← 기존 파일 (변경 금지)
```

### 1.2 파일 구조

```
filabs-site/
├── index.html                  ← 한국어 홈
├── style.css                   ← 전역 스타일 (기존 파일 확장)
├── js/
│   ├── nav.js                  ← 내비게이션 (햄버거, aria)
│   └── lang.js                 ← 언어 전환 유틸리티
├── services/index.html
├── research/index.html
├── about/index.html
├── insights/index.html
├── contact/index.html
├── en/
│   ├── index.html
│   ├── services/index.html
│   ├── research/index.html
│   ├── about/index.html
│   ├── insights/index.html
│   └── contact/index.html
├── assets/
│   └── fonts/                  ← 글꼴 CDN 대체 불가 시 로컬 폰트
├── google2171760ad2be24bb.html ← 보존 (변경 금지)
└── hanjulkkuk/                 ← 보존 (변경 금지)
```

---

## 2. 페이지별 섹션 구성

### 2.1 홈 (`/`)

| 순서 | 섹션명 | 주요 요소 |
|------|--------|-----------|
| 1 | Hero | 회사 정의 한 문장, "FILABS" 로고, 슬로건 "Future Intelligence Lab", 정지 비주얼(브랜드 도형 또는 Blender 렌더). 궤적·파티클·애니메이션 없음 |
| 2 | 하는 일 | 서비스 3종 번호 목록 (AI Strategy · Consulting · Software Development), 각 항목에 한 줄 설명 + 서비스 페이지 링크 |
| 3 | 일하는 원칙 | 어두운 띠 한 섹션. 짧은 원칙 문장 나열. 데이터·수식·차트 없음 |
| 4 | 연구 분야 | FI Labs 연구 분야 간략 소개(설명 가능한 AI 등), 연구 페이지 링크. 계수·수치·그림 없음 |
| 5 | 연구소장 | 이재현 연구소장 이름·직함·학력 2줄, 소개 페이지 링크 |
| 6 | 문의 CTA | 이메일 주소 + 문의 페이지 링크 |
| 7 | Footer | 회사명, 연락 이메일, 언어 전환 링크, 저작권 |

### 2.2 서비스 (`/services/`)

| 순서 | 섹션명 | 주요 요소 |
|------|--------|-----------|
| 1 | 페이지 헤더 | 제목 "서비스", 한 줄 소개 |
| 2 | AI Strategy | 서비스 설명, 접근 방식 |
| 3 | Consulting | AI 도입 전략·기술사업화·디지털 전환·프로젝트 관리 항목 |
| 4 | Software Development | 맞춤형 AI 소프트웨어·업무 자동화·구현 항목, 패션 등 적용 분야 예시 |
| 5 | 고객 사례 | "곧 공개" 플레이스홀더 (실 사례·수치 미포함) |
| 6 | 문의 CTA | 이메일 링크 |

### 2.3 연구 (`/research/`)

| 순서 | 섹션명 | 주요 요소 |
|------|--------|-----------|
| 1 | 페이지 헤더 | 제목 "연구", 한 줄 소개 |
| 2 | 연구 분야 | 설명 가능한 AI, 물리 시스템 방정식 학습 등 연구 방향을 짧은 글로 소개. 수식·표·차트 없음 |
| 3 | 공개 연구 — PoP-AI Lab | 프로젝트명, 발표 행사(연세 2026 AI Showcase), SINDy 접근 방식(블랙박스 대신 방정식 구조 확인·데이터 부족 시 실패 사전 진단), 다룬 시스템(Cart-Pole · Lorenz-63 · Silverbox · AEK)을 짧은 글로만 요약. 계수 값·R² 수치·그림·영상 장면 없음. AEK 항목에 "(시뮬레이션 모델만)" 명시 |
| 4 | 범위 명시 | 연구 결과와 고객 성과를 직접 연결하지 않는다는 명시 문구 |

### 2.4 연구소 소개 (`/about/`)

| 순서 | 섹션명 | 주요 요소 |
|------|--------|-----------|
| 1 | 페이지 헤더 | 제목 "연구소 소개" |
| 2 | 대표 소개 | 이재현 Lab Director, 공학박사, 연세대학교 인공지능대학원, KAIST Professional MBA |
| 3 | 연구소 비전 | 사실 기반 서술만 (수치·수상 미포함) |
| 4 | 문의 CTA | 이메일 링크 |

### 2.5 인사이트 (`/insights/`)

| 순서 | 섹션명 | 주요 요소 |
|------|--------|-----------|
| 1 | 페이지 헤더 | 제목 "인사이트" |
| 2 | 아티클 목록 | 발행일 최신순, 각 항목: 제목·발행일·요약 |
| 3 | 빈 상태 | 아티클 없을 때 "곧 발행 예정" 안내 |

### 2.6 문의 (`/contact/`)

| 순서 | 섹션명 | 주요 요소 |
|------|--------|-----------|
| 1 | 페이지 헤더 | 제목 "문의" |
| 2 | 연락처 | `filabs.kr@gmail.com` mailto 링크 |
| 3 | 문의 양식 (선택) | 이름·이메일·메시지 필드, 서버리스 제출(Formspree 또는 mailto fallback) |

---

## 3. 비주얼 시스템

### 3.1 디자인 원칙

- **신뢰와 전문성**: 절제된 색상, 명확한 타이포그래피, 충분한 여백
- **첫 화면의 강렬함**: Hero는 굵은 타이포그래피와 정지 비주얼(브랜드 도형 또는 Blender 렌더)로 임팩트. 궤적·파티클·렌즈 플레어·글리터 애니메이션 금지
- **종이색 바탕 · 잉크색 텍스트**: 밝은 바탕이 기본. 어두운 띠는 원칙 섹션 등 한 곳에만 허용
- **연구소 톤**: IBM Plex Mono 고정폭 라벨(번호·날짜·분류)로 연구소 느낌 부여. 코발트 강조색은 한 곳에만
- **가독성 우선**: 콘텐츠 계층 명확, 불필요한 장식 배제

### 3.2 색상 토큰

```css
/* 기본 팔레트 — 종이색 밝은 바탕 · 잉크색 텍스트 */
--color-bg:        #f5f4f0;   /* 종이색 — 메인 배경 */
--color-surface:   #edecea;   /* 카드·섹션 배경 */
--color-surface-dark: #1a1a1a; /* 어두운 띠 (원칙 섹션 등 한 곳만) */
--color-border:    #d6d4cf;   /* 구분선 */
--color-text-primary:   #1a1a1a;  /* 본문 주 텍스트 (잉크색) */
--color-text-secondary: #5a5750;  /* 보조 텍스트 */
--color-text-on-dark:   #f5f4f0;  /* 어두운 띠 위 텍스트 */
--color-accent:    #1a4fd6;   /* 강조·링크·CTA (코발트 — 한 곳만) */
--color-accent-hover: #1340b8; /* 호버 상태 */
--color-label:     #5a5750;   /* 고정폭 글꼴 라벨 색상 */
```

> 명도 대비: `--color-text-primary` / `--color-bg` ≈ 14.5:1 (WCAG AA·AAA 충족)  
> `--color-accent` / `--color-bg` ≈ 5.2:1 (WCAG AA 충족)

### 3.3 타이포그래피

| 역할 | 한국어 | 영어 | 크기 | 굵기 |
|------|--------|------|------|------|
| 디스플레이 (Hero) | IBM Plex Sans KR | IBM Plex Sans | clamp(2.5rem, 6vw, 5rem) | 700 |
| H1 | IBM Plex Sans KR | IBM Plex Sans | clamp(1.75rem, 4vw, 2.5rem) | 700 |
| H2 | IBM Plex Sans KR | IBM Plex Sans | clamp(1.25rem, 3vw, 1.75rem) | 600 |
| H3 | IBM Plex Sans KR | IBM Plex Sans | 1.125rem | 600 |
| 본문 | IBM Plex Sans KR | IBM Plex Sans | 1rem | 400 |
| 라벨 (번호·날짜·분류) | IBM Plex Mono | IBM Plex Mono | 0.75rem | 400 |
| 소형 보조 | IBM Plex Sans KR | IBM Plex Sans | 0.875rem | 400 |

**글꼴 로드 (CDN)**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;600;700&family=IBM+Plex+Mono:wght@400&display=swap" rel="stylesheet">
```

### 3.4 간격 시스템 (8px 그리드)

```css
--space-1:  0.5rem;   /*  8px */
--space-2:  1rem;     /* 16px */
--space-3:  1.5rem;   /* 24px */
--space-4:  2rem;     /* 32px */
--space-6:  3rem;     /* 48px */
--space-8:  4rem;     /* 64px */
--space-12: 6rem;     /* 96px */
--space-16: 8rem;     /* 128px */
```

### 3.5 반응형 중단점

| 이름 | 최솟값 | 용도 |
|------|--------|------|
| xs | 360px | 최소 지원 너비 |
| sm | 640px | 단일 열 → 2열 전환 |
| md | 768px | 햄버거 → 가로 내비게이션 |
| lg | 1024px | 최대 콘텐츠 너비 활용 |
| xl | 1280px | 넓은 여백 |

**최대 콘텐츠 너비**: `max-width: 1200px; margin-inline: auto; padding-inline: var(--space-4);`

---

## 4. 컴포넌트 명세

### 4.1 전역 내비게이션 (`<nav>`)

```
[로고/FILABS]  홈  서비스  연구  연구소 소개  인사이트  문의  [🌐 EN]
                                                              ← 768px 미만: 햄버거 버튼
```

- `<header role="banner">` 내부에 `<nav aria-label="주 내비게이션">`
- 현재 페이지 링크에 `aria-current="page"` 및 시각적 강조(하단 2px 선)
- 햄버거 버튼: `<button aria-expanded="false" aria-controls="nav-menu" aria-label="메뉴 열기">` — JS로 `aria-expanded` 토글
- 메뉴 열림 시 포커스가 첫 번째 항목으로 이동, `Escape`로 닫힘
- 스크롤 시 배경에 `backdrop-filter: blur` 또는 불투명 배경 전환

### 4.2 Hero 섹션

- 전체 뷰포트 높이(`min-height: 100svh`) 또는 최소 560px
- 텍스트 레이어: 회사 정의 한 문장(디스플레이 크기), 슬로건(H2), 서비스 3종 태그라인(소형 보조), CTA 2개
- 비주얼: 정지 도형(브랜드 형태) 또는 Blender 렌더 이미지. 궤적·파티클·플레어 금지. 이미지 사용 시 `fetchpriority="high"`, `loading="lazy"` 금지(LCP 대상)
- 애니메이션 전면 금지 (`prefers-reduced-motion` 설정 여부와 무관)

### 4.3 카드 컴포넌트

```html
<article class="card">
  <h3 class="card__title">...</h3>
  <p class="card__body">...</p>
  <a class="card__link" href="...">자세히 보기 <span aria-hidden="true">→</span></a>
</article>
```

- 호버/포커스 시 `border-color` 전환 (transform·box-shadow 최소화)
- `prefers-reduced-motion: reduce` 시 전환 효과 제거

### 4.4 CTA 버튼

```html
<a class="btn btn--primary" href="/contact/">문의하기</a>
<a class="btn btn--secondary" href="/services/">서비스 보기</a>
```

```css
.btn {
  display: inline-block;
  padding: var(--space-2) var(--space-4);
  border-radius: 4px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.btn--primary  { background: var(--color-accent); color: #ffffff; }
.btn--secondary { background: transparent; border: 1px solid var(--color-accent); color: var(--color-accent); }

@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}
```

### 4.5 Footer

```
FILABS — Future Intelligence Lab
filabs.kr@gmail.com
한국어 | English
© 2026 FI Labs. All rights reserved.
```

- `<footer role="contentinfo">`
- 언어 전환 링크는 `<a hreflang="en" href="/en/">English</a>` / `<a hreflang="ko" href="/">한국어</a>` 형식

### 4.6 "곧 공개" 플레이스홀더

```html
<div class="placeholder" aria-label="준비 중인 콘텐츠">
  <p>곧 공개됩니다.</p>
</div>
```

---

## 5. 접근성 (Accessibility)

### 5.1 기준

- WCAG 2.1 Level AA 준수
- Lighthouse Accessibility 점수 90점 이상

### 5.2 필수 구현 사항

| 항목 | 요구 사항 |
|------|-----------|
| 랜드마크 | `<header>`, `<nav>`, `<main>`, `<footer>` 각 1개 사용 |
| 제목 계층 | 페이지당 `<h1>` 1개, 계층 건너뜀 금지 (h1→h2→h3) |
| 포커스 표시 | `outline` 제거 금지; `:focus-visible` 명시적 스타일 |
| 색상 의존 | 색상만으로 정보 전달 금지 (텍스트 또는 아이콘 병행) |
| 이미지 대체 텍스트 | 의미 있는 이미지: 설명적 `alt`; 장식 이미지: `alt=""` |
| 폼 | `<label for>` + `<input id>` 연결, 오류 메시지 `aria-describedby` |
| 언어 속성 | `<html lang="ko">` (한국어), `<html lang="en">` (영어) |
| 모션 | `@media (prefers-reduced-motion: reduce)` 모든 애니메이션 비활성화 |

### 5.3 `:focus-visible` 스타일 예시

```css
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
```

---

## 6. 성능 (Performance)

### 6.1 목표

| 지표 | 목표값 |
|------|--------|
| Lighthouse Performance | 90점 이상 |
| LCP (Largest Contentful Paint) | 2.5초 이하 |
| CLS (Cumulative Layout Shift) | 0.1 이하 |
| 외부 의존성 | 글꼴 CDN 1개만 |

### 6.2 구현 전략

- **CSS**: 단일 `style.css` 또는 페이지별 인라인 `<style>` — 렌더 차단 최소화
- **JS**: 각 `.js` 파일에 `defer` 속성, 번들러 없이 ES모듈 사용 가능
- **이미지**: 모든 이미지에 `width`, `height` 명시 (CLS 방지); WebP 형식 권장; Hero 이미지(있을 경우) `fetchpriority="high"`
- **글꼴**: `display=swap` (Google Fonts CDN 파라미터), `<link rel="preconnect">` 선언
- **HTML**: 불필요한 공백·주석 최소화; `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`
- **캐시**: GitHub Pages 기본 캐시 활용; 정적 에셋 파일명 버전 해시 불필요 (단순 사이트)

---

## 7. 국제화 (i18n)

### 7.1 URL 구조

| 언어 | 경로 패턴 |
|------|-----------|
| 한국어 (기본) | `/`, `/services/`, `/research/`, … |
| 영어 | `/en/`, `/en/services/`, `/en/research/`, … |

### 7.2 HTML 구조 원칙

- 각 언어별 독립 HTML 파일 (동적 번역 라이브러리 미사용)
- `<html lang="ko">` / `<html lang="en">`
- `<link rel="alternate" hreflang="en" href="/en/">` (한국어 페이지에)
- `<link rel="alternate" hreflang="ko" href="/">` (영어 페이지에)
- `<link rel="canonical" href="...">` 각 페이지에 명시

### 7.3 언어 전환 UI

- 내비게이션 우측과 Footer 양쪽에 언어 전환 링크 배치
- 현재 언어를 `aria-current="true"` 로 표시
- 아이콘 사용 시 텍스트 레이블 병행 (접근성)

### 7.4 콘텐츠 관리

- 한국어·영어 파일을 쌍으로 관리; 한쪽 수정 시 대응 파일도 갱신
- 인사이트 아티클: 언어별 `/insights/[slug].html` / `/en/insights/[slug].html`

---

## 8. 배포 및 경로 보존 전략

### 8.1 GitHub Pages 설정

- 저장소 루트 = 사이트 루트 (`/`)
- `index.html` 파일이 디렉터리 루트 역할 (디렉터리명 + `/` 접근 시 자동 서빙)
- 별도 빌드 파이프라인 없음 — 푸시 즉시 배포

### 8.2 기존 경로 보존

다음 파일과 디렉터리는 **절대 변경·이동·삭제하지 않는다**:

| 경로 | 조치 |
|------|------|
| `/hanjulkkuk/index.html` | 원본 그대로 유지 |
| `/hanjulkkuk/privacy.html` | 원본 그대로 유지 |
| `/hanjulkkuk/privacy_20261205.html` | 원본 그대로 유지 |
| `/hanjulkkuk/try/index.html` | 원본 그대로 유지 |
| `/google2171760ad2be24bb.html` | 원본 그대로 유지 |

### 8.3 404 처리

GitHub Pages는 존재하지 않는 경로에 대해 `404.html`을 서빙한다.

```
404.html
├── 메시지: "페이지를 찾을 수 없습니다"
├── 홈 링크: `/` (한국어)
└── 간단한 내비게이션
```

### 8.4 `style.css` 기존 파일

- 루트의 `style.css`는 기존 `/hanjulkkuk/` 경로가 참조할 수 있으므로 덮어쓰기 전 의존성 확인
- 새 사이트 스타일은 `style.css`를 확장하거나 별도 `main.css`로 분리

---

## 9. SEO 메타데이터 (최소 요건)

각 HTML 파일에 포함할 메타 태그:

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>[페이지 제목] | FILABS</title>
<meta name="description" content="[페이지별 설명, 150자 이내]">
<link rel="canonical" href="https://[도메인]/[경로]/">
<link rel="alternate" hreflang="ko" href="https://[도메인]/[경로]/">
<link rel="alternate" hreflang="en" href="https://[도메인]/en/[경로]/">
<meta property="og:title" content="[페이지 제목] | FILABS">
<meta property="og:description" content="[페이지별 설명]">
<meta property="og:type" content="website">
```
