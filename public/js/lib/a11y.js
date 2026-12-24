/* Accessibility helpers that run on every page:
   - a table or formula that scrolls sideways can be reached and scrolled with the keyboard. */
(function () {
  'use strict';
  function scrollRegions(root) {
    root.querySelectorAll('.table-scroll, .formula').forEach(el => {
      const scrolls = el.scrollWidth > el.clientWidth + 1;
      if (scrolls && !el.hasAttribute('tabindex')) {
        el.tabIndex = 0;
        if (!el.getAttribute('role')) el.setAttribute('role', 'region');
        if (!el.getAttribute('aria-label')) {
          const cap = el.querySelector('caption'), h = el.closest('section, .tool, .block');
          const t = cap ? cap.textContent : (h && h.querySelector('h2, h3, h4') ? h.querySelector('h2, h3, h4').textContent : '');
          el.setAttribute('aria-label', (t ? t.trim() + ': ' : '') + (el.matches('.formula') ? 'formula, scrolls sideways' : 'table, scrolls sideways'));
        }
        el.dataset.a11yScroll = '1';
      } else if (!scrolls && el.dataset.a11yScroll) {
        el.removeAttribute('tabindex'); el.removeAttribute('role'); el.removeAttribute('aria-label'); delete el.dataset.a11yScroll;
      }
    });
  }
  let queued = false;
  const run = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; const m = document.getElementById('main'); if (m) scrollRegions(m); }); };
  document.addEventListener('DOMContentLoaded', () => {
    const m = document.getElementById('main'); if (!m) return;
    new MutationObserver(run).observe(m, { childList: true, subtree: true });
    window.addEventListener('resize', run);
    run();
  });
})();
