/* Pinned results on phones.
   When a tool's sliders are on screen but its results are not, a slim bar under the header
   shows the key results and updates as the sliders move. Tap it to jump to the full results.
   Phones and narrow tablets only (the layout where results sit below the inputs). The bar
   repeats what the page already shows, so screen readers skip it. */
(function () {
  'use strict';
  const MQ = window.matchMedia ? window.matchMedia('(max-width: 820px)') : { matches: false, addEventListener() {} };
  const max = () => (window.innerWidth < 480 ? 3 : 4);
  let dock = null, active = null, watcher = null, queued = false;

  function make() {
    dock = document.createElement('div');
    dock.className = 'pin-dock';
    dock.setAttribute('aria-hidden', 'true');
    dock.hidden = true;
    dock.innerHTML = '<div class="pin-row"></div><span class="pin-go" title="Jump to all results">↓</span>';
    dock.addEventListener('click', () => {
      const res = active && active.querySelector('.results');
      if (res) { const top = res.getBoundingClientRect().top + window.scrollY - headH() - 8; window.scrollTo({ top, behavior: window.Motion && window.Motion.reduced() ? 'auto' : 'smooth' }); }
    });
    document.body.appendChild(dock);
  }
  const headH = () => { const h = document.querySelector('.site-head'); return h ? h.getBoundingClientRect().height : 56; };
  const tabH = () => { const t = document.querySelector('.tabbar'); return t && getComputedStyle(t).display !== 'none' ? t.getBoundingClientRect().height : 0; };

  /* the stats worth pinning: the highlighted ones first, then the rest, at most four, in page order */
  function pick(res) {
    const all = [...res.querySelectorAll('.stat')].filter(s => s.querySelector('.v') && s.offsetParent !== null);
    const hl = all.filter(s => s.classList.contains('hl')), rest = all.filter(s => !s.classList.contains('hl'));
    const MAX = max(), chosen = hl.slice(0, MAX).concat(rest.slice(0, Math.max(0, MAX - Math.min(hl.length, MAX))));
    return all.filter(s => chosen.includes(s));
  }
  function fill() {
    if (!active) return;
    const res = active.querySelector('.results'); if (!res) return;
    const stats = pick(res), row = dock.querySelector('.pin-row');
    const sig = stats.map(s => s.querySelector('.k') ? s.querySelector('.k').textContent : '').join('|');
    if (row.dataset.sig !== sig) {
      row.dataset.sig = sig;
      row.innerHTML = stats.map(s => '<span class="pin-item' + (s.classList.contains('hl') ? ' hl' : '') + '"><span class="pk"></span><span class="pv"></span></span>').join('');
    }
    const items = row.children;
    stats.forEach((s, i) => {
      const k = s.querySelector('.k'), v = s.querySelector('.v'), it = items[i]; if (!it) return;
      it.firstChild.textContent = k ? k.textContent : '';
      const pv = it.lastChild, now = v.textContent, before = pv.textContent;
      if (before && before !== now && window.Motion && window.Motion.glide) window.Motion.glide(pv, before, now); else pv.textContent = now;
    });
  }
  function candidates() {
    return [...document.querySelectorAll('#main .tool')].filter(t => t.querySelector('.results .stat') && t.querySelector('input[type=range], input[type=number], .seg'));
  }
  function check() {
    queued = false;
    if (!dock) make();
    if (!MQ.matches || document.querySelector('.mobile-panel[data-open="true"]')) return show(null);
    const top = headH(), bottom = window.innerHeight - tabH();
    dock.style.top = Math.round(top) + 'px';
    let pickTool = null;
    for (const t of candidates()) {
      const ins = [...t.querySelectorAll('input[type=range], input[type=number], .seg')];
      const inView = ins.some(i => { const r = i.getBoundingClientRect(); return r.bottom > top + 40 && r.top < bottom - 10; });
      if (!inView) continue;
      const first = pick(t.querySelector('.results'))[0];
      const r = (first || t.querySelector('.results')).getBoundingClientRect();
      const resultsVisible = r.top >= top + 4 && r.bottom <= bottom - 4;
      if (!resultsVisible) { pickTool = t; break; }
    }
    show(pickTool);
  }
  function show(t) {
    if (t !== active) {
      if (watcher) { watcher.disconnect(); watcher = null; }
      active = t;
      if (t) {
        watcher = new MutationObserver(() => requestAnimationFrame(fill));
        watcher.observe(t.querySelector('.results'), { childList: true, subtree: true, characterData: true });
        dock.querySelector('.pin-row').dataset.sig = '';
        fill();
      }
    }
    const on = !!t;
    if (dock.hidden === on) {
      dock.hidden = !on;
      document.body.classList.toggle('has-pin', on);
    }
  }
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
  window.addEventListener('scroll', later, { passive: true });
  window.addEventListener('resize', later);
  window.addEventListener('hashchange', () => { show(null); setTimeout(later, 400); });
  document.addEventListener('input', later, true);
  document.addEventListener('DOMContentLoaded', () => { make(); setTimeout(later, 300); });
  if (MQ.addEventListener) MQ.addEventListener('change', later);
  window.Pin = { check: later };
})();
