// FI Labs 사이트 생성기 — 한 · 영 6쪽을 정적 HTML로 씁니다.
// node build.mjs            → 저장소 루트에 씀 (GitHub Pages, 링크 = 폴더/)
// node build.mjs --out DIR  → DIR에 미리보기용으로 씀 (링크 = 폴더/index.html)
// /hanjulkkuk/ · google*.html 은 건드리지 않습니다.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const outIdx = process.argv.indexOf('--out');
const OUT = outIdx > 0 ? process.argv[outIdx + 1] : ROOT;
const PREVIEW = outIdx > 0;

// 한 곳에서 고치는 회사 · 사람 정보
const SITE = {
  email: 'filabs.kr@gmail.com',
  name: 'FILABS (에프아이랩스)',
  year: 2026,
  director: { ko: '이재현', en: 'Jaehyun Lee' },
  creds: {
    ko: [['학위', '공학박사'], ['연구', '연세대학교 인공지능대학원'], ['경영', 'KAIST Professional MBA']],
    en: [['Degree', 'Ph.D. in Engineering'], ['Research', 'Graduate School of Artificial Intelligence, Yonsei University'], ['Management', 'KAIST Professional MBA']],
  },
};

const latents = JSON.parse(readFileSync(join(ROOT, 'assets', 'pendulum-latents.json'), 'utf8'));
const PQ = JSON.stringify(latents.trajectories_qp);

// 연구 결과 (datapack.json benchmarks · J. Franklin Institute 원고 결과 · 쇼케이스 영상과 같은 값)
const BENCH = [
  { n: 'Cart-Pole', k: { ko: '시뮬레이션', en: 'simulation' }, kappa: '25', pos: 7, f: { ko: '재현율 불안정', en: 'recall fragility' } },
  { n: 'Lorenz-63', k: { ko: '혼돈계 시뮬레이션', en: 'chaotic simulation' }, kappa: '82', pos: 10, f: { ko: '정밀도 붕괴', en: 'precision collapse' } },
  { n: 'Silverbox', k: { ko: '실측 회로', en: 'measured circuit' }, kappa: '3.8', pos: 10, f: { ko: '혼합', en: 'mixed' } },
  { n: 'AEK 모델', en: 'AEK model', k: { ko: '시뮬레이션 (모델만)', en: 'simulation (model only)' }, kappa: '4.5 × 10⁴', pos: 2, f: { ko: '정밀도 붕괴', en: 'precision collapse' }, warn: true },
];

const PAGES = ['', 'services', 'research', 'about', 'insights', 'contact'];

const T = {
  ko: {
    lang: 'ko', other: 'en', otherLabel: 'EN', menu: '메뉴',
    nav: { '': '홈', services: '서비스', research: '연구', about: '연구소 소개', insights: '인사이트', contact: '문의' },
    skip: '본문으로 건너뛰기', copy: '주소 복사', copied: '복사했습니다',
    title: { '': 'FI Labs — 확인할 수 있는 AI', services: '서비스 — FI Labs', research: '연구 — FI Labs', about: '연구소 소개 — FI Labs', insights: '인사이트 — FI Labs', contact: '문의 — FI Labs' },
    desc: 'FI Labs(에프아이랩스)는 AI 도입 전략, 컨설팅, 맞춤형 AI 소프트웨어 개발을 하는 기술 기업입니다.',
    foot: '서울 강남 · 개인사업자',
    app: '앱: 한줄꾹',
  },
  en: {
    lang: 'en', other: 'ko', otherLabel: '한국어', menu: 'Menu',
    nav: { '': 'Home', services: 'Services', research: 'Research', about: 'About', insights: 'Insights', contact: 'Contact' },
    skip: 'Skip to content', copy: 'Copy address', copied: 'Copied',
    title: { '': 'FI Labs — AI you can verify', services: 'Services — FI Labs', research: 'Research — FI Labs', about: 'About — FI Labs', insights: 'Insights — FI Labs', contact: 'Contact — FI Labs' },
    desc: 'FI Labs is a technology company for AI strategy, consulting and custom AI software development.',
    foot: 'Seoul, Korea',
    app: 'App: Hanjulkkuk',
  },
};

const LOGO = (id = 'lg') => `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M5 14 33 3v6.5L5 20.5z" fill="currentColor"/><path d="M5 23.5 17.5 18.6v11.6L5 35.1z" fill="currentColor"/><path d="M20.5 17.4 33 12.5v4.8l-12.5 4.9z" fill="#2F5BEA"/><path d="M20.5 25 33 20.1v13.6L20.5 38.6z" fill="#BFC8D8"/></svg>`;

const DOTS = n => `<span class="dots" aria-hidden="true">${'●'.repeat(n)}<span class="off">${'●'.repeat(10 - n)}</span></span>`;

function href(lang, page, depth) {
  const up = '../'.repeat(depth);
  const base = lang === 'en' ? 'en/' : '';
  const p = page ? page + '/' : '';
  // 파일을 직접 열어도 이동하도록 index.html까지 씀 (REQ-10-AC3)
  return up + base + p + 'index.html';
}

function shell(lang, page, body, extraHead = '') {
  const t = T[lang];
  const depth = (lang === 'en' ? 1 : 0) + (page ? 1 : 0);
  const up = '../'.repeat(depth);
  const nav = PAGES.map(p => `<a href="${href(lang, p, depth)}"${p === page ? ' aria-current="page"' : ''}>${t.nav[p]}</a>`).join('');
  const other = href(t.other, page, depth);
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title[page]}</title>
<meta name="description" content="${t.desc}">
<link rel="alternate" hreflang="${t.other}" href="${other}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&family=STIX+Two+Text:ital,wght@0,500;1,500&display=swap">
<link rel="stylesheet" href="${up}assets/site.css">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
${extraHead}</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="hd"><div class="wrap">
<a class="brand" href="${href(lang, '', depth)}">${LOGO()}<span>FI Labs</span></a>
<a class="lang lang-m" href="${other}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a>
<button class="menu" aria-expanded="false" aria-controls="nav">${t.menu}</button>
<nav class="nav" id="nav" aria-label="${lang === 'ko' ? '주 메뉴' : 'Main'}">${nav}<a class="lang" href="${other}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a></nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="ft band"><div class="wrap">
<div><a class="brand" href="${href(lang, '', depth)}">${LOGO()}<span>FI Labs</span></a><p style="margin-top:10px">Future Intelligence Lab · ${SITE.name}</p><p><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
<nav aria-label="${lang === 'ko' ? '바닥 메뉴' : 'Footer'}">${nav}<a href="${up}hanjulkkuk/index.html">${t.app}</a><a href="${other}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a></nav>
<p style="width:100%">© ${SITE.year} ${SITE.name}</p>
</div></footer>
<script src="${up}assets/site.js"></script>
</body>
</html>
`;
}

const mailBlock = (lang) => {
  const t = T[lang];
  return `<p style="margin-top:18px"><a class="mail" href="mailto:${SITE.email}">${SITE.email}</a></p>
<div class="btns"><a class="btn pri" href="mailto:${SITE.email}">${lang === 'ko' ? '메일 쓰기' : 'Write an email'}</a><button class="btn sec" type="button" data-copy="${SITE.email}" data-ok="${t.copied}">${t.copy}</button><span class="copied" aria-live="polite"></span></div>`;
};

const C = {};

/* ───────── 홈 ───────── */
C.home = lang => {
  const ko = lang === 'ko';
  const d = (ko ? 0 : 1);
  return `
<section class="hero band dark" aria-labelledby="h1">
<div class="wrap">
<div class="txt">
<p class="kicker">FI Labs · Future Intelligence Lab</p>
<h1 id="h1">${ko ? '확인할 수 있는 AI를,<br>현장에서 돌아가게.' : 'Verifiable AI, built to run in your business.'}</h1>
<p class="lead">${ko ? 'AI 도입 전략부터 맞춤형 소프트웨어 · 업무 자동화 구현까지 직접 합니다. 무엇을 시험했고 어떤 근거로 결정했는지 함께 확인하며 나아갑니다.' : 'We help companies plan AI adoption and build the software and automation that runs it, with a clear record of what was tested and why.'}</p>
<div class="btns"><a class="btn pri" href="${href(lang, 'contact', d)}">${ko ? '프로젝트 문의' : 'Start a project'}</a><a class="btn sec" href="${href(lang, 'research', d)}">${ko ? '연구 보기' : 'See the research'}</a></div>
</div>
<div class="orbit" role="img" aria-label="${ko ? '공개 연구의 진자 시뮬레이션 시험 궤적 8개. 가로축 각도 q, 세로축 p′.' : 'Eight pendulum-simulation test trajectories from showcase research. Horizontal axis angle q, vertical axis p′.'}"><p class="tag">${ko ? '공개 연구 · 진자 시뮬레이션 시험 궤적 8개' : 'Showcase research · 8 pendulum test trajectories'}</p><canvas id="orbit"></canvas></div>
<figure class="eq">
<table class="terms"><caption class="skip">${ko ? '후보 항별 계수' : 'Coefficient per candidate term'}</caption>
<thead><tr><th scope="col">${ko ? '후보 항' : 'Candidate term'}</th><th scope="col"><span class="m"><i>dq</i>/<i>dτ</i></span></th><th scope="col"><span class="m"><i>dp′</i>/<i>dτ</i></span></th></tr></thead>
<tbody>
<tr><td><span class="m">1</span></td><td class="off">6.2×10⁻⁶</td><td class="off">−3.8×10⁻⁵</td></tr>
<tr><td><span class="m"><i>p′</i></span></td><td class="keep">1.002</td><td class="off">−9.1×10⁻⁵</td></tr>
<tr><td><span class="m">sin <i>q</i></span></td><td class="off">1.4×10⁻⁴</td><td class="keep">−1.000</td></tr>
</tbody></table>
<p class="res" aria-label="dq/dτ = 1.002 p′, dp′/dτ = −1.000 sin q"><span><i>dq</i>/<i>dτ</i> = <b>1.002</b> <i>p′</i></span><span><i>dp′</i>/<i>dτ</i> = <b>−1.000</b> sin <i>q</i></span></p>
<figcaption>${ko ? 'SINDy가 후보 항 가운데 0에 가까운 계수를 지우고 두 항만 남겼습니다. 남은 계수는 알려진 진자 운동 법칙과 직접 대조할 수 있습니다. 시험 데이터 R² 0.998.' : 'SINDy dropped the near-zero coefficients and kept two terms, each directly comparable with the known pendulum law. Test R² 0.998.'}<span>${ko ? 'PoP-AI Lab · 연세 2026 AI Showcase 출품 연구' : 'PoP-AI Lab · Yonsei AI Showcase 2026 entry'}</span></figcaption>
</figure>
</div>
</section>

<section class="band white" aria-labelledby="s-svc"><div class="wrap">
<div class="sec-head"><h2 id="s-svc">${ko ? '맡기실 수 있는 일' : 'What we deliver'}</h2><p class="lead">${ko ? '전략 문서에서 멈추지 않습니다. 판단 기준을 세운 곳에서 시제품을 만들고, 실제 업무에 붙이는 일까지 이어서 합니다.' : 'We do not stop at a strategy deck. The criteria, the prototype and the rollout into daily work all happen in one place.'}</p></div>
${svcGrid(lang)}
<div class="btns"><a class="btn sec" href="${href(lang, 'services', d)}">${ko ? '서비스 자세히' : 'Service details'}</a></div>
</div></section>

<section class="band dark" aria-labelledby="s-how"><div class="wrap">
<div class="sec-head"><h2 id="s-how">${ko ? '일하는 방식' : 'How we work'}</h2><p class="lead">${ko ? '단계마다 손에 남는 결과물이 있습니다. 다음 단계로 갈지는 그 결과물을 보고 함께 정합니다.' : 'Each stage delivers a concrete artifact, and we decide together whether to proceed based on the evidence.'}</p></div>
${route(lang)}
</div></section>

<section class="band" aria-labelledby="s-res"><div class="wrap split">
<div>
<p class="kicker">${ko ? '연구' : 'Research'}</p>
<h2 id="s-res">${ko ? '데이터가 적어도<br>믿을 수 있는 모델일까?' : 'Can you trust a model when data is scarce?'}</h2>
<p class="lead" style="margin-top:18px">${ko ? 'PoP-AI Lab은 적은 데이터로 물리 시스템의 방정식을 찾는 연구입니다. 블랙박스의 답 대신 항과 계수를 하나하나 확인할 수 있는 식을 내고, 데이터가 부족할 때 어디서 무너지는지를 미리 살핍니다.' : 'PoP-AI Lab studies how to identify the equations of physical systems from limited data. Instead of a black-box answer it returns equations whose terms and coefficients can be checked, and it examines in advance where identification breaks down under data scarcity.'}</p>
<div class="btns"><a class="btn pri" href="${href(lang, 'research', d)}">${ko ? '연구 전체 보기' : 'Read the research'}</a></div>
</div>
<div>${benchTable(lang)}<p class="fig-cap">${ko ? '무작위 선택으로 데이터를 보강한 10회 가운데 연구 점수(S_aligned)가 양수였던 횟수와 조건수 κ. 각 시스템 안에서 같은 후보군 · 선택 개수로 비교했고, 네 시스템에서 일관되게 앞선 선택법은 없었습니다.' : 'Of ten random-selection augmentations, how many gave a positive study score (S_aligned), with the condition number κ. Within each system both selection methods used the same pool and selection size; no method was consistently better across the four systems.'}</p></div>
</div></section>

<section class="band white" aria-labelledby="s-lead"><div class="wrap person">
<div class="who"><p class="kicker">${ko ? '연구소장' : 'Lab Director'}</p>
<h2 id="s-lead">${SITE.director[lang]}</h2><p>${ko ? 'Jaehyun Lee · Lab Director' : '이재현 · 연구소장'}</p></div>
<div>
<p class="lead">${ko ? 'AI 모델이 무엇을 근거로 답하는지 검증하는 연구를 하고, 그 기준을 경영 관점의 AI 도입 설계와 소프트웨어 구현에 적용합니다.' : 'Studies how to verify what AI models base their answers on, and applies that standard to AI adoption design and software delivery from a management perspective.'}</p>
${credList(lang)}
<div class="btns"><a class="btn sec" href="${href(lang, 'about', d)}">${ko ? '연구소 소개' : 'About the lab'}</a></div>
</div>
</div></section>

<section class="band dark" aria-labelledby="s-ct"><div class="wrap">
<h2 id="s-ct">${ko ? '바꾸고 싶은 업무 하나를 알려 주세요.' : 'Tell us about one workflow you want to change.'}</h2>
<p class="lead" style="margin-top:14px">${ko ? '정리된 기획서가 없어도 괜찮습니다. 지금 하는 방식과 바라는 결과만으로 시작할 수 있습니다.' : 'No formal brief needed. How you do it today and what you want to happen is enough to start.'}</p>
${mailBlock(lang)}
</div></section>`;
};

function svcGrid(lang) {
  const ko = lang === 'ko';
  const S = [
    { en: 'AI Strategy', h: ko ? 'AI 도입 전략' : 'AI adoption strategy', p: ko ? '어떤 업무에 AI를 붙일지, 무엇으로 성공을 잴지부터 정합니다.' : 'Decide which work AI should touch, and how success will be measured.', li: ko ? [['결과물', '업무별 우선순위와 판단 기준'], ['결과물', '단계별 실행 계획']] : [['You get', 'priorities and decision criteria per workflow'], ['You get', 'a staged execution plan']] },
    { en: 'Consulting', h: ko ? '기술사업화 · 전환 컨설팅' : 'Commercialization & transformation', p: ko ? '디지털 전환 · 기술사업화 · 프로젝트 관리를 현장의 실제 업무에 맞춰 정리합니다.' : 'Digital transformation, technology commercialization and project management, grounded in day-to-day operations.', li: ko ? [['결과물', '현황 진단과 과제 정의'], ['결과물', '프로젝트 운영 체계와 점검표']] : [['You get', 'diagnosis and problem definition'], ['You get', 'a project operating model and checkpoints']] },
    { en: 'Software Development', h: ko ? '맞춤형 AI 소프트웨어' : 'Custom AI software', p: ko ? '패션을 비롯한 여러 분야의 업무에 맞춰 AI 소프트웨어와 자동화를 설계 · 구현합니다.' : 'Design and build AI software and automation that fit how you work, in fields including fashion.', li: ko ? [['결과물', '돌아가는 시제품과 시험 기록'], ['결과물', '배포 · 운영 가능한 소프트웨어']] : [['You get', 'a working prototype with test records'], ['You get', 'software ready to deploy and run']] },
  ];
  return `<div class="svc">${S.map(s => `<article><p class="en">${s.en}</p><h3>${s.h}</h3><p>${s.p}</p><ul>${s.li.map(([a, b]) => `<li><b>${a}</b> · ${b}</li>`).join('')}</ul></article>`).join('')}</div>`;
}

function route(lang) {
  const ko = lang === 'ko';
  const R = ko ? [
    ['진단', '업무 흐름과 데이터를 함께 살펴 AI가 맞는 자리와 맞지 않는 자리를 나눕니다.', '진단 메모와 후보 과제'],
    ['판단 기준', '시험하기 전에 무엇이 되면 성공인지, 언제 멈출지를 먼저 정합니다.', '성공 · 중단 기준표'],
    ['시제품', '가장 작은 범위로 만들어 실제 자료로 시험하고, 결과를 그대로 보여 드립니다.', '시제품과 시험 기록'],
    ['구현 · 운영', '통과한 것만 업무에 붙이고, 쓰면서 고칠 수 있게 넘깁니다.', '배포된 소프트웨어와 운영 문서'],
  ] : [
    ['Diagnose', 'Look at the workflow and data together, and separate where AI fits from where it does not.', 'diagnosis memo and candidate problems'],
    ['Set criteria', 'Before testing, agree what success looks like and when to stop.', 'success and stop criteria'],
    ['Prototype', 'Build the smallest version, test it on your real data and show the results as they are.', 'prototype and test record'],
    ['Build & run', 'Put only what passed into daily work, and hand it over so it can be improved in use.', 'deployed software and run book'],
  ];
  return `<ol class="route" style="list-style:none;padding:0;margin:0">${R.map(([h, p, o]) => `<li class="stop"><h3>${h}</h3><p>${p}</p><p class="out">${ko ? '남는 것' : 'Output'} · ${o}</p></li>`).join('')}</ol>`;
}

function benchTable(lang) {
  const ko = lang === 'ko';
  const H = ko ? ['시스템', '종류', '무작위 선택 점수 양수', '조건수 κ'] : ['System', 'Type', 'Random selection, positive score', 'Condition no. κ'];
  return `<div class="scroll"><table class="tbl"><thead><tr>${H.map((h, i) => `<th scope="col"${i > 1 ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${BENCH.map(b => `<tr><td data-l="${H[0]}"><b>${ko ? b.n : (b.en || b.n)}</b></td><td data-l="${H[1]}">${b.k[lang]}</td><td data-l="${H[2]}" class="num">${DOTS(b.pos)} ${b.pos}/10</td><td data-l="${H[3]}" class="num${b.warn ? ' warn' : ''}">${b.kappa}</td></tr>`).join('')}</tbody></table></div>`;
}

function credList(lang) {
  return `<ul class="creds">${SITE.creds[lang].map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
}

/* ───────── 서비스 ───────── */
C.services = lang => {
  const ko = lang === 'ko';
  const d = ko ? 1 : 2;
  const B = ko ? [
    ['AI Strategy', 'AI 도입 전략', ['AI를 써야 한다는 말은 많은데 어디서 시작할지 정해지지 않았을 때', 'AI 도구를 들였지만 성과를 재기 어려울 때'], ['업무 흐름 · 데이터 진단', '과제 후보와 우선순위', '과제마다 성공 · 중단 기준', '단계별 실행 계획과 예산 범위']],
    ['Consulting', '기술사업화 · 디지털 전환 · 프로젝트 관리', ['연구나 기술을 사업으로 옮기는 길을 찾을 때', '여러 팀 · 외부 협력사가 얽힌 프로젝트를 정리해야 할 때'], ['현황 진단과 과제 정의', '사업화 · 전환 로드맵', '프로젝트 운영 체계 · 결정 기록 방식', '정기 점검과 보고 체계']],
    ['Software Development', '맞춤형 AI 소프트웨어 · 업무 자동화', ['반복 업무를 줄이고 싶은데 맞는 기성 도구가 없을 때', '사내 자료 · 판단 기준을 담은 AI 도구가 필요할 때'], ['요구 · 사양 문서', '돌아가는 시제품과 시험 기록', '배포 가능한 웹 · 앱 · 자동화', '운영 문서와 인수 지원']],
  ] : [
    ['AI Strategy', 'AI adoption strategy', ['Everyone says “use AI” but nobody has decided where to start', 'You bought tools but cannot say what they changed'], ['workflow and data diagnosis', 'candidate problems and priorities', 'success and stop criteria per problem', 'staged plan and budget range']],
    ['Consulting', 'Commercialization, digital transformation, project management', ['You need a path from research or technology to business', 'A project spans many teams and partners and needs order'], ['diagnosis and problem definition', 'commercialization or transformation roadmap', 'project operating model and decision log', 'regular reviews and reporting frame']],
    ['Software Development', 'Custom AI software and automation', ['Repetitive work should shrink but no off-the-shelf tool fits', 'You need an AI tool that carries your own material and criteria'], ['requirements and specification', 'working prototype and test record', 'deployable web, app or automation', 'run book and handover support']],
  ];
  return `
<section class="band dark page-hero"><div class="wrap">
<p class="kicker">${ko ? '서비스' : 'Services'}</p>
<h1>${ko ? '무엇을 시험할지 정하고, 기준을 세우고,<br>필요한 소프트웨어를 만듭니다.' : 'We decide what to test, set the criteria, and build the software you need.'}</h1>
<p class="lead" style="margin-top:20px">${ko ? '세 가지 일은 따로도, 이어서도 맡기실 수 있습니다. 어느 쪽이든 단계마다 결과물을 보고 다음을 정합니다.' : 'The three can be taken separately or in sequence. Either way, the next step is decided by looking at each step’s output.'}</p>
</div></section>
${B.map(([en, h, when, out], i) => `<section class="band ${i % 2 ? '' : 'white'}"><div class="wrap split">
<div><p class="kicker">${en}</p><h2>${h}</h2></div>
<div><h3>${ko ? '이럴 때' : 'When'}</h3><ul class="creds" style="margin-top:10px">${when.map(w => `<li style="grid-template-columns:minmax(0,1fr)"><span style="color:inherit">${w}</span></li>`).join('')}</ul>
<h3 style="margin-top:28px">${ko ? '주요 산출물' : 'What you receive'}</h3><ul class="creds" style="margin-top:10px">${out.map(w => `<li style="grid-template-columns:minmax(0,1fr)"><span style="color:inherit">${w}</span></li>`).join('')}</ul>
<a class="ask-link" href="${href(lang, 'contact', d)}">${ko ? `${h} 문의하기` : `Ask about ${en}`}</a></div>
</div></section>`).join('')}
<section class="band dark"><div class="wrap">
<div class="sec-head"><h2>${ko ? '진행 순서' : 'Sequence'}</h2><p class="lead">${ko ? '가격과 기간은 진단 뒤에 범위를 함께 보고 정합니다.' : 'Price and timeline are set together after diagnosis, once the scope is clear.'}</p></div>
${route(lang)}
<p class="cases" style="color:#B9C3D9;border-color:#3A4A75">${ko ? '고객 사례는 고객과 협의해 공개를 준비하고 있습니다.' : 'Client cases are being prepared for publication with our clients’ agreement.'}</p>
<div class="btns"><a class="btn pri" href="${href(lang, 'contact', d)}">${ko ? '프로젝트 문의' : 'Start a project'}</a></div>
</div></section>`;
};

/* ───────── 연구 ───────── */
C.research = lang => {
  const ko = lang === 'ko';
  const d = ko ? 1 : 2;
  const up = '../'.repeat(d);
  return `
<section class="band dark page-hero"><div class="wrap">
<p class="kicker">PoP-AI Lab · ${ko ? '연세 2026 AI Showcase 출품 연구' : 'Yonsei AI Showcase 2026'}</p>
<h1>${ko ? '적은 데이터로 물리 시스템의 식을<br>어디까지 찾을 수 있을까' : 'How much can limited data tell us about the equations of a physical system?'}</h1>
<p class="lead" style="margin-top:20px">${ko ? '실제 실험에서는 깨끗한 궤적 수백 개를 얻기 어렵고, 3–10개에 그치는 경우가 많습니다. 이 연구는 그 조건에서 무엇을 믿을 수 있고 무엇을 믿을 수 없는지를 다룹니다.' : 'Real experiments rarely yield hundreds of clean trajectories; three to ten is common. This work asks what can and cannot be trusted under that condition.'}</p>
</div></section>

<section class="band white"><div class="wrap split">
<div>
<p class="kicker">${ko ? '방법' : 'Method'}</p>
<h2>${ko ? '블랙박스 대신, 확인할 수 있는 식' : 'Equations you can check, not a black box'}</h2>
<div class="prose" style="margin-top:18px">
<p>${ko ? 'SINDy(Sparse Identification of Nonlinear Dynamics)는 후보 항의 목록에서 데이터를 설명하는 데 꼭 필요한 항만 남겨 방정식을 찾는 기법입니다. 결과가 식이므로 어떤 항이 남았는지, 계수가 얼마인지를 알려진 물리 법칙과 직접 대조할 수 있습니다.' : 'SINDy (Sparse Identification of Nonlinear Dynamics) finds equations by keeping only the candidate terms the data actually needs. Because the result is an equation, the surviving terms and their coefficients can be compared directly with known physics.'}</p>
<p>${ko ? '진자 실험(Phase 1)에서는 학습한 잠재 변수 위에서 두 식을 찾았습니다. 후보 항 1 · p′ · sin q 가운데 각 식에 하나씩만 남았고, 시험 데이터 설명력은 R² 0.998입니다.' : 'In the pendulum experiment (Phase 1) two equations were found on the learned latent variables. Of the candidate terms 1, p′ and sin q, exactly one survived in each, with test R² 0.998.'}</p>
</div>
<div class="eq" style="margin-top:24px;box-shadow:none;border:1px solid var(--line)"><div class="math"><i>dq</i>/<i>dτ</i> = <span class="coef">1.002</span> <i>p′</i><br><i>dp′</i>/<i>dτ</i> = <span class="coef">−1.000</span> sin <i>q</i></div><p class="src">${ko ? '진자 시험 데이터 · R² 0.998 (dq/dτ 0.998, dp′/dτ 0.999)' : 'Pendulum test data · R² 0.998 (dq/dτ 0.998, dp′/dτ 0.999)'}</p></div>
</div>
<figure style="margin:0"><div class="figure"><img src="${up}assets/research-equation.jpg" width="1280" height="560" alt="${ko ? '왼쪽은 이유를 말하지 않는 블랙박스 모델, 오른쪽은 항과 계수를 하나하나 확인할 수 있는 식별된 방정식' : 'Left: a black-box model with no stated reason. Right: identified equations whose terms and coefficients can be checked'}" loading="lazy"></div><figcaption class="fig-cap">${ko ? '쇼케이스 영상 장면. 블랙박스 모델과 식별된 방정식의 비교.' : 'Showcase video still: black-box model versus identified equations.'}</figcaption></figure>
</div></section>

<section class="band"><div class="wrap split">
<div>
<p class="kicker">${ko ? '데이터가 적을 때 (Phase 2–3)' : 'When data is scarce (Phase 2–3)'}</p>
<h2>${ko ? '실패 유형은 미리 진단할 수 있었습니다. 모든 시스템에 통하는 보강 방법은 없었습니다.' : 'Failure modes could be diagnosed in advance. No augmentation method worked for every system.'}</h2>
<p class="lead" style="margin-top:18px">${ko ? '네 시스템 각각에서 같은 후보군과 선택 개수를 두고, 무작위 선택과 D-최적 선택으로 데이터를 보강해 비교했습니다. 네 시스템에서 일관되게 앞선 선택법은 없었고, 조건수 κ가 가장 큰 AEK 모델에서는 D-최적 선택이 수치적으로 불안정했습니다. Silverbox의 D-최적 실험에서는 예측 오차(NRMSE)가 0.1126에서 0.1411로 오히려 커졌습니다.' : 'Within each of four systems, data was augmented from the same pool and selection size by random and by D-optimal selection. No method was consistently better across the systems; for the AEK model, which has the largest condition number κ, D-optimal selection was numerically unstable. In the Silverbox D-optimal run, prediction error (NRMSE) rose from 0.1126 to 0.1411.'}</p>
</div>
<div>${benchTable(lang)}<p class="fig-cap">${ko ? '점수 양수 = 무작위 선택 10회 가운데 연구 점수(S_aligned)가 0보다 컸던 횟수. Silverbox는 실측 회로, 나머지는 시뮬레이션이며 AEK는 모델 시뮬레이션만 했습니다. 출처: 학술지 투고 원고의 결과.' : 'Positive score = runs out of ten random selections with study score S_aligned above zero. Silverbox is a measured circuit; the others are simulations, and AEK is model-only. Source: a manuscript submitted to a journal.'}</p></div>
</div>
<div class="wrap" style="margin-top:40px"><figure style="margin:0"><div class="figure"><img src="${up}assets/research-benchmarks.jpg" width="1280" height="560" alt="${ko ? '네 시스템의 보강 결과와 조건수를 나란히 놓은 비교 장면' : 'Comparison of augmentation results and condition numbers across four systems'}" loading="lazy"></div><figcaption class="fig-cap">${ko ? '쇼케이스 영상 장면. 시스템별 보강 결과와 조건수.' : 'Showcase video still: augmentation results and condition numbers per system.'}</figcaption></figure>
<div class="limits"><h3>${ko ? '이 결과로 말할 수 없는 것' : 'What these results do not show'}</h3><ul>
<li>${ko ? '고객 프로젝트의 성과가 아닙니다. 쇼케이스에 출품한 연구의 실험 결과입니다.' : 'These are not client results; they are experiments from the showcase research project.'}</li>
<li>${ko ? '실험 조건(후보 데이터 수 · 선택 수 · 시드 10회) 밖의 일반화는 확인하지 않았습니다.' : 'Generalization beyond the stated conditions (pool size, selection size, ten seeds) was not tested.'}</li>
<li>${ko ? '쇼케이스 영상의 자율 균형 로봇(AEK)은 다음 연구의 구상이며, 아직 만들지 않았습니다.' : 'The self-balancing robot (AEK) shown in the showcase video is a concept for future work and has not been built.'}</li>
</ul></div>
</div></section>

<section class="band dark"><div class="wrap split">
<div><p class="kicker">${ko ? '사업에서의 쓸모' : 'Why it matters for business'}</p><h2>${ko ? '도입 전에 “이 모델을 믿어도 되나”를 묻는 습관' : 'Asking “can we trust this model?” before adopting it'}</h2></div>
<div class="prose"><p>${ko ? 'FI Labs는 이 연구에서 쓰는 질문을 기업 과제에도 그대로 씁니다. 무엇을 근거로 답하는지, 데이터가 부족하면 어디서 무너지는지, 그때 무엇을 더 모아야 하는지. 그래서 시제품 단계에서 성공 기준과 함께 실패 조건을 먼저 적어 둡니다.' : 'FI Labs brings the same questions to client work: what the answer rests on, where it breaks under data scarcity, and what to collect next. That is why prototypes start with failure conditions written next to the success criteria.'}</p>
<p>${ko ? '고객 사례는 협의를 거쳐 정리되는 대로 이 페이지에 더하겠습니다.' : 'Client cases will be added here once agreed with clients.'}</p>
<div class="btns"><a class="btn pri" href="${href(lang, 'contact', d)}">${ko ? '프로젝트 문의' : 'Start a project'}</a></div></div>
</div></section>`;
};

/* ───────── 연구소 소개 ───────── */
C.about = lang => {
  const ko = lang === 'ko';
  const P = ko ? [
    ['근거 먼저', '결정마다 무엇을 시험했고 무엇을 보고 정했는지 남깁니다.'],
    ['만들어서 확인', '보고서로 설득하지 않고, 돌아가는 시제품으로 확인합니다.'],
    ['한계까지 투명하게', '되는 범위만큼 적용하기 어려운 조건도 분명히 밝힙니다.'],
  ] : [
    ['Evidence first', 'Every decision records what was tested and what it was based on.'],
    ['Build to verify', 'We do not persuade with reports; we verify with working prototypes.'],
    ['State the limits', 'What does not work is written down as clearly as what does.'],
  ];
  return `
<section class="band dark page-hero"><div class="wrap">
<p class="kicker">Future Intelligence Lab</p>
<h1>${ko ? 'FI Labs는 AI 도입 전략과 소프트웨어 구현을<br>함께 다루는 기술 기업입니다.' : 'FI Labs is a technology company that advises on AI adoption and builds the software.'}</h1>
<p class="lead" style="margin-top:20px">${ko ? '연구실의 검증 습관을 기업의 AI 도입에 가져옵니다. 2026년 서울에서 문을 열었습니다.' : 'We bring a research lab’s habit of verification to how companies adopt AI. Founded in Seoul in 2026.'}</p>
</div></section>
<section class="band white"><div class="wrap">
<h2>${ko ? '일하는 원칙' : 'Principles'}</h2>
<div class="svc" style="margin-top:28px">${P.map(([h, p]) => `<article><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
</div></section>
<section class="band"><div class="wrap person">
<div class="who"><p class="kicker">${ko ? '연구소장' : 'Lab Director'}</p><h2>${SITE.director[lang]}</h2><p>${ko ? 'Jaehyun Lee · Lab Director' : '이재현 · 연구소장'}</p></div>
<div><p class="lead">${ko ? '물리 시스템의 식을 데이터로 찾는 설명 가능한 AI를 연구합니다(PoP-AI Lab). 연구 현장의 검증 기준을 경영 관점의 AI 도입 설계와 소프트웨어 구현에 적용합니다.' : 'Researches explainable AI that identifies the equations of physical systems from data (PoP-AI Lab), and applies its verification standard, from a management perspective, to AI adoption design and software delivery.'}</p>
${credList(lang)}</div>
</div></section>
<section class="band dark"><div class="wrap">
<h2>${ko ? '회사 정보' : 'Company'}</h2>
<ul class="creds" style="border-top-color:#5A6A93;max-width:720px">
<li style="border-color:var(--lineD)"><span style="color:#9AA6C2">${ko ? '상호' : 'Name'}</span><span>${SITE.name}</span></li>
<li style="border-color:var(--lineD)"><span style="color:#9AA6C2">${ko ? '분야' : 'Fields'}</span><span>${ko ? '경영 컨설팅 · 컴퓨터 프로그래밍 서비스' : 'Management consulting · computer programming services'}</span></li>
<li style="border-color:var(--lineD)"><span style="color:#9AA6C2">${ko ? '문의' : 'Contact'}</span><span><a href="mailto:${SITE.email}">${SITE.email}</a></span></li>
</ul></div></section>`;
};

/* ───────── 인사이트 ───────── */
C.insights = lang => {
  const ko = lang === 'ko';
  const d = ko ? 1 : 2;
  return `
<section class="band dark page-hero"><div class="wrap">
<p class="kicker">${ko ? '인사이트' : 'Insights'}</p>
<h1>${ko ? '연구에서 얻은 질문을<br>기업의 말로 옮깁니다.' : 'Questions from research, in the language of business.'}</h1>
</div></section>
<section class="band white"><article class="wrap"><div class="prose">
<p class="kicker">${ko ? '첫 글' : 'First note'}</p>
<h2 style="margin-top:0">${ko ? '데이터가 적을 때, 이 모델을 믿어도 될까' : 'When data is scarce, how far can you trust a model?'}</h2>
<p class="meta">${ko ? '2026년 12월 · 이재현' : 'December 2026 · Jaehyun Lee'}</p><p class="lead" style="margin-top:12px">${ko ? '네 가지 물리 시스템 실험을 바탕으로, 데이터가 적을 때 모델을 검증하는 기준을 설명합니다.' : 'Drawing on experiments with four physical systems, this note sets out how to verify a model when data is scarce.'}</p>
<p style="margin-top:24px">${ko ? '기업의 AI 과제는 대개 데이터가 넉넉하지 않은 곳에서 시작합니다. 시범 운영 몇 주치 기록, 담당자 몇 명의 판단, 한 시즌의 결과. 이때 모델이 그럴듯한 답을 낸다고 바로 믿으면, 나중에 왜 틀렸는지 설명할 수 없게 됩니다.' : 'Most corporate AI projects begin where data is thin: a few weeks of pilot logs, the judgment of a handful of people, one season’s results. Trusting a model just because its answer looks plausible leaves you unable to explain later why it went wrong.'}</p>
<p>${ko ? 'PoP-AI Lab 연구에서 네 시스템을 비교했을 때 분명했던 것은 두 가지입니다. 첫째, 데이터가 부족할 때 어떤 식으로 무너질지는 미리 진단할 수 있었습니다. 둘째, 모든 경우에 통하는 데이터 보강 방법은 없었습니다. 같은 무작위 선택이 한 시스템에서는 10번 중 10번 점수를 올렸지만, 다른 시스템에서는 10번 중 2번에 그쳤습니다.' : 'Comparing four systems in the PoP-AI Lab work made two things clear. First, how identification would fail under scarce data could be diagnosed in advance. Second, no augmentation method worked everywhere: the same random selection raised the score ten times out of ten on one system and only two out of ten on another.'}</p>
<h3>${ko ? '기업 과제에 옮기면' : 'Applied to company projects'}</h3>
<ul>
<li>${ko ? '시제품 전에 실패 조건을 적습니다. 무엇이 나오면 멈출지를 먼저 정합니다.' : 'Write failure conditions before the prototype: decide first what result would stop the work.'}</li>
<li>${ko ? '정확도 하나보다, 답의 근거를 확인할 수 있는 구조를 고릅니다.' : 'Prefer structures whose answers can be traced to evidence over a single accuracy number.'}</li>
<li>${ko ? '데이터를 더 모으기 전에, 어떤 데이터가 진단을 바꾸는지 봅니다.' : 'Before collecting more data, check which data would actually change the diagnosis.'}</li>
</ul>
<p>${ko ? '다음 글부터는 실제 도입 과정에서 이 질문들이 어떻게 쓰이는지 다룹니다.' : 'Upcoming notes will show how these questions are used in real adoption work.'}</p>
<div class="btns"><a class="btn sec" href="${href(lang, 'research', d)}">${ko ? '연구 보기' : 'See the research'}</a><a class="btn pri" href="${href(lang, 'contact', d)}">${ko ? '이 주제로 이야기하기' : 'Talk about this'}</a></div>
</div></article></section>`;
};

/* ───────── 문의 ───────── */
C.contact = lang => {
  const ko = lang === 'ko';
  const A = ko ? [['바꾸고 싶은 업무', '한 가지면 충분합니다'], ['지금 방식', '누가, 무엇으로, 얼마나 자주'], ['바라는 결과', '시간 · 품질 · 비용 중 무엇이 먼저인지'], ['일정', '언제까지 무엇을 보고 싶은지']]
    : [['The workflow', 'one is enough'], ['How it works today', 'who, with what, how often'], ['The result you want', 'time, quality or cost first'], ['Timing', 'what you want to see, and by when']];
  return `
<section class="band dark page-hero" style="min-height:70svh"><div class="wrap">
<p class="kicker">${ko ? '문의' : 'Contact'}</p>
<h1>${ko ? '바꾸고 싶은 업무를 알려 주세요.' : 'Tell us the workflow you want to change.'}</h1>
<p class="lead" style="margin-top:18px">${ko ? '문의는 이메일로 받습니다. 아래 네 가지를 함께 보내 주시면 더 빠르게 검토해 회신드립니다.' : 'We take inquiries by email. Covering these four points speeds up our first reply.'}</p>
${mailBlock(lang)}
<ul class="ask">${A.map(([b, s]) => `<li><b>${b}</b>${s}</li>`).join('')}</ul>
</div></section>`;
};

/* ───────── 쓰기 ───────── */
const KEY = { '': 'home', services: 'services', research: 'research', about: 'about', insights: 'insights', contact: 'contact' };
let n = 0;
for (const lang of ['ko', 'en']) {
  for (const page of PAGES) {
    const extra = page === '' ? `<script>window.PQ=${PQ};</script>\n` : '';
    const html = shell(lang, page, C[KEY[page]](lang), extra);
    const dir = join(OUT, lang === 'en' ? 'en' : '', page);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
    n++;
  }
}
if (PREVIEW) {
  mkdirSync(join(OUT, 'assets'), { recursive: true });
  for (const f of readdirSync(join(ROOT, 'assets'))) copyFileSync(join(ROOT, 'assets', f), join(OUT, 'assets', f));
}
console.log(`wrote ${n} pages to ${OUT}${PREVIEW ? ' (preview links)' : ''}`);
