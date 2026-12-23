/* Typeset maths from a plain, readable notation.
   Lesson text keeps formulas as people type them:   DF_T = 1 ÷ (1 + S_T)^T
   and this file turns them into proper mathematics (fractions, roots, sums, Greek letters) with KaTeX.
     MathText.tex('DF_T = 1 ÷ (1 + S_T)^T')   the LaTeX
     MathText.html(text, 'display' | 'step' | 'inline')   the typeset HTML (falls back to plain text without KaTeX)
     MathText.runs(text)   where maths sits inside a sentence (used by build/mathify.mjs)
   Notation: × ÷ + − = ≈ ≤ ≥ ; ^ for powers and _ for subscripts, with (...) round anything longer than one symbol;
   √(...) ; Σ or Σ_(t=1)^(n) ; ½ ; ... for "and so on"; words stay as words; **bold** marks an answer. */
(function (root) {
  'use strict';
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ᵗ': 't', 'ⁿ': 'n', 'ᵀ': 'T', 'ᵏ': 'k', '⁻': '-', '⁺': '+', '⁽': '(', '⁾': ')' };
  const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₜ': 't', 'ₙ': 'n', 'ₖ': 'k', 'ᵢ': 'i', 'ⱼ': 'j', 'ₘ': 'm', 'ₚ': 'p', 'ₓ': 'x', 'ₑ': 'e', 'ₐ': 'a', '₋': '-', '₊': '+', '₍': '(', '₎': ')' };
  const GREEK = { 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'varepsilon', 'θ': 'theta', 'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'µ': 'mu', 'π': 'pi', 'ρ': 'rho', 'σ': 'sigma', 'τ': 'tau', 'φ': 'varphi', 'χ': 'chi', 'ψ': 'psi', 'η': 'eta', 'Ψ': 'Psi', 'Γ': 'Gamma', 'Λ': 'Lambda', 'ω': 'omega', 'Δ': 'Delta', 'Σ': 'Sigma', 'Φ': 'Phi', 'Π': 'Pi', 'Ω': 'Omega', '∂': 'partial' };
  const FN = { ln: '\\ln', log: '\\log', exp: '\\exp', max: '\\max', min: '\\min' };
  const REL = { '=': '=', '≈': '\\approx', '≤': '\\le', '≥': '\\ge', '<': '<', '>': '>', '≠': '\\ne', '→': '\\to' };
  const cls = Object.keys(SUP).join(''), clb = Object.keys(SUB).join('');
  const TOK = new RegExp('(\\s+)|(\\*\\*)|([$£€₹]?(?:\\d{1,3}(?:,\\d{3})+|\\d+)(?:\\.\\d+)?%?)|([' + cls + ']+)|([' + clb + ']+)|(\\.\\.\\.|…)|([A-Za-zα-ωΑ-Ωµ∂’\'À-ÖØ-öø-ÿ]+)|(.)', 'gu');
  function lex(s) {
    const out = []; let m; TOK.lastIndex = 0;
    while ((m = TOK.exec(s))) {
      if (m[1]) continue;
      const t = m[2] ? 'b' : m[3] ? 'n' : m[4] ? 'sup' : m[5] ? 'sub' : m[6] ? 'dots' : m[7] ? 'w' : 'o';
      out.push({ t, v: m[0], a: m.index, z: m.index + m[0].length, sp: m.index > 0 && /\s/.test(s[m.index - 1]) });
    }
    return out;
  }
  const num = v => v.replace(/([$£€₹])/, (c) => c === '$' ? '\\$' : c === '£' ? '\\pounds ' : '\\text{' + c + '}').replace(/,/g, '{,}').replace('%', '\\%');
  const texText = v => v.replace(/([%$&#_{}])/g, '\\$1');
  const STRICT = /^(DF|PV|FV|CF|KRD|POS|PD|EL|LGD|RR|CVA|VND|OAS|dr|dt|dz|rT|ln|log|exp|max|min|bp|Δ[A-Za-z]+|[A-Za-z]|[α-ωΑ-Ωµ])$/u;

  function Parser(src, strict) {
    const T = lex(src); let i = 0;
    const flag = { op: 0, struct: 0 };
    const peek = () => T[i], is = v => T[i] && T[i].v === v;
    const fail = m => { throw new Error(m + ' in "' + src + '"'); };
    function rel() {
      let out = '';
      for (;;) {
        const back = i;
        let e;
        try { e = add(); } catch (x) { if (strict && out) { i = back; return out; } throw x; }
        out += e.tex;
        const k = peek();
        if (k && REL[k.v] && k.t === 'o') {
          if (strict) { const save = i; i++; try { const n = add(); void n; i = save; } catch (x) { i = save; return out; } }
          i++; flag.op++; out += ' ' + REL[k.v] + ' '; continue;
        }
        return out;
      }
    }
    /* a whole formula: relations separated by commas, semicolons, colons and stray words */
    function line() {
      let out = '';
      while (i < T.length) {
        const k = peek();
        if (k.v === ',' || k.v === ';' || k.v === ':') { i++; out += (k.v === ':' ? '\\colon' : k.v) + '\\;\\; '; continue; }
        out += rel();
        if (i < T.length && ![',', ';', ':'].includes(peek().v)) fail('cannot read "' + peek().v + '"');
      }
      return out;
    }
    function add() {
      let sign = '';
      if (is('−') || is('-') || is('+') || is('±')) { sign = T[i].v === '+' ? '+' : T[i].v === '±' ? '\\pm ' : '-'; i++; }
      let a = mul(); let tex = sign + a.tex, simple = !sign && a.simple;
      while (peek() && (is('+') || is('−') || is('±') || (is('-') && !strict))) {
        const back = i, op = T[i].v; i++;
        let b;
        try { b = mul(); } catch (x) { if (strict) { i = back; break; } throw x; }
        if (strict) flag.op += 0.5;
        tex += (op === '+' ? ' + ' : op === '±' ? ' \\pm ' : ' - ') + b.tex; simple = false;
      }
      return { tex, simple };
    }
    function mul() {
      let L = pow(), node = { num: [L], den: [] }, out = '';
      const flush = () => {
        const n = node.num, d = node.den;
        const join = xs => xs.map((x, k) => (k ? (x.jux ? (x.gap ? (x.wide ? '\\ ' : '\\,') : '') : ' \\times ') : '') + x.tex).join('');
        const one = xs => xs.length === 1 && xs[0].inner != null ? xs[0].inner : join(xs);
        return d.length ? (depth ? one0(n) + '/' + one0(d) : '\\frac{' + one(n) + '}{' + one(d) + '}') : join(n);
        function one0(xs) { return join(xs); }
      };
      for (;;) {
        const k = peek(); if (!k) break;
        if (k.v === '×' || k.v === '·' || (k.v === '÷')) {
          const back = i; i++;
          let r; try { r = pow(); } catch (x) { if (strict) { i = back; break; } throw x; }
          flag.op++;
          if (k.v === '÷') { flag.struct++; if (node.done) { node = { num: [{ tex: flush() }], den: [r] }; } else node.den.push(r); }
          else if (node.den.length) { out += flush() + ' \\times '; node = { num: [r], den: [] }; }
          else node.num.push(r);
          continue;
        }
        /* side by side means multiply: a(b − r), (1 + f)(1 + g), θ_t dt */
        const prev = T[i - 1];
        const call = k.t === 'o' && (k.v === '(' || k.v === '[') && !k.sp;
        const jux = call || (k.t === 'o' && (k.v === '(' || k.v === '[') && !strict) ||
          (!strict && (k.t === 'w' || k.t === 'n' || k.t === 'dots' || k.v === '√' || k.v === '½' || k.v === '%')) ||
          (strict && k.t === 'w' && (/^d[tz]$/.test(k.v) || (prev.t === 'n' && !k.sp && /^[a-zA-Zσ]$/.test(k.v)))) || (strict && k.v === '√' && !k.sp);
        if (!jux || (node.den.length && !call && !(k.t === 'w' && isText(k.v)))) break;
        const back = i; let r;
        try { r = pow(); } catch (x) { if (strict) { i = back; break; } throw x; }
        if (strict && k.t !== 'w') flag.struct++;
        const side = node.den.length ? node.den : node.num, last = side[side.length - 1];
        const words = /\\text\{[^}]*\}$/.test(last.tex) || /^\\text\{/.test(r.tex);
        r.jux = true; r.gap = words ? !call : k.t === 'w' && prev.t !== 'n' && (prev.t !== 'o' || prev.v === ')'); r.wide = words; side.push(r);
      }
      return { tex: out + flush(), simple: false };
    }
    let depth = 0, inside = 0;
    function script() { /* after ^ or _ */
      depth++; inside++;
      let tex;
      if (is('(') || is('{')) { const c = T[i].v === '(' ? ')' : '}'; i++; tex = '';
        while (!is(c)) { if (i >= T.length) fail('missing ' + c); tex += is(',') ? (i++, ',') : is('=') ? (i++, '=') : is('/') ? (i++, '/') : add().tex; } i++; }
      else { const neg = is('−') || is('-'); if (neg) i++; const k = T[i++]; if (!k) fail('empty script'); tex = (neg ? '-' : '') + (k.t === 'n' ? num(k.v) + (T[i] && T[i].t === 'w' && !T[i].sp && T[i].v.length < 3 ? T[i++].v : '') : k.t === 'w' ? word(k.v, true) : fail('bad script')); }
      depth--; inside--;
      return tex;
    }
    function uni(k, map) {
      const s = Array.from(k.v).map(c => map[c]).join('');
      return s.length > 1 && /^\(.*\)$/.test(s) ? s.slice(1, -1) : s;
    }
    function pow() {
      const p = prim(); let sub = '', sup = '', used = 0;
      for (;;) {
        const k = peek(); if (!k) break;
        if (k.t === 'sup') { i++; sup += uni(k, SUP); used++; }
        else if (k.t === 'sub') { i++; sub += uni(k, SUB); used++; }
        else if (k.v === '^') { i++; sup += script(); used++; }
        else if (k.v === '_') { i++; sub += script(); used++; }
        else break;
      }
      if (!used) return p;
      flag.struct++;
      return { tex: p.tex + (sub ? '_{' + sub + '}' : '') + (sup ? '^{' + sup + '}' : '') };
    }
    function word(v, script) {
      if (FN[v]) return FN[v] + ' ';
      if (GREEK[v]) return '\\' + GREEK[v] + ' ';
      if (/^[a-zA-Z]$/.test(v)) return v;
      if (/^d[a-zA-Z]$/.test(v)) return 'd' + v[1];
      if (v === 'rT') return 'rT';
      if (/^[Δσθλβ]/.test(v)) return '\\' + GREEK[v[0]] + ' ' + word(v.slice(1), script);
      if (v.length < 4 && /[α-ωµ]/.test(v)) return Array.from(v).map(c => word(c)).join('');
      if (/^[A-Z]{2,}[a-z]?$/.test(v)) return '\\mathrm{' + v + '}';
      return '\\text{' + texText(v) + '}';
    }
    const isText = v => !FN[v] && !GREEK[v] && !/^[Δσ]/.test(v) && !/^d[tzr]$/.test(v) && v !== 'rT' && !/^[A-Z]{2,4}$/.test(v) && v.length > 1 && !(v.length < 4 && /[α-ωµ]/.test(v));
    function prim() {
      const k = T[i]; if (!k) fail('ends early');
      if (k.t === 'b') { i++; const r = strict ? add().tex : rel(); if (!T[i] || T[i].t !== 'b') fail('unclosed bold'); i++; return { tex: '\\boldsymbol{' + r + '}' }; }
      if (k.t === 'n') { i++; return { tex: num(k.v), simple: true }; }
      if (k.t === 'dots') { i++; return { tex: '\\cdots ' }; }
      if (k.v === '½') { i++; return { tex: '\\tfrac{1}{2}' }; }
      if (k.v === '%' && !strict) { i++; const n = T[i]; if (n && n.t === 'w' && !n.sp && !isText(n.v)) { const p = pow(); return { tex: '\\%' + p.tex }; } return { tex: '\\%' }; }
      if (k.v === '%' && strict && T[i + 1] && /^Δ/.test(T[i + 1].v)) { i++; const p = pow(); return { tex: '\\%' + p.tex }; }
      if (k.v === 'Σ') {
        i++; flag.struct++; let lim = '\\sum';
        while (is('_') || is('^')) { const c = T[i++].v; lim += c + '{' + script() + '}'; }
        return { tex: lim + ' ' + mul().tex };
      }
      if (k.v === '√') { i++; flag.struct++; const p = pow(); return { tex: '\\sqrt{' + (p.inner != null ? p.inner : p.tex) + '}' }; }
      if (k.v === '(' || k.v === '[') {
        const c = k.v === '(' ? ')' : ']'; i++; inside++;
        let inner = '';
        for (;;) {
          inner += strict ? rel() : rel();
          if (is(',')) { i++; inner += ',\\,'; continue; }
          break;
        }
        inside--;
        if (!is(c)) fail('missing ' + c);
        i++;
        const tall = /\\frac|\\sum|\\sqrt/.test(inner) && !depth;
        return { tex: tall ? '\\left' + k.v + inner + '\\right' + c : k.v + inner + c, inner };
      }
      if (k.t === 'w') {
        if (strict) {
          if (!STRICT.test(k.v)) fail('word');
          const n = T[i + 1];
          /* a lone letter in running text is a word ("a", "I") unless something mathematical touches it */
          if (/^[aAI]$/.test(k.v) && !(n && ((n.v === '(' && !n.sp) || n.t === 'sub' || /^[_×÷=]$/.test(n.v))) && !inside) fail('article');
          i++; return { tex: word(k.v) };
        }
        i++;
        if (!isText(k.v)) return { tex: word(k.v) };
        let v = k.v;
        while (T[i] && (T[i].t === 'w' && !/^d[tz]$/.test(T[i].v) && !GREEK[T[i].v] || (T[i].v === '-' && !T[i].sp && T[i + 1] && !T[i + 1].sp) || (T[i].v === '/' ) || (T[i].v === '.' ))) { v += (T[i].sp ? ' ' : '') + T[i].v; i++; if (T[i - 1].v === '-' && T[i]) { v += T[i].v; i++; } }
        return { tex: '\\text{' + texText(v) + '}' };
      }
      fail('cannot read "' + k.v + '"');
    }
    return { line, rel, T, flag, at: () => i, seek: n => { i = n; inside = 0; depth = 0; flag.op = 0; flag.struct = 0; } };
  }

  function tex(src) { return Parser(src, false).line().replace(/ {2,}/g, ' ').trim(); }

  /* maths inside a sentence: [start, end] pairs */
  function runs(text) {
    const P = Parser(text, true), T = P.T, out = [];
    let i = 0;
    while (i < T.length) {
      const k = T[i], before = text[k.a - 1] || ' ', pv = i ? T[i - 1].v : '';
      let ok = false;
      if (/[\s(["‘“]/.test(before) && !/[×÷+−^_√]/.test(pv)) {
        P.seek(i);
        try {
          P.rel();
          let end = P.at(), a0 = k.a, z = T[end - 1].z; const after = text[z] || ' ';
          if (end > i && (P.flag.struct || P.flag.op >= 1) && !/[A-Za-z0-9(_^]/.test(after)) { 
            /* "(σ = 15%)": the brackets belong to the sentence */
            let d = 0, whole = k.v === '('; for (let j = i; j < end; j++) { if (T[j].v === '(') d++; if (T[j].v === ')' && --d === 0 && j < end - 1) whole = false; }
            if (whole) { a0 = T[i + 1].a; z = T[end - 2].z; }
            /* "in year 2 = 0.97 × 3%": the 2 belongs to the words before it */
            if (k.t === 'n' && T[i + 1] && T[i + 1].v === '=' && i && T[i - 1].t === 'w') { if (end - i < 4) { i = end; ok = true; } else a0 = T[i + 2].a; }
            if (!ok) out.push([a0, z]); i = end; ok = true; }
        } catch (e) { /* not maths */ }
      }
      if (!ok) i++;
    }
    return out;
  }

  const cache = {};
  const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function render(t, mode) {
    const key = mode + '|' + t;
    if (cache[key]) return cache[key];
    const K = root.katex;
    if (!K) return null;
    return (cache[key] = K.renderToString((mode !== 'inline' ? '\\displaystyle ' : '') + t, { displayMode: false, throwOnError: false, output: 'htmlAndMathml', strict: 'ignore' }));
  }
  /* symbols in their page's meaning colours: setInk({ 'S': 1, 'f(': 2, 'DF': 3 }) paints S with its subscript, f with its brackets
     and DF, the same in words, formulas and drawings. 1 blue, 2 orange, 3 green; setInk() clears it. */
  const SHADE = { 1: '#1f5f9e', 2: '#b04e0f', 3: '#1f6b4a' };
  let ink = [];
  function setInk(map) { ink = Object.entries(map || {}).sort((a, b) => b[0].length - a[0].length).map(([k, c]) => { let base = k.replace(/\($/, ''), t; try { t = tex(base).trim(); } catch (e) { t = base; } return { t, call: /\($/.test(k), c: SHADE[c] }; }); }
  function brace(s, i, a, b) { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === a) d++; if (s[j] === b && !--d) return j + 1; } return -1; }
  function tint(t) {
    if (!ink.length) return t;
    let out = '', i = 0;
    while (i < t.length) {
      const word = /^\\(text|begin|end|textcolor)\{/.exec(t.slice(i, i + 12));
      if (word) { const z = brace(t, i + word[0].length - 1, '{', '}'); out += t.slice(i, z); i = z; continue; }
      const hit = ink.find(k => t.startsWith(k.t, i) && !/[A-Za-z]/.test(/[a-z]$/i.test(k.t) && !/^\\/.test(k.t) || /^\\[a-z]+$/i.test(k.t) ? t[i + k.t.length] || '' : '') && !(/^[A-Za-z]/.test(k.t) && /[A-Za-z\\]/.test(t[i - 1] || '')));
      if (hit) {
        let z = i + hit.t.length; while (t[z] === ' ' && /^[_^(]/.test(t[z + 1] || '')) z++;
        if (t[z] === '_') z = t[z + 1] === '{' ? brace(t, z + 1, '{', '}') : z + 2;
        const open = t.slice(z).match(/^(\\left)?\(/);
        if (!hit.call || open) { if (hit.call) { const e = brace(t, z + open[0].length - 1, '(', ')'); if (e > 0) z = e; }
          if (!(hit.call && open[1])) { out += '\\textcolor{' + hit.c + '}{' + t.slice(i, z).trim() + '}'; i = z; continue; } }
      }
      const cmd = /^\\[a-zA-Z]+/.exec(t.slice(i)); if (cmd) { out += cmd[0]; i += cmd[0].length; } else out += t[i++];
    }
    return out;
  }
  function html(src, mode) {
    let t; try { t = tint(tex(src)); } catch (e) { return escH(src); }
    return render(t, mode || 'inline') || escH(src.replace(/\*\*/g, ''));
  }
  const api = { tex, html, runs, render, setInk, tint };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MathText = api;
})(typeof window !== 'undefined' ? window : this);
