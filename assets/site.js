{
  // 메뉴 (좁은 화면): 열면 첫 링크로, Esc로 닫으면 버튼으로
  const hd = document.querySelector('.hd');
  const menu = document.querySelector('.menu');
  if (hd && menu) {
    const close = () => { hd.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
    menu.addEventListener('click', () => {
      const open = hd.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      if (open) { const a = hd.querySelector('.nav a'); if (a) a.focus(); }
    });
    hd.addEventListener('keydown', e => {
      if (e.key === 'Escape' && hd.classList.contains('open')) { close(); menu.focus(); }
    });
  }

  // 이메일 복사
  for (const b of document.querySelectorAll('[data-copy]')) {
    b.addEventListener('click', async () => {
      const out = b.parentElement.querySelector('.copied');
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        if (out) out.textContent = b.dataset.ok || '복사됨';
      } catch (e) {
        if (out) out.textContent = b.dataset.copy;
      }
    });
  }

  // 첫 화면: 진자 시뮬레이션의 시험 궤적 8개 (PoP-AI Lab 데이터) — 한 번 그리고 멈춤
  const cv = document.getElementById('orbit');
  const eq = document.querySelector('.eq');
  const data = window.PQ;
  const finish = () => { if (eq) eq.classList.add('done'); };
  if (cv && data && data.length) {
    const ctx = cv.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = data[0].length;
    const PI = Math.PI;
    const qMin = -PI, qMax = PI;
    let pMin = Infinity, pMax = -Infinity;
    for (const tr of data) for (const [, p] of tr) { if (p < pMin) pMin = p; if (p > pMax) pMax = p; }
    pMin -= 0.2; pMax += 0.2;
    const cols = ['#7FA2FF', '#9DB6FF', '#5C83F0', '#BFC8D8', '#7FA2FF', '#A9B9E8', '#4F78EA', '#C9D3EA'];
    let W = 0, H = 0, start = 0, raf = 0, k = reduce ? 1 : 0;
    const DRAW_MS = 3200;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const X = q => 24 + (q - qMin) / (qMax - qMin) * (W - 48);
    const Y = p => H - 28 - (p - pMin) / (pMax - pMin) * (H - 56);

    const draw = () => {
      const upto = Math.max(2, Math.floor(k * (N - 1)) + 1);
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(127,162,255,0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= 8; i++) { const x = X(qMin + (qMax - qMin) * i / 8); ctx.moveTo(x, Y(pMin)); ctx.lineTo(x, Y(pMax)); }
      for (let i = 0; i <= 5; i++) { const y = Y(pMin + (pMax - pMin) * i / 5); ctx.moveTo(X(qMin), y); ctx.lineTo(X(qMax), y); }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(191,200,216,0.4)';
      ctx.beginPath();
      ctx.moveTo(X(0), Y(pMin)); ctx.lineTo(X(0), Y(pMax));
      ctx.moveTo(X(qMin), Y(0)); ctx.lineTo(X(qMax), Y(0));
      ctx.stroke();
      ctx.fillStyle = 'rgba(201,210,230,0.85)';
      ctx.font = 'italic 16px "STIX Two Text", Georgia, serif';
      ctx.fillText('q', X(qMax) - 12, Y(0) - 8);
      ctx.fillText('−π', X(qMin) + 2, Y(0) - 8);
      ctx.fillText('π', X(qMax) - 12, Y(0) + 20);
      ctx.fillText('p′', X(0) + 8, Y(pMax) + 14);
      data.forEach((tr, i) => {
        ctx.strokeStyle = cols[i % cols.length];
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let j = 0; j < upto; j++) {
          const x = X(tr[j][0]), y = Y(tr[j][1]);
          // 각도가 ±π 경계를 넘으면 선을 끊음 (실제 운동이 아닌 가로선 방지)
          if (j === 0 || Math.abs(tr[j][0] - tr[j - 1][0]) > PI) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        const h = tr[upto - 1];
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(X(h[0]), Y(h[1]), 3, 0, PI * 2);
        ctx.fill();
      });
    };

    const tick = t => {
      if (!start) start = t;
      k = Math.min(1, (t - start) / DRAW_MS);
      draw();
      if (k < 1) raf = requestAnimationFrame(tick); else finish();
    };

    size();
    const ro = new ResizeObserver(() => { size(); draw(); });
    ro.observe(cv);
    if (reduce) { draw(); finish(); }
    else {
      const io = new IntersectionObserver(es => {
        if (es[0].isIntersecting && k < 1) { cancelAnimationFrame(raf); start = 0; raf = requestAnimationFrame(tick); io.disconnect(); }
      });
      io.observe(cv);
    }
  } else {
    finish();
  }
}
