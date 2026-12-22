/* Motion layer: page transitions, sections easing in as they scroll into view, counters,
   and numbers that glide to their new value when a slider moves.
   Durations and easings live in css/motion.css. Everything here switches off when the
   visitor asks for reduced motion, and the site works the same without this file.
   Use from other features:
     Motion.swap(fn)        run a DOM change as a page transition
     Motion.enter(root)     ease in the cards and sections inside root
     Motion.count(el, to)   count a number up from 0
     data-count="64"        on any element: counts up when it scrolls into view
     data-no-tween          on a number you never want animated */
(function () {
  'use strict';
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const reduced = () => mq.matches;
  const raf = window.requestAnimationFrame || (f => setTimeout(f, 16));
  const ease = t => 1 - Math.pow(1 - t, 3);

  /* ---------- Page transitions ---------- */
  let first = true;
  function swap(fn) {
    if (first || reduced()) { first = false; fn(); return; }
    if (document.startViewTransition) {
      try {
        const vt = document.startViewTransition(fn);
        /* a transition can be skipped (the phone rotates, the window resizes); the page still updates, so ignore it */
        const quiet = () => {};
        if (vt) { if (vt.ready) vt.ready.catch(quiet); if (vt.finished) vt.finished.catch(quiet); if (vt.updateCallbackDone) vt.updateCallbackDone.catch(quiet); }
        return;
      } catch (e) { /* fall through */ }
    }
    fn();
    const main = document.getElementById('main');
    if (main) { main.classList.remove('page-enter'); void main.offsetWidth; main.classList.add('page-enter'); }
  }

  /* ---------- Reveal on scroll ---------- */
  const REVEAL = '.section, .level-card, .subject-tile, .topic-list > li, .panel, .block, .q, .how-step, .feature, .stat-tile, .pick, .subject-block, .page-body > *';
  let io = null;
  function observer() {
    if (io || !('IntersectionObserver' in window)) return io;
    io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add('in');
        io.unobserve(el);
        el.querySelectorAll('[data-count]').forEach(c => count(c));
        if (el.hasAttribute('data-count')) count(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    return io;
  }
  function enter(root) {
    root = root || document;
    if (reduced() || !observer()) { root.querySelectorAll('[data-count]').forEach(c => { c.textContent = fmtCount(c, +c.dataset.count); }); root.querySelectorAll('.tool, .hero-demo').forEach(scan); return; }
    const vh = window.innerHeight;
    const groups = new Map();
    root.querySelectorAll(REVEAL).forEach(el => {
      if (el.closest('[data-reveal]') && el.closest('[data-reveal]') !== el) return; /* parent already eases in */
      const r = el.getBoundingClientRect();
      const parent = el.parentElement;
      const i = groups.get(parent) || 0; groups.set(parent, i + 1);
      el.style.setProperty('--i', Math.min(i, 8));
      el.setAttribute('data-reveal', '');
      if (r.top < vh * 0.94) raf(() => raf(() => el.classList.add('in'))); /* already on screen: ease in now, staggered */
      else io.observe(el);
    });
    root.querySelectorAll('[data-count]').forEach(c => {
      const r = c.getBoundingClientRect();
      if (r.top < vh) count(c); else { c.textContent = fmtCount(c, 0); io.observe(c); }
    });
    root.querySelectorAll('.tool, .hero-demo').forEach(scan); /* remember starting values */
    /* safety: anything still hidden after 2.5 s is shown, so content never stays invisible */
    setTimeout(() => root.querySelectorAll('[data-reveal]:not(.in)').forEach(el => {
      const r = el.getBoundingClientRect(); if (r.top < window.innerHeight * 1.5) el.classList.add('in');
    }), 2500);
  }

  /* ---------- Counters ---------- */
  function fmtCount(el, v) { const d = +(el.dataset.decimals || 0); return (el.dataset.prefix || '') + v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) + (el.dataset.suffix || ''); }
  function count(el, to) {
    if (el._counted) return; el._counted = true;
    to = to == null ? +el.dataset.count : to;
    if (reduced()) { el.textContent = fmtCount(el, to); return; }
    const d = +(el.dataset.decimals || 0), dur = 900, t0 = performance.now();
    (function step(now) {
      const p = Math.min(1, (now - t0) / dur), v = to * ease(p);
      el.textContent = fmtCount(el, d ? v : Math.round(v));
      if (p < 1) raf(step);
    })(t0);
  }

  /* ---------- Numbers that glide to their new value ----------
     Tools re-render their results as HTML. We remember each result by its label and, when the
     same label shows a new number, slide from the old value to the new one in the same format. */
  const NUM = /^([^\d−\-+]*?)([−\-+]?)([\d,]*\.?\d+)(.*)$/;
  function parse(s) {
    const m = NUM.exec(s.trim()); if (!m) return null;
    const digits = m[3], dec = digits.includes('.') ? digits.split('.')[1].length : 0;
    const v = parseFloat(digits.replace(/,/g, '')) * (m[2] === '−' || m[2] === '-' ? -1 : 1);
    if (!isFinite(v)) return null;
    return { pre: m[1], v, dec, minus: m[2] === '-' ? '-' : '−', plus: m[2] === '+', comma: digits.includes(','), post: m[4] };
  }
  function format(p, v) {
    const abs = Math.abs(v);
    let s = p.comma ? abs.toLocaleString('en-US', { minimumFractionDigits: p.dec, maximumFractionDigits: p.dec }) : abs.toFixed(p.dec);
    const sign = v < 0 && +s !== 0 ? p.minus : (p.plus && v > 0 ? '+' : '');
    return p.pre + sign + s + p.post;
  }
  const memory = new WeakMap(); /* tool root -> Map(label -> text) */
  function keyFor(v) {
    const holder = v.closest('.stat, .node, [data-tween-key]');
    if (!holder) return v.id ? '#' + v.id : null;
    if (holder.dataset.tweenKey) return holder.dataset.tweenKey;
    const par = holder.parentElement, ctx = par ? (par.id || par.className) : '';
    const k = holder.querySelector('.k');
    if (k && !k.contains(v)) return ctx + '|' + k.textContent.trim();
    return ctx + '|' + holder.classList[0] + '#' + (par ? Array.prototype.indexOf.call(par.children, holder) : 0);
  }
  function glide(el, from, to) {
    const a = parse(from), b = parse(to);
    if (!a || !b || a.pre !== b.pre || a.post !== b.post || a.v === b.v) return false;
    if (Math.abs(b.v - a.v) > Math.max(1e6, Math.abs(a.v) * 50)) return false;
    const t0 = performance.now(), dur = 260, id = (el._glide = (el._glide || 0) + 1);
    el.classList.add('gliding');
    (function step(now) {
      if (el._glide !== id || !el.isConnected) return;
      const p = Math.min(1, (now - t0) / dur);
      el._self = true;
      el.textContent = p < 1 ? format(b, a.v + (b.v - a.v) * ease(p)) : to;
      el._self = false;
      if (p < 1) raf(step); else el.classList.remove('gliding');
    })(t0);
    return true;
  }
  function scan(root) {
    const tool = root.closest ? (root.closest('.tool, .tool-body, [data-mount], .hero-demo') || root) : root;
    if (!memory.has(tool)) memory.set(tool, new Map());
    const mem = memory.get(tool);
    root.querySelectorAll('.stat .v, .node .v, [data-tween]').forEach(v => {
      if (v.hasAttribute('data-no-tween') || v._self) return;
      const key = keyFor(v); if (!key) return;
      const now = v.textContent, before = mem.get(key);
      mem.set(key, now);
      if (before != null && before !== now && !reduced()) glide(v, before, now);
    });
  }
  function watch(main) {
    if (!('MutationObserver' in window)) return;
    let pending = new Set(), queued = false;
    new MutationObserver(list => {
      for (const m of list) {
        const t = m.target.nodeType === 3 ? m.target.parentElement : m.target;
        if (!t || t._self || (t.closest && t.closest('.gliding'))) continue;
        const tool = t.closest && t.closest('.tool, .hero-demo');
        if (tool) pending.add(tool);
      }
      if (!queued && pending.size) { queued = true; raf(() => { queued = false; pending.forEach(scan); pending = new Set(); }); }
    }).observe(main, { childList: true, subtree: true, characterData: true });
  }

  /* ---------- Smooth in-page scrolling ---------- */
  function scrollTo(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  }

  window.Motion = { reduced, swap, enter, count, scrollTo, scan, glide: (el, from, to) => { if (reduced() || !glide(el, from, to)) el.textContent = to; } };
  document.addEventListener('DOMContentLoaded', () => { const m = document.getElementById('main'); if (m) watch(m); });
})();
