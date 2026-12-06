{
  // 메뉴 (좁은 화면)
  const hd = document.querySelector('.hd');
  const menu = document.querySelector('.menu');
  if (hd && menu) {
    menu.addEventListener('click', () => {
      const open = hd.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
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

  // 첫 화면: 진자 실험의 실제 잠재 궤적 (PoP-AI Lab 데이터)
  const cv = document.getElementById('orbit');
  const data = window.PQ;
  if (cv && data && data.length) {
    const ctx = cv.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = data[0].length;
    let qMin = Infinity, qMax = -Infinity, pMin = Infinity, pMax = -Infinity;
    for (const tr of data) for (const [q, p] of tr) {
      if (q < qMin) qMin = q; if (q > qMax) qMax = q;
      if (p < pMin) pMin = p; if (p > pMax) pMax = p;
    }
    const cols = ['#7FA2FF', '#9DB6FF', '#5C83F0', '#BFC8D8', '#7FA2FF', '#A9B9E8', '#4F78EA', '#C9D3EA'];
    let W = 0, H = 0, dpr = 1, start = 0, raf = 0, visible = true;
    const DRAW_MS = 3600;

    const size = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const X = q => {
      const m = W * 0.1;
      return m + (q - qMin) / (qMax - qMin) * (W - 2 * m);
    };
    const Y = p => {
      const m = H * 0.14;
      return H - m - (p - pMin) / (pMax - pMin) * (H - 2 * m);
    };

    const grid = () => {
      ctx.strokeStyle = 'rgba(127,162,255,0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= 10; i++) {
        const x = X(qMin + (qMax - qMin) * i / 10);
        ctx.moveTo(x, Y(pMin)); ctx.lineTo(x, Y(pMax));
      }
      for (let i = 0; i <= 6; i++) {
        const y = Y(pMin + (pMax - pMin) * i / 6);
        ctx.moveTo(X(qMin), y); ctx.lineTo(X(qMax), y);
      }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(191,200,216,0.35)';
      ctx.beginPath();
      ctx.moveTo(X(0), Y(pMin)); ctx.lineTo(X(0), Y(pMax));
      ctx.moveTo(X(qMin), Y(0)); ctx.lineTo(X(qMax), Y(0));
      ctx.stroke();
      ctx.fillStyle = 'rgba(201,210,230,0.75)';
      ctx.font = 'italic 16px "STIX Two Text", Georgia, serif';
      ctx.fillText('q', X(qMax) - 14, Y(0) - 10);
      ctx.fillText("p′", X(0) + 10, Y(pMax) + 4);
    };

    const frame = t => {
      if (!start) start = t;
      const k = reduce ? 1 : Math.min(1, (t - start) / DRAW_MS);
      const upto = Math.max(2, Math.floor(k * (N - 1)) + 1);
      ctx.clearRect(0, 0, W, H);
      grid();
      data.forEach((tr, i) => {
        ctx.strokeStyle = cols[i % cols.length];
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let j = 0; j < upto; j++) {
          const x = X(tr[j][0]), y = Y(tr[j][1]);
          j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        // 측정점
        ctx.fillStyle = 'rgba(232,236,245,0.55)';
        for (let j = 0; j < upto; j += 5) {
          ctx.fillRect(X(tr[j][0]) - 1, Y(tr[j][1]) - 1, 2, 2);
        }
        // 지금 위치 (그린 뒤에는 궤적을 따라 천천히 돎)
        const loop = k < 1 ? upto - 1 : Math.floor(((t - start - DRAW_MS) / 90 + i * 11) % N);
        const h = tr[reduce ? N - 1 : loop];
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(X(h[0]), Y(h[1]), 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    size();
    const ro = new ResizeObserver(() => { size(); if (reduce) frame(performance.now()); });
    ro.observe(cv);
    const io = new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
      if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    });
    io.observe(cv);
    raf = requestAnimationFrame(frame);
  }
}
