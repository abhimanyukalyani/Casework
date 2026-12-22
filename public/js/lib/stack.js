/* Stacked cards: elements with class "stack" show two cards peeking out behind them.
   The stack fans out on hover or keyboard focus, and on phones when it scrolls into view.
   With reduced motion the stack stays still at a slight offset. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('stack-in', e.isIntersecting && e.intersectionRatio > 0.6)), { threshold: [0, 0.6, 1] });
  const seen = new WeakSet();
  const scan = () => document.querySelectorAll('.stack').forEach(el => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();
