// FI Labs 사이트 생성기 v4 — 한 · 영 6쪽을 정적 HTML로 씁니다.
// node build.mjs            → 저장소 루트에 씀 (GitHub Pages)
// node build.mjs --out DIR  → DIR에 미리보기용으로 씀 (assets 복사)
// /hanjulkkuk/ · google*.html 은 건드리지 않습니다.
import { writeFileSync, mkdirSync, copyFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const outIdx = process.argv.indexOf('--out');
const OUT = outIdx > 0 ? process.argv[outIdx + 1] : ROOT;
const PREVIEW = outIdx > 0;
// 도메인을 사면 여기에 적습니다 (예: 'https://filabs.kr'). 또는 node build.mjs --site https://...
// 비어 있으면 canonical · og:url · sitemap.xml 을 쓰지 않습니다.
const DOMAIN = 'https://filabs.kr';
const siteIdx = process.argv.indexOf('--site');
const BASE = (siteIdx > 0 ? process.argv[siteIdx + 1] : DOMAIN).replace(/\/$/, '');

// 연구소장 구역: 하는 일 · 관심 분야 · PoP-AI Lab 결과 도식 (약력은 캡틴 12-09 결정으로 싣지 않음)
// 도식 숫자 = PoP-AI Lab 출품 영상 (사이트에는 출품처 표기 안 함 · 캡틴 12-09)의 진자 결과 (dq/dτ = 1.002 p′, dp′/dτ = −1.000 sin q) 그대로
function pendulumOrbit(E, n = 220) {
  // p²/2 − cos q = E 인 닫힌 궤도를 RK4로 한 바퀴 적분
  let q = 0, p = Math.sqrt(2 * (E + 1)); const pts = [[q, p]];
  const f = (q, p) => [p, -Math.sin(q)];
  const T = 4 * Math.PI, h = T / n;
  for (let i = 0; i < n; i++) {
    const [a1, b1] = f(q, p), [a2, b2] = f(q + h / 2 * a1, p + h / 2 * b1);
    const [a3, b3] = f(q + h / 2 * a2, p + h / 2 * b2), [a4, b4] = f(q + h * a3, p + h * b3);
    q += h / 6 * (a1 + 2 * a2 + 2 * a3 + a4); p += h / 6 * (b1 + 2 * b2 + 2 * b3 + b4); pts.push([q, p]);
  }
  return pts;
}
function directorFig(lang) {
  const ko = lang === 'ko';
  const X = q => 30 + (q + Math.PI) / (2 * Math.PI) * 290, Y = p => 190 - p * 62;
  const orbits = [-0.85, -0.55, -0.15, 0.35, 0.8].map((E, k) => {
    const pts = pendulumOrbit(E);
    const d = pts.map(([q, p], i) => `${i ? 'L' : 'M'}${X(q).toFixed(1)} ${Y(p).toFixed(1)}`).join('');
    const dots = pts.filter((_, i) => i % 22 === k % 4).map(([q, p]) => `<circle cx="${X(q).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="2.6"/>`).join('');
    return `<path d="${d}" class="o${k === 4 ? ' hi' : ''}"/><g class="pt">${dots}</g>`;
  }).join('');
  return `<figure class="dir-fig"><svg viewBox="0 0 640 380" role="img" aria-label="${ko ? '왼쪽은 이상적 진자 모델의 위상도, 오른쪽은 PoP-AI Lab에서 식별한 운동 방정식' : 'Left, an idealized pendulum phase portrait. Right, the equations of motion identified in PoP-AI Lab'}">
<text x="30" y="44" class="cap">${ko ? '위상도 (q, p′)' : 'PHASE PORTRAIT (q, p′)'}</text>
<line x1="30" y1="190" x2="320" y2="190" class="ax"/><line x1="175" y1="60" x2="175" y2="320" class="ax"/>
${orbits}
<text x="316" y="210" class="axl">q</text><text x="183" y="70" class="axl">p′</text>
<line x1="356" y1="60" x2="356" y2="320" class="sep"/>
<text x="384" y="44" class="cap">${ko ? '찾아낸 식' : 'IDENTIFIED'}</text>
<text x="384" y="150" class="eq">dq/dτ = <tspan class="c">1.002</tspan> p′</text>
<text x="384" y="214" class="eq">dp′/dτ = <tspan class="c">−1.000</tspan> sin q</text>
<text x="384" y="300" class="note">${ko ? '항과 계수를 하나씩 확인' : 'Every term and coefficient'}</text>
<text x="384" y="322" class="note">${ko ? '할 수 있는 식' : 'can be checked'}</text>
</svg><figcaption><span class="mono">PoP-AI Lab · ${ko ? '2026 연구' : '2026 research'}</span>${ko ? '오른쪽 식은 진자의 잠재 궤적에 SINDy를 적용해 구한 운동 방정식입니다. 왼쪽 선과 점은 이상적 진자 모델로 계산한 설명용 예시입니다.' : 'The equations on the right were identified with SINDy from the pendulum’s latent trajectories. The curves and dots on the left are an illustration computed from an idealized pendulum model.'}</figcaption></figure>`;
}
function directorFigs(lang, d) {
  const ko = lang === 'ko', up = '../'.repeat(d);
  const F = [
    ['lab-pendulum', 948, ko ? '진자 실험 장치와 위상 공간. 진자 시뮬레이터로 만든 궤적 200개 (회전 · 큰 진동 · 작은 진동)에서 지배 방정식을 되찾을 수 있는지 시험했습니다.' : 'Pendulum rig and phase space. 200 simulated trajectories (rotation, large and small oscillation) were used to test whether the governing equation can be recovered.',
      ko ? '진자 실험 장치와 위상 공간 궤적 그림' : 'Pendulum rig and phase-space trajectories'],
    ['lab-energy', 792, ko ? '해밀토니안 제약 오토인코더. 잠재 공간에서 찾은 식의 에너지 면 H(q, p′) 위에 시험 궤적 40개가 놓입니다.' : 'Hamiltonian-constrained autoencoder. Forty test trajectories lie on the energy surface H(q, p′) of the identified equation in latent space.',
      ko ? '해밀토니안 신경망 식과 잠재 공간 에너지 면 그림' : 'Hamiltonian network equations and the latent energy surface'],
  ];
  return `<div class="wrap dir-figs">${F.map(([n, h, cap, alt]) => `<figure><img src="${up}assets/img/${n}-2000.webp" srcset="${up}assets/img/${n}-1000.webp 1000w, ${up}assets/img/${n}-2000.webp 2000w" sizes="(max-width: 1240px) 100vw, 1180px" width="2000" height="${h}" alt="${alt}" loading="lazy" decoding="async"><figcaption><span class="mono">PoP-AI Lab · 2026</span>${cap}</figcaption></figure>`).join('')}</div>`;
}
function directorBody(lang) {
  const ko = lang === 'ko';
  return `<div class="dir">
<p class="lead">${ko
    ? 'FI Labs의 연구와 프로젝트를 이끕니다. 모델이 낸 답의 근거를 어떻게 설명하고, 데이터가 적을 때 모델을 어떻게 검증할지 연구합니다.'
    : 'Leads research and projects at FI Labs, studying how a model’s answers can be explained and how a model can be validated when data is limited.'}</p>
<p class="dir-sub">${ko ? '기업 프로젝트에서는 업무마다 맞는 검증 기준을 먼저 정합니다.' : 'In company projects, FI Labs sets validation criteria for each workflow first.'}</p>
<p class="mono tags">${(ko ? ['설명 가능한 AI', '시스템 식별', '제한된 데이터에서의 모델 검증', 'AI 도입 전략'] : ['Explainable AI', 'System identification', 'Model validation with limited data', 'AI adoption strategy']).map(t => `<span>${t}</span>`).join('')}</p>`;
}

const SITE = {
  email: 'filabs.kr@gmail.com',
  name: { ko: 'FILABS (에프아이랩스)', en: 'FILABS' },
  year: 2026,
  director: { ko: '이재현', en: 'Jaehyun Lee, Ph.D.' },
  creds: {
    ko: ['공학박사', '연세대학교 인공지능대학원 겸임교수', 'KAIST Professional MBA'],
    en: ['Ph.D. in Engineering', 'Adjunct Professor, Graduate School of Artificial Intelligence, Yonsei University', 'KAIST Professional MBA'],
  },
};

const PAGES = ['', 'services', 'research', 'about', 'insights', 'contact'];

const T = {
  ko: {
    other: 'en', otherLabel: 'EN', menu: '메뉴', close: '닫기',
    nav: { '': '홈', services: '서비스', research: '연구', about: '연구소', insights: '인사이트', contact: '문의' },
    skip: '본문으로 건너뛰기', copy: '주소 복사', copied: '복사했습니다', copyFail: '복사하지 못했습니다. 주소를 선택해 복사해 주세요.',
    title: { '': 'FI Labs — AI 전환을 연구하고 만드는 기술 연구소', services: '서비스 — FI Labs', research: '연구 — FI Labs', about: '연구소 — FI Labs', insights: '인사이트 — FI Labs', contact: '문의 — FI Labs' },
    desc: {
      '': 'FI Labs(에프아이랩스)는 기업의 AI 도입 전략, 컨설팅, 맞춤형 AI 소프트웨어 개발을 하는 서울의 기술 연구소입니다.',
      services: 'AI 도입 전략, AI 전환 · 사업화 컨설팅, 맞춤형 AI 소프트웨어 개발. FI Labs가 하는 일과 일하는 순서를 소개합니다.',
      research: 'FI Labs의 공개 연구와 연구 분야를 소개합니다.',
      about: 'FI Labs 연구소의 일하는 원칙과 연구소장을 소개합니다.',
      insights: 'FI Labs가 연구와 프로젝트에서 얻은 생각을 공유합니다.',
      contact: 'FI Labs 프로젝트 문의: filabs.kr@gmail.com',
    },
    locale: 'ko_KR', og: 'og.jpg',
    place: '서울',
  },
  en: {
    other: 'ko', otherLabel: 'KO', menu: 'Menu', close: 'Close',
    nav: { '': 'Home', services: 'Services', research: 'Research', about: 'Lab', insights: 'Insights', contact: 'Contact' },
    skip: 'Skip to content', copy: 'Copy address', copied: 'Copied', copyFail: 'Copy failed. Select and copy the address.',
    title: { '': 'FI Labs — A technology lab for AI transformation', services: 'Services — FI Labs', research: 'Research — FI Labs', about: 'The Lab — FI Labs', insights: 'Insights — FI Labs', contact: 'Contact — FI Labs' },
    desc: {
      '': 'FI Labs is a Seoul-based technology lab for AI strategy, consulting and custom AI software.',
      services: 'AI adoption strategy, transformation and commercialization consulting, and custom AI software development.',
      research: 'FI Labs research projects, their current status, and our research areas.',
      about: 'How FI Labs works, and who leads the lab.',
      insights: 'Notes from FI Labs research and projects.',
      contact: 'Start a project with FI Labs: filabs.kr@gmail.com',
    },
    locale: 'en_US', og: 'og-en.jpg',
    place: 'Seoul',
  },
};

const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M5 14 33 3v6.5L5 20.5z" fill="currentColor"/><path d="M5 23.5 17.5 18.6v11.6L5 35.1z" fill="currentColor"/><path d="M20.5 17.4 33 12.5v4.8l-12.5 4.9z" fill="#3B6BFF"/><path d="M20.5 25 33 20.1v13.6L20.5 38.6z" fill="currentColor" opacity=".45"/></svg>`;
const ARROW = `<svg class="ar" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

const depthOf = (lang, page) => (lang === 'en' ? 1 : 0) + (page ? 1 : 0);
function href(lang, page, depth) {
  // 게시판은 폴더 주소 (services/)로 걸어 Cloudflare의 index.html → 폴더 주소 308 넘김 한 번을 없앰 · 미리보기 (file://)만 index.html
  const p = '../'.repeat(depth) + (lang === 'en' ? 'en/' : '') + (page ? page + '/' : '');
  return PREVIEW ? p + 'index.html' : (p || './');
}

const absUrl = (lang, page) => BASE + '/' + (lang === 'en' ? 'en/' : '') + (page ? page + '/' : '');
function headMeta(lang, page, up, other) {
  const t = T[lang];
  const img = BASE ? `${BASE}/assets/img/${t.og}` : `${up}assets/img/${t.og}`;
  const out = [];
  if (BASE) {
    out.push(`<link rel="canonical" href="${absUrl(lang, page)}">`);
    out.push(`<link rel="alternate" hreflang="ko" href="${absUrl('ko', page)}">`);
    out.push(`<link rel="alternate" hreflang="en" href="${absUrl('en', page)}">`);
    out.push(`<link rel="alternate" hreflang="x-default" href="${absUrl('ko', page)}">`);
    out.push(`<meta property="og:url" content="${absUrl(lang, page)}">`);
  } else {
    out.push(`<link rel="alternate" hreflang="${t.other}" href="${other}">`);
  }
  out.push(`<meta property="og:type" content="website">`);
  out.push(`<meta property="og:site_name" content="FI Labs">`);
  out.push(`<meta property="og:locale" content="${t.locale}">`);
  out.push(`<meta property="og:title" content="${t.title[page]}">`);
  out.push(`<meta property="og:description" content="${t.desc[page]}">`);
  out.push(`<meta property="og:image" content="${img}">`);
  out.push(`<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`);
  out.push(`<meta property="og:image:alt" content="${lang === 'ko' ? 'FI Labs 로고 조형물과 문구: AI 전환을 연구하고, 설계하고, 직접 만듭니다.' : 'FI Labs logo sculpture with the line: From AI research to working software.'}">`);
  out.push(`<meta name="twitter:card" content="summary_large_image">`);
  return out.join('\n');
}
function orgLd(lang) {
  const o = {
    '@context': 'https://schema.org', '@type': 'Organization',
    name: 'FI Labs', alternateName: ['FILABS', '에프아이랩스'],
    email: SITE.email, description: T[lang].desc[''],
  };
  if (BASE) { o.url = BASE + '/'; o.logo = BASE + '/assets/apple-touch-icon.png'; }
  return `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
}

function shell(lang, page, body) {
  const t = T[lang];
  const depth = depthOf(lang, page);
  const up = '../'.repeat(depth);
  const links = PAGES.filter(p => p).map(p => `<a href="${href(lang, p, depth)}"${p === page ? ' aria-current="page"' : ''}>${t.nav[p]}</a>`).join('');
  const other = href(t.other, page, depth);
  const onDark = page === '' ? ' on-dark' : '';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title[page]}</title>
<meta name="description" content="${t.desc[page]}">
<meta name="theme-color" content="#07090F">
${headMeta(lang, page, up, other)}
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${up}assets/site.css">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${up}assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${up}assets/apple-touch-icon.png">
${page === '' ? orgLd(lang) : ''}
</head>
<body class="p-${page || 'home'}">
<a class="skip" href="#main">${t.skip}</a>
<header class="hd${onDark}"><div class="wrap">
<a class="brand" href="${href(lang, '', depth)}" aria-label="FI Labs ${t.nav['']}">${LOGO}<span>FI Labs</span></a>
<nav class="nav" id="nav" aria-label="${lang === 'ko' ? '주 메뉴' : 'Main'}">${links}</nav>
<p class="lang"><span aria-current="true">${lang.toUpperCase()}</span><a href="${other}" hreflang="${t.other}" lang="${t.other}">${t.other.toUpperCase()}</a></p>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav" data-open="${t.menu}" data-close="${t.close}">${t.menu}</button>
</div></header>
<main id="main">
${body}
</main>
<footer class="ft"><div class="wrap">
<div class="ft-top">
<div class="ft-brand"><a class="brand" href="${href(lang, '', depth)}">${LOGO}<span>FI Labs</span></a><p>Future Intelligence Lab</p></div>
<nav class="ft-nav" aria-label="${lang === 'ko' ? '바닥 메뉴' : 'Footer'}">${links}<a href="${other}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel === 'EN' ? 'English' : '한국어'}</a></nav>
<div class="ft-mail"><span class="mono">${lang === 'ko' ? '문의' : 'Contact'}</span><a href="mailto:${SITE.email}">${SITE.email}</a></div>
</div>
<div class="ft-bot"><span>© ${SITE.year} ${SITE.name[lang]}</span><span class="mono">${t.place} · Est. 2026</span></div>
</div></footer>
<script src="${up}assets/site.js"></script>
</body>
</html>
`;
}

const lab = (n, s) => `<p class="label"><span class="mono">${n}</span>${s}</p>`;
const mailBtns = lang => {
  const t = T[lang];
  return `<div class="mailrow"><a class="mail" href="mailto:${SITE.email}">${SITE.email}</a><button class="copy" type="button" data-copy="${SITE.email}" data-ok="${t.copied}" data-fail="${t.copyFail}">${t.copy}</button><span class="copied" aria-live="polite"></span></div>`;
};

/* 공통 내용 */
const PRACTICE = {
  ko: [
    ['01', 'AI Strategy', 'AI 도입 전략', '어떤 업무에 AI를 붙일지, 무엇으로 성과를 잴지, 어떤 순서로 갈지를 정합니다. 기술의 가능성보다 사업의 우선순위에서 출발합니다.', ['업무 · 데이터 진단', '과제 우선순위와 판단 기준', '단계별 실행 계획']],
    ['02', 'Consulting', '전환 · 사업화 컨설팅', '디지털 전환, 기술사업화, 프로젝트 관리를 실제 조직과 일정에 맞춰 설계하고 끝까지 함께 운영합니다.', ['현황 진단과 과제 정의', '전환 · 사업화 로드맵', '프로젝트 운영 체계']],
    ['03', 'Software Development', '맞춤형 AI 소프트웨어', '회사의 자료와 판단 기준을 담은 AI 소프트웨어와 업무 자동화를 설계하고 직접 만듭니다. 패션을 비롯한 여러 분야의 업무를 대상으로 합니다.', ['요구 · 사양 정의', '시제품과 시험 기록', '배포 · 운영 가능한 소프트웨어']],
  ],
  en: [
    ['01', 'AI Strategy', 'AI adoption strategy', 'We help you choose which workflows to prioritize for AI, how to measure results and in what order to proceed, starting from business priorities rather than technical possibility.', ['Workflow and data assessment', 'Priorities and decision criteria', 'Phased implementation plan']],
    ['02', 'Consulting', 'Transformation & commercialization', 'We design digital transformation, technology commercialization and project management around your organization and timeline, and help run them through delivery.', ['Diagnosis and problem definition', 'Transformation and commercialization roadmap', 'Project operating model']],
    ['03', 'Software Development', 'Custom AI software', 'We design and build AI software and workflow automation around your own data and decision criteria, for fields including fashion.', ['Requirements and specifications', 'Prototype and test results', 'Production-ready software']],
  ],
};

const PRINCIPLES = {
  ko: [
    ['근거로 결정합니다', '무엇을 시험했고 무엇을 보고 정했는지 기록으로 남깁니다. 다음 단계는 그 기록을 보고 함께 정합니다.'],
    ['작게 시험하고 크게 넓힙니다', '가장 작은 범위에서 실제 자료로 먼저 확인하고, 통과한 것만 업무 전체로 넓힙니다.'],
    ['돌아가는 것을 넘깁니다', '보고서에서 멈추지 않습니다. 현장에서 쓰이고, 쓰면서 고칠 수 있는 소프트웨어로 마무리합니다.'],
  ],
  en: [
    ['Base decisions on evidence', 'We record what was tested and what each decision rested on, and choose the next step together from that record.'],
    ['Test small, scale what works', 'We start with a small pilot on real data and expand only what meets the agreed criteria.'],
    ['Deliver working software', 'We do not stop at a report. Each engagement ends with software your team uses and can keep improving.'],
  ],
};

const AREAS = {
  ko: [
    ['적은 데이터의 머신러닝', '데이터가 넉넉하지 않은 현장에서 모델이 무엇을 배웠는지, 어디까지 믿을 수 있는지를 확인하는 방법.'],
    ['설명 가능한 AI', '답만 내는 모델 대신, 근거를 사람이 직접 점검할 수 있는 구조.'],
    ['AI 에이전트 · 업무 자동화', '회사의 자료와 판단 기준을 담은 도구가 실제 업무 흐름 안에서 돌아가게 하는 설계.'],
    ['생성 AI의 산업 적용', '패션 · 콘텐츠처럼 감각이 중요한 현장에서 생성 AI를 쓰는 방식.'],
  ],
  en: [
    ['Machine learning with scarce data', 'How to tell what a model has learned, and how far to trust it, where data is limited.'],
    ['Explainable AI', 'Methods that let people inspect the evidence behind a model’s output, instead of models that only return answers.'],
    ['AI agents & automation', 'Tools that use company data and decision criteria within existing workflows.'],
    ['Generative AI in industry', 'How generative AI is used where taste matters, such as fashion and content.'],
  ],
};

const NOTES = {
  ko: [{ date: '2026.12', tag: '노트', title: '데이터가 적을 때, 이 모델을 믿어도 될까', page: 'insights' }],
  en: [{ date: '2026.12', tag: 'Note', title: 'When data is scarce, how far can you trust a model?', page: 'insights' }],
};

const C = {};

/* ───────── 홈 ───────── */
C.home = lang => {
  const ko = lang === 'ko';
  const d = depthOf(lang, '');
  const H = p => href(lang, p, d);
  return `
<section class="hero" aria-labelledby="h1">
<picture class="hero-img"><source media="(max-width:720px)" srcset="assets/img/mark-m.webp" type="image/webp"><source srcset="assets/img/mark.webp" type="image/webp"><img src="assets/img/mark.jpg" alt="" width="2400" height="1350" fetchpriority="high"></picture>
<div class="wrap hero-in">
<p class="eyebrow mono">FI Labs — Future Intelligence Lab</p>
<h1 id="h1">${ko ? 'AI 전환을 연구하고, <br>설계하고, 직접 만듭니다.' : 'From AI research <br>to working <br>software.'}</h1>
<p class="hero-lead">${ko ? 'FI Labs는 기업이 AI를 어디에, 어떻게 쓸지 정하고 그 답을 실제로 돌아가는 소프트웨어로 만드는 기술 연구소입니다.' : 'FI Labs is a technology lab. We help companies decide where and how to use AI, then build the software that puts it to work.'}</p>
<div class="cta"><a class="btn" href="${H('contact')}">${ko ? '프로젝트 문의' : 'Start a project'}${ARROW}</a><a class="btn ghost" href="${H('services')}">${ko ? '서비스 보기' : 'Our services'}</a></div>
</div>
<div class="wrap hero-index"><ol>${PRACTICE[lang].map(([n, en, h]) => `<li><a href="${H('services')}#${en.toLowerCase().replace(/\s+/g, '-')}"><span class="mono">${n}</span><b>${en}</b><span>${h}</span></a></li>`).join('')}</ol></div>
</section>

<section class="sec" aria-labelledby="s-what"><div class="wrap">
<div class="sec-head">${lab('01', ko ? '하는 일' : 'What we do')}<h2 id="s-what">${ko ? '전략에서 멈추지 않고, <br>현장에서 돌아가는 것까지.' : 'From AI strategy <br>to working software.'}</h2></div>
<div class="rows">${PRACTICE[lang].map(([n, en, h, p, li]) => `<article class="row"><p class="mono n">${n}</p><div class="rt"><p class="mono en">${en}</p><h3>${h}</h3></div><p class="rp">${p}</p><ul class="rl">${li.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('')}</div>
<a class="more" href="${H('services')}">${ko ? '서비스 자세히 보기' : 'More on our services'}${ARROW}</a>
</div></section>

<section class="sec ink" aria-labelledby="s-how"><div class="wrap">
<div class="statement">${lab('02', ko ? '일하는 원칙' : 'Principles')}<h2 id="s-how">${ko ? '좋은 AI 도입은<br>모델보다 질문에서 시작합니다.' : 'Good AI adoption starts<br>with the question, not the model.'}</h2></div>
<ol class="prin">${PRINCIPLES[lang].map(([h, p], i) => `<li><span class="mono">0${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>

<section class="sec" aria-labelledby="s-res"><div class="wrap two">
<div class="sec-head">${lab('03', ko ? '연구' : 'Research')}<h2 id="s-res">${ko ? '현장에 쓰일 AI를 연구합니다.' : 'Evaluating AI for real-world use.'}</h2><p class="lead">${ko ? '연구에서 쓰는 검증 기준을 기업의 과제에도 똑같이 적용합니다. 무엇이 되는지만큼 무엇이 아직 안 되는지도 분명히 말씀드립니다.' : 'We apply the same verification standards to company projects that we use in research, and we are as clear about what does not work yet as about what does.'}</p><a class="more" href="${H('research')}">${ko ? '연구 분야 보기' : 'Research areas'}${ARROW}</a></div>
<ol class="areas">${AREAS[lang].map(([h, p], i) => `<li><span class="mono">R${i + 1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>
</div></section>

<section class="sec soft" aria-labelledby="s-notes"><div class="wrap">
<div class="sec-head">${lab('04', ko ? '인사이트' : 'Insights')}<h2 id="s-notes">${ko ? '최근 글' : 'Latest'}</h2></div>
<ul class="notes">${NOTES[lang].map(n => `<li><a href="${H(n.page)}"><span class="mono">${n.date}</span><span class="mono tag">${n.tag}</span><b>${n.title}</b>${ARROW}</a></li>`).join('')}</ul>
</div></section>

<section class="sec" aria-labelledby="s-lead"><div class="wrap two">
<div class="sec-head">${lab('05', ko ? '연구소장' : 'Lab Director')}<h2 id="s-lead">${SITE.director[lang]}<span class="sub">${ko ? '공학박사 · Jaehyun Lee, Ph.D.' : '이재현 · 공학박사'}</span></h2></div>
${directorBody(lang)}
</div>
</div>${directorFigs(lang, d)}</section>

<section class="sec ink close" aria-labelledby="s-ct"><div class="wrap">
${lab('06', ko ? '문의' : 'Contact')}
<h2 id="s-ct">${ko ? 'AI 도입, 어디서부터 시작할지<br>함께 정리해 드립니다.' : 'Not sure where AI fits yet?<br>Let’s work it out together.'}</h2>
<p class="lead">${ko ? '정리된 기획서가 없어도 괜찮습니다. 바꾸고 싶은 업무 하나면 충분합니다.' : 'No formal brief needed. One workflow you want to change is enough.'}</p>
${mailBtns(lang)}
</div></section>`;
};

/* ───────── 서비스 ───────── */
C.services = lang => {
  const ko = lang === 'ko';
  const d = depthOf(lang, 'services');
  const WHEN = ko ? [
    ['AI를 써야 한다는 말은 많은데 어디서 시작할지 정해지지 않았을 때', 'AI 도구를 들였지만 무엇이 달라졌는지 말하기 어려울 때'],
    ['연구나 기술을 사업으로 옮길 길을 찾을 때', '여러 팀과 협력사가 얽힌 프로젝트에 질서가 필요할 때'],
    ['반복 업무를 줄이고 싶은데 맞는 기성 도구가 없을 때', '회사의 자료와 판단 기준을 담은 AI 도구가 필요할 때'],
  ] : [
    ['Everyone says “use AI” but nobody has decided where to start', 'You’ve introduced AI tools but can’t yet measure their impact'],
    ['You need a path from research or technology to business', 'A project spanning teams and partners needs structure'],
    ['You want to automate repetitive work, but no off-the-shelf tool fits', 'You need a tool that uses your data and follows your decision criteria'],
  ];
  const STEPS = ko ? [
    ['진단', '업무와 데이터를 함께 보고, AI가 맞는 자리와 맞지 않는 자리를 나눕니다.'],
    ['기준', '시험 전에 무엇이 되면 성공인지, 언제 멈출지를 먼저 정합니다.'],
    ['시제품', '가장 작은 범위로 만들어 실제 자료로 시험하고 결과를 그대로 공유합니다.'],
    ['구현 · 운영', '통과한 것만 업무에 붙이고, 쓰면서 고칠 수 있게 넘깁니다.'],
  ] : [
    ['Diagnose', 'Look at the work and data together; separate where AI fits from where it does not.'],
    ['Define', 'Before testing, agree what success means and when to stop.'],
    ['Prototype', 'Build the smallest version, test on real data and share results as they are.'],
    ['Deploy & hand over', 'Deploy only what passed, and hand it over so your team can keep improving it.'],
  ];
  return `
<section class="phero"><div class="wrap">
${lab('', ko ? '서비스' : 'Services')}
<h1>${ko ? '무엇을 할지 정하고,<br>끝까지 만들어 냅니다.' : 'We decide what to do,<br>and see it through.'}</h1>
<p class="lead">${ko ? '세 가지 일은 따로도, 이어서도 맡기실 수 있습니다. 어느 쪽이든 단계마다 손에 남는 결과물이 있습니다.' : 'Choose one service or combine all three. Every stage ends with a concrete deliverable.'}</p>
</div></section>
${PRACTICE[lang].map(([n, en, h, p, li], i) => `<section class="sec${i === 1 ? ' soft' : ''}" id="${en.toLowerCase().replace(/\s+/g, '-')}"><div class="wrap svc">
<div class="svc-h"><p class="mono n">${n} — ${en}</p><h2>${h}</h2><p class="lead">${p}</p></div>
<div class="svc-b"><h3 class="mono">${ko ? '이럴 때' : 'When'}</h3><ul class="ticks">${WHEN[i].map(w => `<li>${w}</li>`).join('')}</ul>
<h3 class="mono">${ko ? '결과물' : 'Deliverables'}</h3><ul class="ticks">${li.map(w => `<li>${w}</li>`).join('')}</ul>
<a class="more" href="${href(lang, 'contact', d)}">${ko ? `${h} 문의` : `Ask about ${en}`}${ARROW}</a></div>
</div></section>`).join('')}
<section class="sec ink"><div class="wrap">
<div class="sec-head">${lab('', ko ? '진행 방식' : 'How engagements run')}<h2>${ko ? '네 단계, 단계마다 결정.' : 'Four stages, a decision at each.'}</h2><p class="lead">${ko ? '기간과 비용은 진단 뒤 범위를 함께 보고 정합니다.' : 'Timeline and fees are set together after diagnosis, once the scope is clear.'}</p></div>
<ol class="steps">${STEPS.map(([h, p], i) => `<li><span class="mono">0${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>`;
};

/* ───────── 연구 ───────── */
C.research = lang => {
  const ko = lang === 'ko';
  const d = depthOf(lang, 'research');
  return `
<section class="phero"><div class="wrap">
${lab('', ko ? '연구' : 'Research')}
<h1>${ko ? '현장에 쓰일 AI를 <br>연구합니다.' : 'Evaluating AI <br>for real-world use.'}</h1>
<p class="lead">${ko ? 'FI Labs의 연구는 한 가지 물음에서 출발합니다. 이 모델을 현장에서 믿고 써도 되는가. 연구의 검증 기준은 기업의 과제에도 똑같이 적용합니다.' : 'Our research starts from one question: can this model be trusted in the field? We apply the same standards to company projects.'}</p>
</div></section>
<section class="sec"><div class="wrap two">
<div class="sec-head">${lab('01', ko ? '연구 기록' : 'Research projects')}<h2>${ko ? '진행한 연구' : 'Current work'}</h2></div>
<ul class="pubs"><li>
<p class="mono meta">2026 · ${ko ? '학술지 투고 원고 (게재 미확정)' : 'Manuscript submitted to a journal (publication not confirmed)'}</p>
<h3>${ko ? 'PoP-AI Lab — 적은 데이터로 물리 시스템의 방정식 찾기' : 'PoP-AI Lab — identifying the equations of physical systems from limited data'}</h3>
<p>${ko ? '답만 내는 블랙박스 대신, 사람이 근거를 직접 확인할 수 있는 식을 찾는 설명 가능한 AI 연구입니다. 데이터가 부족할 때 모델이 어디서 무너지는지를 미리 알아볼 수 있는지 살폈습니다.' : 'Explainable AI that returns equations people can check, instead of black-box answers. The work examines whether a model’s failure under scarce data can be anticipated.'}</p>
<p class="mono tags"><span>${ko ? '설명 가능한 AI' : 'Explainable AI'}</span><span>${ko ? '적은 데이터' : 'Scarce data'}</span></p>
</li></ul>
</div></section>
<figure class="band-fig"><img src="${'../'.repeat(d)}assets/img/detail.webp" alt="" width="2000" height="900" loading="lazy"></figure>
<section class="sec soft"><div class="wrap two">
<div class="sec-head">${lab('02', ko ? '연구 분야' : 'Areas')}<h2>${ko ? '네 가지 연구 분야' : 'Four research areas'}</h2></div>
<ol class="areas">${AREAS[lang].map(([h, p], i) => `<li><span class="mono">R${i + 1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>
</div></section>
<section class="sec ink close"><div class="wrap">
<h2>${ko ? '연구의 기준을<br>당신의 과제에.' : 'Research standards,<br>applied to your problem.'}</h2>
${mailBtns(lang)}
</div></section>`;
};

/* ───────── 연구소 ───────── */
C.about = lang => {
  const ko = lang === 'ko';
  return `
<section class="phero"><div class="wrap">
${lab('', 'Future Intelligence Lab')}
<h1>${ko ? '연구소의 엄밀함으로,<br>기업의 AI 전환을.' : 'The rigor of a lab,<br>for how companies adopt AI.'}</h1>
<p class="lead">${ko ? 'FI Labs는 AI 도입 전략과 소프트웨어 구현을 함께 다루는 기술 연구소입니다. 2026년 서울에서 문을 열었습니다.' : 'FI Labs is a technology lab working across AI adoption strategy and software delivery. Founded in Seoul in 2026.'}</p>
</div></section>
<section class="sec ink"><div class="wrap">
<div class="statement">${lab('01', ko ? '일하는 원칙' : 'Principles')}<h2>${ko ? '근거, 시험, 그리고 돌아가는 결과.' : 'Evidence, tests and working software.'}</h2></div>
<ol class="prin">${PRINCIPLES[lang].map(([h, p], i) => `<li><span class="mono">0${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>
<section class="sec"><div class="wrap two">
<div class="sec-head">${lab('02', ko ? '연구소장' : 'Lab Director')}<h2>${SITE.director[lang]}<span class="sub">${ko ? '공학박사 · Jaehyun Lee, Ph.D.' : '이재현 · 공학박사'}</span></h2></div>
${directorBody(lang)}
</div>
</div>${directorFigs(lang, depthOf(lang, 'about'))}</section>
<section class="sec soft"><div class="wrap two">
<div class="sec-head">${lab('03', ko ? '회사 정보' : 'Company')}<h2>${ko ? '회사 정보' : 'Company'}</h2></div>
<dl class="facts">
<div><dt class="mono">${ko ? '상호' : 'Name'}</dt><dd>${SITE.name[lang]}</dd></div>
<div><dt class="mono">${ko ? '분야' : 'Fields'}</dt><dd>${ko ? '경영 컨설팅 · 컴퓨터 프로그래밍 서비스' : 'Management consulting · Computer programming services'}</dd></div>
<div><dt class="mono">${ko ? '설립' : 'Founded'}</dt><dd>${ko ? '2026년 · 서울' : '2026 · Seoul'}</dd></div>
<div><dt class="mono">${ko ? '문의' : 'Contact'}</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
</dl>
</div></section>`;
};

/* ───────── 인사이트 ───────── */
C.insights = lang => {
  const ko = lang === 'ko';
  const d = depthOf(lang, 'insights');
  return `
<section class="phero"><div class="wrap">
${lab('', ko ? '인사이트' : 'Insights')}
<h1>${ko ? '연구에서 얻은 질문을<br>사업의 언어로.' : 'Questions from research,<br>in the language of business.'}</h1>
</div></section>
<section class="sec"><article class="wrap prose">
<p class="mono meta">2026.12 · ${ko ? '노트 · 이재현' : 'Note · Jaehyun Lee'}</p>
<h2>${ko ? '데이터가 적을 때, 이 모델을 믿어도 될까' : 'When data is scarce, how far can you trust a model?'}</h2>
<p class="lead">${ko ? '기업의 AI 과제는 데이터가 넉넉하지 않은 곳에서 시작하는 경우가 많습니다. 그럴 때 무엇을 먼저 확인해야 하는지 정리했습니다.' : 'Many corporate AI projects begin where data is thin. Here is what to check first when that is the case.'}</p>
<p>${ko ? '시범 운영 몇 주치 기록, 담당자 몇 명의 판단, 한 시즌의 결과. 기업의 AI 과제가 처음 손에 쥐는 데이터는 대개 이 정도입니다. 이때 모델이 그럴듯한 답을 낸다고 바로 믿으면, 나중에 왜 틀렸는지 설명할 수 없게 됩니다.' : 'A few weeks of pilot logs, the judgment of a handful of people, one season’s results: that is usually all the data a corporate AI project starts with. Trusting a model just because its answer looks plausible leaves you unable to explain later why it went wrong.'}</p>
<p>${ko ? '저희 연구에서 여러 시스템을 비교해 본 바로는, 데이터가 부족할 때 모델이 어떤 식으로 무너질지는 미리 살펴볼 수 있다는 점, 그리고 모든 경우에 통하는 데이터 보강법은 없다는 점이었습니다. 같은 방법이 어떤 시스템에서는 잘 맞고, 다른 시스템에서는 거의 도움이 되지 않았습니다.' : 'In our research comparing several systems, two things stood out: how a model will fail under scarce data can be examined in advance, and no single way of adding data works everywhere. The same method suited one system and barely helped another.'}</p>
<h3>${ko ? '기업 과제에 옮기면' : 'Before you build a prototype'}</h3>
<ul>
<li>${ko ? '시제품 전에 실패 조건을 적습니다. 무엇이 나오면 멈출지를 먼저 정합니다.' : 'Decide which test results would make you stop.'}</li>
<li>${ko ? '정확도 숫자 하나보다, 답의 근거를 확인할 수 있는 구조를 고릅니다.' : 'Look at the evidence behind the model’s answers, not just a single accuracy number.'}</li>
<li>${ko ? '데이터를 더 모으기 전에, 어떤 데이터가 판단을 바꾸는지부터 봅니다.' : 'Before collecting more data, check which data would actually change your decision.'}</li>
</ul>
<p class="end"><a class="more" href="${href(lang, 'contact', d)}">${ko ? '이 주제로 이야기하기' : 'Talk to us about this'}${ARROW}</a></p>
</article></section>`;
};

/* ───────── 문의 ───────── */
C.contact = lang => {
  const ko = lang === 'ko';
  const A = ko ? [['바꾸고 싶은 업무', '한 가지면 충분합니다'], ['지금의 방식', '누가, 무엇으로, 얼마나 자주'], ['바라는 결과', '시간 · 품질 · 비용 중 무엇이 먼저인지'], ['일정', '언제까지 무엇을 보고 싶은지']]
    : [['The workflow', 'One is enough'], ['How it works today', 'Who, with what, how often'], ['The result you want', 'Time, quality or cost first'], ['Timing', 'What you want to see, and by when']];
  return `
<section class="phero tall"><div class="wrap two">
<div>${lab('', ko ? '문의' : 'Contact')}
<h1>${ko ? '바꾸고 싶은 업무를 <br>알려 주세요.' : 'Start with <br>one workflow.'}</h1>
<p class="lead">${ko ? '문의는 이메일로 받습니다. 바꾸고 싶은 업무 하나면 충분하고, 아래 내용이 정해져 있다면 함께 적어 주세요.' : 'Email us about one workflow. If you already know any of the points below, feel free to include them.'}</p>
${mailBtns(lang)}</div>
<ol class="ask">${A.map(([b, s], i) => `<li><span class="mono">0${i + 1}</span><b>${b}</b><span>${s}</span></li>`).join('')}</ol>
</div></section>`;
};

/* ───────── 쓰기 ───────── */
const KEY = { '': 'home', services: 'services', research: 'research', about: 'about', insights: 'insights', contact: 'contact' };
let n = 0;
for (const lang of ['ko', 'en']) {
  for (const page of PAGES) {
    let html = shell(lang, page, C[KEY[page]](lang));
    if (page === '' && lang === 'en') html = html.replace(/(src|srcset)="assets\//g, '$1="../assets/');
    const dir = join(OUT, lang === 'en' ? 'en' : '', page);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
    n++;
  }
}
function copyDir(a, b) {
  mkdirSync(b, { recursive: true });
  for (const f of readdirSync(a)) {
    const s = join(a, f), t = join(b, f);
    if (statSync(s).isDirectory()) copyDir(s, t); else copyFileSync(s, t);
  }
}
if (PREVIEW) copyDir(join(ROOT, 'assets'), join(OUT, 'assets'));

// 404: 어느 깊이에서 열려도 되도록 절대 경로 (도메인 뿌리에 올린다는 전제)
writeFileSync(join(OUT, '404.html'), `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>페이지를 찾을 수 없습니다 — FI Labs</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<style>
body{margin:0;min-height:100svh;display:grid;place-items:center;background:#07090F;color:#E9ECF2;font-family:Pretendard Variable,Pretendard,system-ui,-apple-system,'Malgun Gothic',sans-serif}
main{padding:32px;max-width:520px}.m{font-family:ui-monospace,Menlo,Consolas,monospace;color:#8AA6FF;font-size:13px;letter-spacing:.08em}
h1{font-size:32px;line-height:1.25;margin:14px 0 10px;letter-spacing:-.02em}p{color:#A9B0BE;line-height:1.7;margin:0 0 24px}
a{color:#fff;margin-right:18px}
</style>
</head>
<body><main>
<p class="m">404 — FI LABS</p>
<h1>페이지를 찾을 수 없습니다.</h1>
<p>주소가 바뀌었거나 없는 페이지입니다. <span lang="en">This page does not exist.</span></p>
<a href="/">홈으로</a><a href="/en/" lang="en">English</a>
</main></body>
</html>
`);

writeFileSync(join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (BASE ? `\nSitemap: ${BASE}/sitemap.xml\n` : ''));
if (BASE) {
  const urls = ['ko', 'en'].flatMap(l => PAGES.map(p => `<url><loc>${absUrl(l, p)}</loc></url>`));
  writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}
console.log(`wrote ${n} pages to ${OUT}${PREVIEW ? ' (preview)' : ''}`);
