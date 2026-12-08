// Every demo is generated from the reel data, so the page stays in sync with the library.
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------------- 1. the 18 text animations ---------------- */
const TEXT = [
  ['Split flap', 'Tiles flip per letter', `<div class="tx flap" data-txt="HELLO"></div>`],
  ['Typewriter', 'Terminal type-out with a caret', `<div class="tx tw">vibecoded</div>`],
  ['Scramble decode', 'Letters resolve out of noise', `<div class="tx scr" data-scramble="DECODE"></div>`],
  ['Mask rise', 'Letters rise out of a mask', `<div class="tx mask"><i>RISE</i></div>`],
  ['Gradient flow', 'Colour runs through the text', `<div class="tx grad">FLOW</div>`],
  ['Word stagger', 'Words drop in sequence', `<div class="tx stag" data-txt="one two three"></div>`],
  ['Variable weight', 'Thin → heavy', `<div class="tx vw">WEIGHT</div>`],
  ['Marker highlight', 'Highlighter swipe behind', `<div class="tx mk">MARKED</div>`],
  ['Number count-up', 'Odometer roll', `<div class="tx" data-count="1284560"></div>`],
  ['Rotating word', 'Words roll to the next', `<div class="tx">make it <span class="rot"><div><i>fast</i><i>smooth</i><i>yours</i><i>fast</i></div></span></div>`],
  ['Scroll reveal', 'Words darken as you scroll', `<div class="tx-sm srev" data-rev="words become darker as you scroll">words become darker as you scroll</div>`],
  ['Outline to fill', 'Liquid fill animation', `<div class="tx o2f" data-t="LIQUID">LIQUID</div>`],
  ['RGB glitch', 'Glitchy letters', `<div class="tx glitch" data-t="GLITCH">GLITCH</div>`],
  ['Text on a path', 'Spins in a circle', `<svg class="arc" viewBox="0 0 120 120"><defs><path id="cir" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"/></defs><text font-size="11.5" fill="#7dd3fc" font-weight="700"><textPath href="#cir">CIRCULAR TEXT · CIRCULAR TEXT · </textPath></text></svg>`],
  ['Squiggle underline', 'Wavy line draws in', `<div class="tx sq">drawn<svg viewBox="0 0 120 10" preserveAspectRatio="none"><path d="M2,6 Q12,1 22,6 T42,6 T62,6 T82,6 T102,6 T118,6"/></svg></div>`],
  ['3D extrude', 'Word pulls in 3D', `<div class="tx x3d">3D</div>`],
  ['Text mask', 'Image shows through letters', `<div class="tx tmask">PHOTO</div>`],
  ['Strike and replace', 'Old word crossed out', `<div class="tx"><span class="str"><s>slow</s><b>fast</b></span></div>`],
];

function buildText() {
  $('#textgrid').innerHTML = TEXT.map(([name, note, html]) => `
    <div class="tile">
      <div class="stage" data-replay>${html}</div>
      <div class="label">${esc(name)}</div>
      <div class="note">${esc(note)}</div>
    </div>`).join('');

  // split flap
  document.querySelectorAll('.flap').forEach(el => {
    el.innerHTML = [...el.dataset.txt].map((c, i) =>
      `<span style="animation-delay:${i * 55}ms">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
  });
  // word stagger
  document.querySelectorAll('.stag').forEach(el => {
    el.innerHTML = el.dataset.txt.split(' ').map((w, i) =>
      `<span style="animation-delay:${i * 180}ms">${esc(w)}</span>`).join(' ');
  });
  // scramble
  const GLYPH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*<>/';
  document.querySelectorAll('[data-scramble]').forEach(el => {
    const target = el.dataset.scramble;
    let raf, t0;
    const tick = ts => {
      if (!t0) t0 = ts;
      const t = (ts - t0) / 1000;
      el.textContent = [...target].map((c, i) => {
        const settle = 0.35 + i * 0.09;
        return t > settle ? c : GLYPH[Math.floor(Math.random() * GLYPH.length)];
      }).join('');
      if (t < 0.35 + target.length * 0.09 + 0.6) raf = requestAnimationFrame(tick);
      else { el.textContent = target; setTimeout(() => { t0 = 0; raf = requestAnimationFrame(tick); }, 900); }
    };
    raf = requestAnimationFrame(tick);
  });
  // count up
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    let start = null;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1600, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
      else setTimeout(() => { start = null; requestAnimationFrame(step); }, 1100);
    };
    requestAnimationFrame(step);
  });
  // scroll reveal (auto-playing on a timer so it's visible without scrolling)
  document.querySelectorAll('[data-rev]').forEach(el => {
    const words = el.textContent.split(' ');
    el.innerHTML = words.map(w => `<span>${esc(w)}</span>`).join(' ');
    const spans = [...el.querySelectorAll('span')];
    let i = 0;
    setInterval(() => {
      spans.forEach((s, k) => s.classList.toggle('on', k <= i));
      i++; if (i > spans.length + 4) i = 0;
    }, 130);
  });
}

/* ---------------- 2. buttons ---------------- */
const BUTTONS = [
  ['Magnetic', 'Cursor pulls the button', `<button class="b mag">Magnetic</button>`, 'mag'],
  ['Liquid fill', 'Colour rises on hover', `<button class="b liquid"><span>Liquid Fill</span></button>`, 'liquid'],
  ['3D press', 'Lifts, then sinks on click', `<button class="b press3d">3D Press</button>`, 'press3d'],
  ['Border chase', 'Light runs the border', `<button class="b chase">Border Chase</button>`, 'chase'],
  ['Text roll', 'Label rolls up', `<button class="b roll"><span class="in"><span>Text Roll</span><span>Text Roll</span></span></button>`, 'roll'],
  ['Ripple', 'Wave from the click point', `<button class="b rip">Ripple</button>`, 'rip'],
  ['Spotlight', 'Glow follows cursor', `<button class="b spot">Spotlight</button>`, 'spot'],
  ['Progress morph', 'Button becomes progress', `<button class="b prog"><span class="fill"></span><span class="lbl">Progress Morph</span></button>`, 'prog'],
  ['Elastic', 'Springy scale on hover', `<button class="b elastic">Elastic</button>`, 'elastic'],
  ['Morphing', 'Corners morph on hover', `<button class="b morph">Morphing</button>`, 'morph'],
  ['Split reveal', 'Two labels split', `<button class="b split"><span class="l"><i>Split</i><i>Reveal</i></span></button>`, 'split'],
  ['Success state', 'Turns into a checkmark', `<button class="b" data-success>Success</button>`, 'succ'],
];
const NEWBTN = [
  ['Spinner, check', 'Button becomes a spinner, then a checkmark', 'spin'],
  ['Hold to fill', 'Press and hold — progress fills the button', 'hold'],
  ['Slide to confirm', 'Drag the knob to commit an irreversible action', 'slide'],
  ['Shake on error', 'Red plus a shake, never colour alone', 'shake'],
  ['Heart pop', 'Like bursts from the tap point', 'heart'],
  ['Grows to screen', 'Button expands into the full-screen view', 'grow'],
];

function buildNewButtons() {
  const host = document.getElementById('newbtngrid');
  if (!host) return;
  let html = '';
  for (const [n, note, kind] of NEWBTN) {
    let body = '';
    if (kind === 'spin') body = '<button class="b" data-spin><span class="lbl">Place order</span></button>';
    if (kind === 'hold') body = '<button class="holdbtn" data-hold><span class="fill"></span><span class="lbl">Hold to delete</span></button>';
    if (kind === 'slide') body = '<div class="slidebox" data-slide><span class="track-txt">Slide to pay $186</span><span class="knob">→</span></div>';
    if (kind === 'shake') body = '<div class="shakefield" data-shake>wrong password</div>';
    if (kind === 'heart') body = '<div class="heartzone" data-heart><button class="hb">♡</button></div>';
    if (kind === 'grow') body = '<div class="growwrap" data-grow><button class="gb">Open</button><div class="gscreen">full screen</div></div>';
    html += '<div class="tile"><div class="stage" style="height:118px;padding:0 16px">' + body + '</div>'
          + '<div class="label">' + esc(n) + '</div><div class="note">' + esc(note) + '</div></div>';
  }
  host.innerHTML = html;

  // 1 spinner → check
  document.querySelectorAll('[data-spin]').forEach(btn => {
    btn.onclick = () => {
      if (btn.dataset.busy) return;
      btn.dataset.busy = '1';
      const l = btn.querySelector('.lbl');
      l.innerHTML = '<span class="spinner-inline"></span>';
      setTimeout(() => { l.innerHTML = '<span style="color:#6ee7a8">✓ Done</span>';
        setTimeout(() => { l.textContent = 'Place order'; delete btn.dataset.busy; }, 1200); }, 1100);
    };
  });
  // 2 hold to fill
  document.querySelectorAll('[data-hold]').forEach(btn => {
    const fill = btn.querySelector('.fill'), lbl = btn.querySelector('.lbl');
    let raf = null, start = 0; const DUR = 900;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / DUR, 1);
      fill.style.width = (p * 100) + '%';
      if (p < 1) raf = requestAnimationFrame(step);
      else { lbl.textContent = 'Deleted'; btn.style.borderColor = 'rgba(252,165,165,.7)'; }
    };
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; start = 0;
      if (lbl.textContent !== 'Deleted') fill.style.width = '0%'; };
    btn.addEventListener('pointerdown', e => { e.preventDefault(); raf = requestAnimationFrame(step); });
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointerleave', stop);
  });
  // 3 slide to confirm
  document.querySelectorAll('[data-slide]').forEach(box => {
    const knob = box.querySelector('.knob');
    let dragging = false, x = 0, max = 0;
    knob.addEventListener('pointerdown', e => {
      e.preventDefault(); dragging = true; max = box.clientWidth - knob.offsetWidth - 6;
      knob.setPointerCapture(e.pointerId);
    });
    knob.addEventListener('pointermove', e => {
      if (!dragging) return;
      const r = box.getBoundingClientRect();
      x = Math.max(0, Math.min(e.clientX - r.left - knob.offsetWidth / 2, max));
      knob.style.transform = `translateX(${x}px)`;
      knob.style.background = x > max * 0.85 ? 'var(--ok)' : '';
    });
    const end = () => {
      if (!dragging) return; dragging = false;
      if (x > max * 0.85) {
        box.classList.add('done');
        box.querySelector('.track-txt').textContent = 'Confirmed ✓';
        knob.textContent = '✓';
      } else { knob.style.transform = ''; }
      x = 0;
    };
    knob.addEventListener('pointerup', end);
    knob.addEventListener('pointercancel', end);
  });
  // 4 shake on error
  document.querySelectorAll('[data-shake]').forEach(el => {
    el.onclick = () => { el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); };
  });
  // 5 heart pop
  document.querySelectorAll('[data-heart]').forEach(zone => {
    const hb = zone.querySelector('.hb');
    hb.onclick = () => {
      hb.textContent = '♥'; hb.classList.add('on');
      for (let i = 0; i < 6; i++) {
        const p = document.createElement('span');
        p.className = 'particle';
        p.textContent = '♥';
        p.style.left = (20 + Math.random() * 40) + 'px';
        p.style.animationDelay = (i * 40) + 'ms';
        p.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
        zone.appendChild(p);
        setTimeout(() => p.remove(), 900);
      }
      setTimeout(() => { hb.textContent = '♡'; hb.classList.remove('on'); }, 1400);
    };
  });
  // 6 grows to screen
  document.querySelectorAll('[data-grow]').forEach(w => {
    w.querySelector('.gb').onclick = () => {
      w.classList.toggle('open');
      w.querySelector('.gscreen').textContent = w.classList.contains('open') ? 'full screen' : '';
    };
  });
}

function buildButtons() {
  $('#btngrid').innerHTML = BUTTONS.map(([n, note, html]) => `
    <div class="tile">
      <div class="stage big" style="align-items:center;padding:0 14px">${html}</div>
      <div class="label">${esc(n)}</div>
      <div class="note">${esc(note)}</div>
    </div>`).join('');

  // magnetic
  document.querySelectorAll('.b.mag').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });
  // spotlight
  document.querySelectorAll('.b.spot').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      b.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });
  // ripple
  document.querySelectorAll('.b.rip').forEach(b => {
    b.addEventListener('click', e => {
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'rp';
      s.style.width = s.style.height = d + 'px';
      s.style.left = (e.clientX - r.left - d / 2) + 'px';
      s.style.top = (e.clientY - r.top - d / 2) + 'px';
      b.appendChild(s); setTimeout(() => s.remove(), 600);
    });
  });
  // progress morph
  document.querySelectorAll('.b.prog').forEach(b => {
    b.addEventListener('click', () => {
      const f = b.querySelector('.fill'), l = b.querySelector('.lbl');
      f.style.width = '100%'; l.textContent = '100%';
      setTimeout(() => { f.style.width = '0'; l.textContent = 'Progress Morph'; }, 1200);
    });
  });
  // success
  document.querySelectorAll('[data-success]').forEach(b => {
    b.addEventListener('click', () => {
      const old = b.innerHTML;
      b.innerHTML = '<span style="color:#6ee7a8">✓ Saved</span>';
      b.style.borderColor = 'rgba(110,231,168,.6)';
      setTimeout(() => { b.innerHTML = old; b.style.borderColor = ''; }, 1400);
    });
  });
}

/* ---------------- 3. tabs ---------------- */
const TABS = [
  ['Sliding pill', 'Highlight glides between tabs', 'pill'],
  ['Liquid bulge', 'Bar swells over the icon', 'bulge'],
  ['Floating notch', 'Dot pops out above', 'notch'],
  ['Icon fill', 'Outline carves and fills', 'iconfill'],
  ['Expanding label', 'Active icon reveals its label', 'exlabel'],
  ['Bubble float', 'Dots rise and pop', 'bubble'],
];
const ICONS = ['⌂', '⌕', '♡', '◔'];
const SVG_HOME = '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>';
const SVG_SEARCH = '<circle cx="10" cy="10" r="7"/><path d="m15 15 5 5"/>';
const SVG_HEART = '<path d="M12 20s-7-4.5-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.5-7 9-7 9z"/>';
const SVG_LIST = '<path d="M4 6h16M4 12h16M4 18h10"/>';
const SVG_SET = [SVG_HOME, SVG_SEARCH, SVG_HEART, SVG_LIST];

function tabIcon(cls, i) {
  if (cls !== 'iconfill') return ICONS[i];
  return '<svg width="20" height="20" viewBox="0 0 24 24">' + SVG_SET[i] + '</svg>';
}

function buildTabs() {
  let html = '';
  for (let t = 0; t < TABS.length; t++) {
    const n = TABS[t][0], note = TABS[t][1], cls = TABS[t][2];
    let bar = '';
    for (let i = 0; i < ICONS.length; i++) {
      bar += '<button class="' + (i === 0 ? 'on' : '') + '">' + tabIcon(cls, i) +
             '<span class="lb">Home</span></button>';
    }
    if (cls === 'pill') bar += '<span class="pill" style="width:calc(25% - 3px);transform:translateX(0)"></span>';
    html += '<div class="tile"><div class="stage" style="height:100px;padding:0 14px">' +
            '<div class="tabbar ' + cls + '">' + bar + '</div></div>' +
            '<div class="label">' + esc(n) + '</div>' +
            '<div class="note">' + esc(note) + '</div></div>';
  }
  $('#tabgrid').innerHTML = html;

  document.querySelectorAll('.tabbar').forEach(bar => {
    const btns = [...bar.querySelectorAll('button')];
    const pill = bar.querySelector('.pill');
    const move = i => {
      btns.forEach((b, k) => b.classList.toggle('on', k === i));
      if (pill) {
        const w = 100 / btns.length;
        pill.style.width = `calc(${w}% - 3px)`;
        pill.style.transform = `translateX(calc(${i * 100}% + ${i * 3}px))`;
      }
    };
    btns.forEach((b, i) => b.addEventListener('click', () => move(i)));
    if (pill) requestAnimationFrame(() => move(0));
  });
}

/* ---------------- 4. motion rules ---------------- */
const MOTION = [
  ['Dialogs scale from 0.97', 'Not from 0 — 0 reads as popping out of a dot. <span class="code">scale(.97) + opacity 0</span>', `<div class="mo s97"><div class="box"></div></div>`],
  ['Press feedback', '<span class="code">button:active{scale:.97}</span> · <span class="code">transition:scale 150ms ease-out</span>', `<div class="mo pressd"><div class="box"></div></div>`],
  ['Error shake', '<span class="code">translateX(0,-10,10,-6,6,-3,0)</span> over <span class="code">360ms</span>', `<div class="mo"><div class="shakebox">wrong password</div></div>`],
  ['transform, not left/top', 'Green repaints nothing. Red repaints every frame.', `<div class="mo"><div class="vs">
      <div class="col"><div class="track g"><span class="dot"></span></div><span class="lbl" style="color:#6ee7a8">transform ✓</span></div>
      <div class="col"><div class="track r"><span class="dot"></span></div><span class="lbl" style="color:#fca5a5">left ✗</span></div></div></div>`],
  ['height:auto animates', '<span class="code">:root{interpolate-size:allow-keywords}</span> — hover the card', `<div class="mo"><div class="hauto"><div>FAQ question</div><div class="body"><div>Answer now animates to auto height instead of snapping.</div></div></div></div>`],
  ['Theme switch, no glitch', 'Kill transitions mid-switch: <span class="code">.theme-switching *{transition:none}</span>', `<div class="mo"><div class="thswitch"><div class="card">surface</div><div class="sw" title="toggle"></div></div></div>`],
  ['Spring + rubber band', 'Pull past the end → resistance → spring back', `<div class="mo"><div class="rub"><div class="cards"><span class="c"></span><span class="c"></span><span class="c"></span></div></div></div>`],
  ['Spinner delay 300ms', 'Fast loads never flash a spinner', `<div class="mo" style="flex-direction:column;gap:10px"><div class="spin-demo"></div></div>`],
];
function buildMotion() {
  $('#motiongrid').innerHTML = MOTION.map(([n, note, html]) => `
    <div class="tile">
      <div class="stage" style="height:150px;padding:0">${html}</div>
      <div class="label">${esc(n)}</div>
      <div class="note">${note}</div>
    </div>`).join('');

  // theme switch
  document.querySelectorAll('.thswitch .sw').forEach(sw => {
    sw.addEventListener('click', () => {
      const card = sw.parentElement.querySelector('.card');
      document.body.classList.add('theme-switching');
      sw.classList.toggle('on');
      card.classList.toggle('lit');
      setTimeout(() => document.body.classList.remove('theme-switching'), 30);
    });
  });
  // spinner delay demo
  document.querySelectorAll('.spin-demo').forEach(host => {
    host.innerHTML = `<div style="display:flex;gap:18px;align-items:center;font-size:11px;color:var(--dim)">
      <div style="text-align:center"><div class="sp sp-fast"></div>no delay<br>flashes</div>
      <div style="text-align:center"><div class="sp sp-delay"></div>300ms<br>clean</div></div>`;
  });
  // hauto auto-demo
  document.querySelectorAll('.hauto').forEach(el => {
    let open = false;
    setInterval(() => { open = !open; el.classList.toggle('anim', open); }, 2200);
  });
}

/* ---------------- 5. dropdown ---------------- */
const OPTS = ['Interface skills', 'Stitch skills', 'Scroll world', 'Hallmark', 'Frontend slides',
  'Website cloner', 'Diagram design', 'Archify', 'Taste skill', 'UI UX Pro Max',
  'Scroll craft', 'Superpowers'];
function buildDropdown() {
  const host = $('#dropdownDemo');
  host.innerHTML = `
    <div class="dd" id="dd">
      <button class="trig" aria-haspopup="listbox" aria-expanded="false">
        <span class="triglabel">Pick a skill…</span><span class="caret">▼</span>
      </button>
      <div class="menu" role="listbox">
        <input class="srch" placeholder="Filter 12 skills…" aria-label="Filter options" />
        <div class="opts"></div>
        <div class="note-row">10+ items → search appears automatically</div>
      </div>
    </div>
    <p class="hint" style="margin:12px 0 0">Try ↑ ↓ Enter Esc. It also flips upward when there's no room below.</p>`;

  const dd = $('#dd'), trig = dd.querySelector('.trig'), menu = dd.querySelector('.menu'),
        srch = dd.querySelector('.srch'), optsBox = dd.querySelector('.opts'), label = dd.querySelector('.triglabel');
  let cur = -1;
  const draw = (q = '') => {
    const list = OPTS.filter(o => o.toLowerCase().includes(q.toLowerCase()));
    optsBox.innerHTML = list.map((o, i) => `<div class="opt" role="option" data-i="${i}">${esc(o)}</div>`).join('')
      || '<div class="note-row">No match</div>';
    [...optsBox.querySelectorAll('.opt')].forEach(el => {
      el.onclick = () => { label.textContent = el.textContent; close(); };
    });
    srch.style.display = OPTS.length >= 10 ? '' : 'none';
  };
  const open = () => {
    // flip up if not enough room below
    const r = trig.getBoundingClientRect();
    dd.classList.toggle('up', window.innerHeight - r.bottom < 240);
    dd.classList.add('open'); trig.setAttribute('aria-expanded', 'true');
    draw(''); srch.value = ''; cur = -1;
  };
  const close = () => { dd.classList.remove('open'); trig.setAttribute('aria-expanded', 'false'); };
  trig.onclick = () => dd.classList.contains('open') ? close() : open();
  srch.oninput = e => { draw(e.target.value); cur = -1; };
  dd.addEventListener('keydown', e => {
    const opts = [...optsBox.querySelectorAll('.opt')];
    if (e.key === 'Escape') { close(); trig.focus(); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!dd.classList.contains('open')) return open();
      cur = e.key === 'ArrowDown' ? Math.min(cur + 1, opts.length - 1) : Math.max(cur - 1, 0);
      opts.forEach((o, i) => o.classList.toggle('cur', i === cur));
      opts[cur]?.scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter' && cur >= 0 && opts[cur]) { label.textContent = opts[cur].textContent; close(); }
  });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) close(); });
  draw('');
}

/* ---------------- 6. form ---------------- */
function buildForm() {
  const form = $('#formDemo');
  const check = {
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : 'Enter a valid email address',
    password: v => v.length >= 8 ? null : 'At least 8 characters',
  };
  form.querySelectorAll('input').forEach(inp => {
    const msg = document.createElement('span');
    msg.className = 'fmsg'; inp.after(msg);
    const validate = () => {
      if (!inp.value) { inp.classList.remove('err', 'ok'); msg.textContent = ''; msg.className = 'fmsg'; return; }
      const err = check[inp.name](inp.value);
      inp.classList.toggle('err', !!err);
      inp.classList.toggle('ok', !err);
      msg.textContent = err || 'Looks good';
      msg.className = 'fmsg ' + (err ? 'bad' : 'good');
    };
    inp.addEventListener('blur', validate);       // ← the rule: on blur, not on keystroke
    inp.addEventListener('input', () => { if (inp.classList.contains('err')) validate(); }); // ← clear instantly when fixed
  });
  form.onsubmit = e => {
    e.preventDefault();
    toast('Validated on blur — never a dead-end submit');
  };
}

/* ---------------- 7. popups ---------------- */
function buildPopups() {
  const row = $('#poprow');
  row.innerHTML = ['Modal', 'Bottom sheet', 'Toast', 'Popover', 'Drawer', 'Full-screen takeover']
    .map(t => `<button data-pop="${t}">${t}</button>`).join('');
  row.querySelectorAll('button').forEach(b => b.onclick = () => openPopup(b.dataset.pop, b));
}
function scrim(inner, onClose) {
  const bg = document.createElement('div');
  bg.className = 'modal-back';
  bg.innerHTML = inner;
  bg.addEventListener('click', e => { if (e.target === bg) { bg.remove(); onClose && onClose(); } });
  const closer = bg.querySelector('[data-close]');
  if (closer) closer.onclick = () => bg.remove();
  document.body.appendChild(bg);
  const esc = e => { if (e.key === 'Escape') { bg.remove(); document.removeEventListener('keydown', esc); } };
  document.addEventListener('keydown', esc);
  return bg;
}
function openPopup(kind, btn) {
  if (kind === 'Modal') {
    scrim(`<div class="modal-card"><h3 style="margin:0 0 8px">Delete this reel?</h3>
      <p class="hint" style="margin:0 0 4px">Irreversible — use a modal only for critical decisions.</p>
      <button class="popup-close" data-close>Keep it</button></div>`);
  }
  if (kind === 'Bottom sheet') {
    const s = document.createElement('div');
    s.className = 'sheet';
    s.innerHTML = `<div style="width:38px;height:4px;border-radius:2px;background:var(--line-hi);margin:0 auto 14px"></div>
      <h3 style="margin:0 0 8px">Quick choice</h3><p class="hint" style="margin:0">Bottom sheets suit fast mobile decisions.</p>`;
    document.body.appendChild(s);
    setTimeout(() => { s.style.transition = 'transform .25s'; s.style.transform = 'translateY(100%)'; setTimeout(() => s.remove(), 260); }, 1800);
  }
  if (kind === 'Toast') toast('Saved to the library');
  if (kind === 'Popover') {
    document.querySelectorAll('.popover').forEach(p => p.remove());
    const p = document.createElement('div');
    p.className = 'popover';
    p.innerHTML = `Pinned to this button, not centred on the screen. <b style="color:var(--accent)">Extra detail</b> without interrupting.`;
    const r = btn.getBoundingClientRect();
    p.style.left = Math.min(r.left, window.innerWidth - 260) + 'px';
    p.style.top = (r.bottom + 8) + 'px';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3200);
  }
  if (kind === 'Drawer') {
    const d = document.createElement('div');
    d.className = 'drawer';
    d.innerHTML = `<h3 style="margin:0 0 8px">Filters</h3><p class="hint">Drawers suit filters, carts, navigation.</p>
      ${['UI/UX', 'Motion', 'AI tools', 'Dev tools'].map(t => `<label style="display:block;font-size:13px;margin:8px 0"><input type="checkbox" style="width:auto;height:auto"> ${t}</label>`).join('')}
      <button class="popup-close" data-close>Done</button>`;
    d.querySelector('[data-close]').onclick = () => d.remove();
    document.body.appendChild(d);
  }
  if (kind === 'Full-screen takeover') {
    scrim(`<div class="modal-card" style="width:min(520px,92vw)"><h3 style="margin:0 0 8px">Onboarding / checkout</h3>
      <p class="hint">Full-screen takeover earns its cost only when the whole task needs focus.</p>
      <button class="popup-close" data-close>Close</button></div>`);
  }
}
function toast(text) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = text;
  $('#toastHost').appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

/* ---------------- 8. systems ---------------- */
function buildSystems() {
  const steps = [4, 8, 16, 24, 32, 48];
  $('#spacingDemo').innerHTML = `<h3>8px scale, only</h3>
    <p class="hint">Never 13px, 17px, 22px. Tight inside a group, loose between groups.</p>
    ${steps.map(s => `<div class="sp-row"><span style="width:42px">${s}px</span>
      <div class="sp-bar" style="width:${s * 3}px"></div></div>`).join('')}
    <p class="hint" style="margin:14px 0 0" class="code">--space-1:8px; --space-2:16px; --space-3:24px; --space-4:32px;</p>`;

  // shades from one brand hex
  const base = '#3b82f6';
  const shades = [900, 700, 500, 300, 100, 50];
  const mix = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (255 - r) * amt); g = Math.round(g + (255 - g) * amt); b = Math.round(b + (255 - b) * amt);
    return `rgb(${r},${g},${b})`;
  };
  const amts = [0, .25, .45, .65, .85, .95];
  $('#colorDemo').innerHTML = `<h3>One hex → six shades</h3>
    <p class="hint">Start at 900, mix in white. Then assign by role.</p>
    <div class="shades">${shades.map((s, i) =>
      `<div style="background:${mix(base, amts[i])}">${s}</div>`).join('')}</div>
    <p class="hint" style="margin:0 0 10px">700 pressed · 500 icons · 300 borders · 100 backgrounds · 50 cards</p>
    <div class="split6030">
      <div style="flex:6;background:#c9d6e4">60 main</div>
      <div style="flex:3;background:#7dd3fc">30 second</div>
      <div style="flex:1;background:#a78bfa">10</div>
    </div>`;

  $('#darkDemo').innerHTML = `<h3>Dark mode: the two ways</h3>
    <p class="hint">Left is pure black with shadows. Right is #121417 with elevation by lighter surface.</p>
    <div class="darkcmp">
      <div class="sw2 bad-sw"><b>#000000</b><div class="lvl">level 1</div><div class="lvl">level 2</div>
        <p style="font-size:11px;color:#777;margin:8px 0 0">depth via shadow — flattens out</p></div>
      <div class="sw2 good-sw"><b style="color:#eef0f3">#121417</b><div class="lvl">level 1</div><div class="lvl">level 2</div>
        <p style="font-size:11px;color:#8b949e;margin:8px 0 0">depth via surface — stays readable</p></div>
    </div>`;
}

/* ---------------- 9. details ---------------- */
function buildDetails() {
  $('#scrollTrap').innerHTML = `<h3>Scroll traps</h3>
    <p class="hint">Three fixes: scroll only from inside · pass the swipe on at the end · show the edge.</p>
    <div class="trap fixed">
      <div class="outer"><div style="font-size:11px;color:var(--dim)">outer scroll area</div>
        <div class="inner">nested panel — <span class="code">overscroll-behavior:contain</span></div></div>
      <div class="edge"></div>
    </div>
    <p class="hint" style="margin:12px 0 0">Nested panels steal the swipe. Contained scrolling hands it back at the boundary, and the edge marker makes the affordance visible.</p>`;

  const tabs = ['Design', 'Motion', 'Colour'];
  $('#folderTabs').innerHTML = `<h3>Outward curved tabs</h3>
    <p class="hint">CSS can't curve a corner outward — four steps: radial gradient · 1px ring · soften stops by ⅕ px · <span class="code">:has()</span> squares the panel corner.</p>
    <div class="ftabs">${tabs.map((t, i) => `<div class="ft ${i === 0 ? 'on' : ''}">${t}</div>`).join('')}</div>
    <div class="fpanel tl">Selected tab joins the panel — the corner is squared off by <span class="code">:has()</span>.</div>`;
  document.querySelectorAll('#folderTabs .ft').forEach((t, i, all) => {
    t.onclick = () => all.forEach(x => x.classList.toggle('on', x === t));
  });
}

/* ---------------- boot ---------------- */
async function init() {
  buildText(); buildButtons(); buildNewButtons(); buildTabs(); buildMotion();
  buildDropdown(); buildForm(); buildPopups(); buildSystems(); buildDetails();

  // click a stage to replay its animations
  document.addEventListener('click', e => {
    const stage = e.target.closest('[data-replay]');
    if (!stage) return;
    stage.querySelectorAll('*').forEach(el => {
      const a = getComputedStyle(el).animationName;
      if (a && a !== 'none') { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }
    });
  });

  const jump = [['text', 'Text'], ['buttons', 'Buttons'], ['tabs', 'Tabs'], ['patterns', 'Patterns'],
    ['menus', 'Menus'], ['tips', 'Tips'], ['motion', 'Motion'], ['heroes', 'Heroes'],
    ['layouts', 'Layouts'], ['slop', 'AI slop'], ['apple', 'Apple'], ['network', 'Network'],
    ['components', 'Components'], ['systems', 'Systems'], ['extra', 'Details']];
  $('#jump').innerHTML = jump.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('');

  $('#dcount').textContent = document.querySelectorAll('.tile').length;
  try {
    const d = await (await fetch('/data.json', { cache: 'no-cache' })).json();
    $('#rcount').textContent = d.count || 0;
    $('#ftcount').textContent = d.count || 0;
  } catch { $('#rcount').textContent = '76'; $('#ftcount').textContent = '76'; }
}
init();
