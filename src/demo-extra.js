// Sections built from reels the first pass didn't cover.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tile = (stage, label, note, h = 132) =>
  `<div class="tile"><div class="stage" style="height:${h}px">${stage}</div>
   <div class="label">${esc(label)}</div><div class="note">${note}</div></div>`;

/* ============ 1. UI animation patterns — Deh1rz5AQFl ============ */
export function buildPatterns() {
  const host = document.getElementById('patterngrid'); if (!host) return;
  const P = [
    ['Gooey', 'Blobs melt into each other', `<div class="goo"><span></span><span></span><span></span></div>`],
    ['Slide in', 'Enters fluidly from an edge', `<div class="slidin"><div class="box"></div></div>`],
    ['Spring pop', 'Overshoots, then settles', `<div class="springpop"><div class="box"></div></div>`],
    ['Stagger', 'Sequential, one after another', `<div class="stagg">${'<span></span>'.repeat(5)}</div>`],
    ['Shared element', 'Card morphs into detail', `<div class="shared"><div class="mini"></div><div class="full"></div></div>`],
    ['Marquee', 'Loops horizontally forever', `<div class="marq"><div>scroll · scroll · scroll · scroll · </div></div>`],
    ['Tilt', 'Leans toward the cursor', `<div class="tilt"><div class="box">tilt</div></div>`],
  ];
  host.innerHTML = P.map(([n, note, h]) => tile(h, n, note)).join('');

  // tilt follows pointer
  host.querySelectorAll('.tilt').forEach(t => {
    t.addEventListener('pointermove', e => {
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      t.querySelector('.box').style.transform = `rotateY(${x * 26}deg) rotateX(${-y * 26}deg)`;
    });
    t.addEventListener('pointerleave', () => t.querySelector('.box').style.transform = '');
  });
  // shared element: toggle on click
  host.querySelectorAll('.shared').forEach(s => {
    setInterval(() => s.classList.toggle('open'), 1800);
  });
}

/* ============ 2. Menu open/close — DfPXXuZD-1K ============ */
export function buildMenus() {
  const host = document.getElementById('menugrid'); if (!host) return;
  const M = [
    ['Push back', 'Page shrinks, drawer slides in', `<div class="pushback"><div class="pg"></div><div class="drw"></div></div>`],
    ['Kebab popover', 'Dots fly out into icons', `<div class="kebab"><button class="dots">•••</button><div class="opts"><i>✎</i><i>⧉</i><i>🗑</i></div></div>`],
    ['Gooey menu', 'Elastic split', `<div class="gooeybtn"><div class="core">+</div><i></i><i></i><i></i></div>`],
    ['Fold down', 'Items unfold in order', `<div class="fold"><div></div><div></div><div></div></div>`],
    ['Button → panel', 'Plus expands into a card', `<div class="b2p"><div class="plus">+</div></div>`],
    ['Command palette', 'Search drops in, results stagger', `<div class="cmdp"><div class="bar"></div><div class="res"><span></span><span></span><span></span></div></div>`],
  ];
  host.innerHTML = M.map(([n, note, h]) => tile(h, n, note)).join('');

  host.querySelectorAll('.kebab .dots').forEach(b => {
    b.addEventListener('click', () => b.parentElement.classList.toggle('open'));
  });
  host.querySelectorAll('.gooeybtn .core').forEach(b => {
    b.addEventListener('click', () => b.parentElement.classList.toggle('open'));
  });
  host.querySelectorAll('.b2p').forEach(el => {
    el.addEventListener('click', () => el.classList.toggle('open'));
  });
  // auto-cycle fold
  host.querySelectorAll('.fold').forEach(el => setInterval(() => el.classList.toggle('open'), 1900));
  // auto-cycle palette typing
  host.querySelectorAll('.cmdp').forEach(el => setInterval(() => el.classList.toggle('open'), 2200));
}

/* ============ 3. UI/UX tips — DgOXXIOtR2O ============ */
export function buildTips() {
  const host = document.getElementById('tipgrid'); if (!host) return;
  const T = [
    ['Pulse confirms', 'Success should feel like a heartbeat, once', `<div class="pulsebtn">Saved</div>`],
    ['Shared state', 'Same element expands — never swap objects', `<div class="shared2"><div class="thumb"></div></div>`],
    ['Icon crossfade', 'Crossfade + blur + scale', `<div class="iconfx"><span class="a">☰</span><span class="b">✕</span></div>`],
    ['Rubber band', 'Edges resist, then snap back', `<div class="rubberx"><div class="card"></div></div>`],
    ['Mask reveal', 'Content revealed by a mask', `<div class="maskrev"><div class="ph"></div></div>`],
    ['Dim to focus', 'Stage the active layer', `<div class="dimfx"><div class="l1"></div><div class="l2"></div></div>`],
    ['Less motion', 'Reduce animation on frequent actions', `<div class="freq"><button onclick="this.classList.add('hit');setTimeout(()=>this.classList.remove('hit'),400)">Tap me</button></div>`],
    ['Fitts + Hick', 'Bigger targets, fewer choices', `<div class="fitts"><button class="big">Pay $186</button><button class="small">…</button></div>`],
  ];
  host.innerHTML = T.map(([n, note, h]) => tile(h, n, note)).join('');
}

/* ============ 4. Hero layouts — Dge68xsObOo ============ */
export function buildHeroes() {
  const host = document.getElementById('herogrid'); if (!host) return;
  const H = [
    ['Centered', 'Balanced and classic', `<div class="hz"><div class="t"></div><div class="s"></div><div class="c"></div></div>`],
    ['Split screen', 'Text beside imagery', `<div class="hz split"><div class="half"><div class="t"></div><div class="s"></div><div class="c"></div></div><div class="half img"></div></div>`],
    ['Full bleed', 'Maximum impact', `<div class="hz bleed"><div class="t"></div></div>`],
    ['Typography first', 'The message is the design', `<div class="hz typo"><div class="big"></div></div>`],
    ['Grid', 'Several features at once', `<div class="hz grid"><div></div><div></div><div></div><div></div></div>`],
  ];
  host.innerHTML = H.map(([n, note, h]) => tile(h, n, note, 118)).join('');
}

/* ============ 5. Page layouts — DgiLyrNx5Xx ============ */
export function buildLayouts() {
  const host = document.getElementById('layoutgrid'); if (!host) return;
  const L = [
    ['Scrollytelling', 'Sticky visual, changing story', `<div class="wf scroll"><div class="stick"></div><div class="col"><i></i><i></i><i></i></div></div>`],
    ['Horizontal track', 'Scrolls sideways', `<div class="wf htrack"><div></div><div></div><div></div></div>`],
    ['Snap feed', 'Full-screen snaps', `<div class="wf snap"><div></div><div></div><div></div></div>`],
    ['Split scroll', 'Two independent columns', `<div class="wf splitcol"><div class="l"></div><div class="r"></div></div>`],
    ['Desktop OS', 'Windows in a canvas', `<div class="wf os"><div class="win a"></div><div class="win b"></div><div class="win c"></div></div>`],
    ['Terminal page', 'Everything in mono', `<div class="wf term"><i>&gt; npm run dev</i><i>&gt; ready</i><i class="cur">▊</i></div>`],
    ['Docs three-pane', 'Nav · content · TOC', `<div class="wf docs"><div></div><div class="mid"></div><div></div></div>`],
    ['Accordion strips', 'Stacked expandable bands', `<div class="wf acc"><div></div><div></div><div></div><div></div></div>`],
  ];
  host.innerHTML = L.map(([n, note, h]) => tile(h, n, note, 120)).join('');
}

/* ============ 6. AI slop before/after — DgbdGymIfzP + DgZgELsiI9g ============ */
export function buildSlop() {
  const host = document.getElementById('slopgrid'); if (!host) return;
  host.innerHTML = `
    <div class="tile">
      <div class="stage" style="height:150px;padding:12px">
        <div class="slop bad">
          <div class="eyebrow">✦ INTRODUCING</div>
          <div class="h">Build faster · ship smarter</div>
          <div class="blob"></div>
          <div class="fake"><span></span><span></span><span></span></div>
          <div class="cta">Get Started</div>
        </div>
      </div>
      <div class="label">Before — the AI tells</div>
      <div class="note">Eyebrow pill · interpuncts · glow blob · fake dashboard · generic CTA · cream+orange</div>
    </div>
    <div class="tile">
      <div class="stage" style="height:150px;padding:12px">
        <div class="slop good">
          <div class="h">Ship it.</div>
          <div class="sub">One sentence that says what this actually does.</div>
          <div class="cta">Pay $186</div>
        </div>
      </div>
      <div class="label">After — editorial</div>
      <div class="note">Monumental type · real negative space · specific CTA · no decoration competing with the message</div>
    </div>
    <div class="tile">
      <div class="stage" style="height:150px;padding:12px">
        <div class="depth bad"><div class="c1"></div><div class="c2"></div></div>
      </div>
      <div class="label">Flat → layered</div>
      <div class="note">Depth from stacked surfaces and one implied light source, not a single heavy shadow</div>
    </div>`;
}

/* ============ 7. Apple depth + interruptibility — DgYu32xIKPj ============ */
export function buildApple() {
  const host = document.getElementById('applegrid'); if (!host) return;
  host.innerHTML = `
    <div class="tile">
      <div class="stage" style="height:140px">
        <div class="momentum" id="momentumDrag">
          <div class="disc"></div>
        </div>
      </div>
      <div class="label">Momentum projection</div>
      <div class="note">Drag and release — velocity carries on, then settles. Not a fixed keyframe.</div>
    </div>
    <div class="tile">
      <div class="stage" style="height:140px">
        <div class="interrupt" id="interruptDemo"><div class="ball"></div></div>
      </div>
      <div class="label">Interruptibility</div>
      <div class="note">Tap mid-animation — it reverses from where it is instead of finishing.</div>
    </div>
    <div class="tile">
      <div class="stage" style="height:140px">
        <div class="depthfx"><div class="menu">floating menu</div><div class="scrim"></div></div>
      </div>
      <div class="label">Depth</div>
      <div class="note">Floating menus + dimming backdrop + soft shadow establish hierarchy.</div>
    </div>`;

  // momentum drag
  const md = document.getElementById('momentumDrag');
  if (md) {
    const disc = md.querySelector('.disc');
    let dragging = false, x = 0, last = 0, vel = 0, raf = null, min = 0, max = 0;
    const start = () => {
      max = md.clientWidth - 56;
      const r = disc.getBoundingClientRect(), mr = md.getBoundingClientRect();
      x = r.left - mr.left; last = performance.now(); vel = 0; dragging = true;
      disc.style.transition = 'none'; cancelAnimationFrame(raf);
    };
    const move = e => {
      if (!dragging) return;
      const mr = md.getBoundingClientRect();
      const nx = Math.max(0, Math.min(e.clientX - mr.left - 28, max));
      const now = performance.now();
      vel = (nx - x) / Math.max(now - last, 1) * 16;
      x = nx; last = now;
      disc.style.transform = `translateX(${x}px)`;
    };
    const end = () => {
      if (!dragging) return;
      dragging = false;
      // projection: keep moving with velocity, decaying — then clamp to edges
      let v = vel * 14;
      const settle = () => {
        x += v; v *= 0.92;
        if (x < min) { x = min; v = Math.abs(v) * 0.35; }
        if (x > max) { x = max; v = -Math.abs(v) * 0.35; }
        disc.style.transform = `translateX(${x}px)`;
        if (Math.abs(v) > 0.1) raf = requestAnimationFrame(settle);
      };
      settle();
    };
    md.addEventListener('pointerdown', e => { start(); md.setPointerCapture(e.pointerId); });
    md.addEventListener('pointermove', move);
    md.addEventListener('pointerup', end);
    md.addEventListener('pointercancel', end);
  }

  // interruptibility
  const it = document.getElementById('interruptDemo');
  if (it) {
    const ball = it.querySelector('.ball');
    it.addEventListener('click', () => {
      const cur = getComputedStyle(ball).transform;
      if (cur !== 'none') {
        const m = new DOMMatrixReadOnly(cur);
        ball.style.animation = 'none';
        ball.style.transform = `translateX(${m.m41}px)`;
        ball.style.transition = 'transform .45s cubic-bezier(.2,.8,.3,1)';
        requestAnimationFrame(() => { ball.style.transform = 'translateX(0)'; });
      } else {
        ball.style.transition = 'none'; ball.style.transform = '';
        ball.style.animation = '';
      }
    });
  }
}

/* ============ 8. Network states — DgUQQPguUja ============ */
export function buildNetwork() {
  const host = document.getElementById('netgrid'); if (!host) return;
  host.innerHTML = `
    <div class="tile" style="grid-column:1/-1">
      <div class="stage" style="height:auto;padding:18px;display:block">
        <div class="netrow">
          <button class="netbtn" data-net="slow">Slow 3G · 30s</button>
          <button class="netbtn" data-net="fail">Request fails</button>
          <button class="netbtn" data-net="dup">Double-tap retry</button>
          <button class="netbtn" data-net="offline">Wi-Fi dead</button>
        </div>
        <div class="netstage" id="netStage">
          <div class="paycard">
            <div class="amt">$186.00</div>
            <div class="state" id="netState">Ready</div>
            <div class="bar"><div class="fill" id="netFill"></div></div>
          </div>
        </div>
        <p class="note" style="padding:12px 0 0">Each state must be designed: skeleton after 300ms, retry that stays idempotent, a real error, and a queue when the network dies.</p>
      </div>
    </div>`;
  const stateEl = () => document.getElementById('netState');
  const fill = () => document.getElementById('netFill');
  host.querySelectorAll('.netbtn').forEach(b => {
    b.onclick = () => {
      const k = b.dataset.net, s = stateEl(), f = fill();
      f.style.transition = 'none'; f.style.width = '0%'; f.style.background = '';
      if (k === 'slow') {
        s.textContent = 'Waiting… (skeleton at 300ms)';
        setTimeout(() => { f.style.transition = 'width 6s linear'; f.style.width = '100%'; }, 320);
        setTimeout(() => s.textContent = 'Paid ✓', 6400);
      } else if (k === 'fail') {
        s.textContent = 'Payment failed — try again';
        s.style.color = 'var(--bad)';
        setTimeout(() => { s.style.color = ''; s.textContent = 'Ready'; }, 3000);
      } else if (k === 'dup') {
        s.textContent = 'Idempotency key held · no double charge';
        s.style.color = 'var(--ok)';
        setTimeout(() => { s.style.color = ''; s.textContent = 'Ready'; }, 2600);
      } else {
        s.textContent = 'Queued — will retry when back online';
        s.style.color = '#fcd34d';
        setTimeout(() => { s.style.color = ''; s.textContent = 'Ready'; }, 3000);
      }
    };
  });
}

export function initExtra() {
  buildPatterns(); buildMenus(); buildTips(); buildHeroes();
  buildLayouts(); buildSlop(); buildApple(); buildNetwork();
}
