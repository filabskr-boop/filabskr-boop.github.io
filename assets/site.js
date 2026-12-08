{
  // 메뉴 (좁은 화면): 열면 첫 링크로, Esc로 닫으면 버튼으로
  const hd = document.querySelector('.hd');
  const menu = document.querySelector('.menu');
  if (hd && menu) {
    const set = open => {
      hd.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? menu.dataset.close : menu.dataset.open;
    };
    menu.addEventListener('click', () => {
      const open = !hd.classList.contains('open');
      set(open);
      if (open) { const a = hd.querySelector('.nav a'); if (a) a.focus(); }
    });
    hd.addEventListener('focusout', e => {
      if (hd.classList.contains('open') && !hd.contains(e.relatedTarget)) set(false);
    });
    hd.addEventListener('keydown', e => {
      if (e.key === 'Escape' && hd.classList.contains('open')) { set(false); menu.focus(); }
    });
  }

  // 이메일 복사
  for (const b of document.querySelectorAll('[data-copy]')) {
    b.addEventListener('click', async () => {
      const out = b.parentElement.querySelector('.copied');
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        if (out) out.textContent = b.dataset.ok;
      } catch (e) {
        if (out) out.textContent = b.dataset.fail || b.dataset.copy;
      }
    });
  }
}
