// Reads /data.json (built from content/reels/*.md) + /repo-meta.json (Agent Reach verified)
// and renders the library. UI rules come from the reels themselves — see style.css header.
const $ = s => document.querySelector(s);
let ALL = [];
let REPO_META = {};

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const EMOJI = {
  'agent-design': '🤖', 'ai-tools': '🧰', 'llm-prompting': '✍️', 'ui-ux': '🎨',
  'cybersecurity': '🔐', 'dev-tools': '🛠️', 'programming': '💻', 'productivity': '⚡',
  'marketing-business': '📈', 'other': '🎬'
};
const state = { q: '', cat: '', sort: 'new' };

/* ---------- repo handle helpers ---------- */
const GH = /^https?:\/\/(?:www\.)?github\.com\/([^/]+)\/([^/?#]+)/i;
function handleOf(url) {
  const u = String(url || '').trim();
  if (!u) return null;
  const m = u.match(GH);
  if (m) return `${m[1]}/${m[2].replace(/\.git$/, '')}`;
  if (/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(u)) return u;
  return null;
}
function metaFor(url) {
  const h = handleOf(url);
  if (!h) return null;
  return REPO_META[h] || null;
}
const fmtStars = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n);

function haystack(r) {
  if (r._hay) return r._hay;
  r._hay = [r.title, r.summary, (r.tags || []).join(' '), (r.tools || []).map(t => t.name + ' ' + (t.why || '')).join(' '),
            r.author, r.category, r.tip, (r.key_points || []).join(' '), (r.html || '').replace(/<[^>]+>/g, ' ')]
            .join(' ').toLowerCase();
  return r._hay;
}

/* ---------- one tool row ---------- */
function toolRow(t) {
  const url = String(t.url || '');
  const meta = metaFor(url);
  const isLink = /^https?:/i.test(url);
  const cls = meta ? (meta.exists ? 'ok' : 'bad') : '';
  let badge = '';
  if (meta && meta.exists && meta.stars != null) badge = `<span class="stars">★ ${fmtStars(meta.stars)}</span>`;
  else if (meta && !meta.exists) badge = `<span class="bad-lbl" title="${esc(meta.reason || 'link did not resolve')}">link broken</span>`;
  const name = isLink
    ? `<a class="nm" href="${esc(url)}" target="_blank" rel="noopener">${esc(t.name)}</a>`
    : `<span class="nm">${esc(t.name)}</span>`;
  return `<div class="tool ${cls}"><span class="dot"></span><span>${name}${badge ? ' ' + badge : ''}${
    t.why ? ` <span class="why">— ${esc(t.why)}</span>` : ''}</span></div>`;
}

function card(r, i) {
  const tools = r.tools || [];
  const shown = tools.slice(0, 5);
  const more = tools.length - shown.length;
  const kp = (r.key_points || []).slice(0, 3);
  const verified = tools.filter(t => metaFor(t.url)?.exists).length;
  const broken = tools.filter(t => metaFor(t.url) && !metaFor(t.url).exists).length;

  return `<article class="card" style="animation-delay:${Math.min(i * 28, 320)}ms">
    <div class="meta">
      <span class="badge cat">${EMOJI[r.category] || '🎬'} ${esc(r.category || 'other')}</span>
      ${r.author ? `<span class="badge">@${esc(r.author)}</span>` : ''}
      ${r.duration ? `<span class="badge">${Math.round(r.duration)}s</span>` : ''}
      <span>${esc(String(r.date).slice(0, 10))}</span>
    </div>
    <h2><a href="/reel.html?s=${encodeURIComponent(r.slug)}">${esc(r.title)}</a></h2>
    ${r.summary ? `<p class="summary">${esc(r.summary)}</p>` : ''}
    ${kp.length ? `<ul class="kp">${kp.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
    ${tools.length ? `<div class="tools">
      <div class="h">${tools.length} tool${tools.length === 1 ? '' : 's'}${verified ? ` · ${verified} verified` : ''}${broken ? ` · ${broken} broken` : ''}</div>
      ${shown.map(toolRow).join('')}
      ${more > 0 ? `<div class="tool"><span class="dot" style="opacity:0"></span><span class="why">+ ${more} more on the detail page</span></div>` : ''}
    </div>` : ''}
    ${r.tip ? `<div class="tip"><b>Try this</b>${esc(r.tip)}</div>` : ''}
    ${(r.tags || []).length ? `<div class="tags">${r.tags.slice(0, 6).map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div>` : ''}
    <footer>
      <div class="links">
        ${r.source_url ? `<a class="go" href="${esc(r.source_url)}" target="_blank" rel="noopener">Reel ↗</a>` : ''}
        <a class="go" href="/reel.html?s=${encodeURIComponent(r.slug)}">Details <span class="arrow">→</span></a>
      </div>
      ${r.confidence != null ? `<span class="badge" title="extraction confidence">${Math.round(r.confidence * 100)}%</span>` : ''}
    </footer>
  </article>`;
}

function skeletons(n = 6) {
  return Array.from({ length: n }, () => `<div class="sk">
    <div class="b t"></div><div class="b s"></div><div class="b"></div><div class="b x"></div></div>`).join('');
}

function render() {
  const q = state.q.trim().toLowerCase();
  let list = ALL.filter(r => (!state.cat || r.category === state.cat) && (!q || haystack(r).includes(q)));
  if (state.sort === 'new') list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (state.sort === 'old') list.sort((a, b) => String(a.date).localeCompare(String(b.date)));
  if (state.sort === 'az') list.sort((a, b) => String(a.title).localeCompare(String(b.title)));
  if (state.sort === 'tools') list.sort((a, b) => (b.tools || []).length - (a.tools || []).length);
  $('#grid').innerHTML = list.map(card).join('');
  $('#empty').hidden = list.length > 0;
  const res = $('#resultnote');
  if (res) res.textContent = q || state.cat ? `${list.length} of ${ALL.length}` : '';
}

function chips(counts) {
  $('#chips').innerHTML = Object.entries(counts).sort((a, b) => b[1] - a[1])
    .map(([c, n]) => `<span class="chip ${state.cat === c ? 'on' : ''}" data-cat="${esc(c)}" role="button" tabindex="0">
      ${EMOJI[c] || '🎬'} ${esc(c)} <span class="c">${n}</span></span>`).join('');
  $('#chips').querySelectorAll('.chip').forEach(el => {
    const go = () => { state.cat = state.cat === el.dataset.cat ? '' : el.dataset.cat; $('#cat').value = state.cat; chips(counts); render(); };
    el.onclick = go;
    el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  });
}

function stats() {
  const tools = ALL.reduce((n, r) => n + (r.tools || []).length, 0);
  const handles = new Set();
  ALL.forEach(r => (r.tools || []).forEach(t => { const h = handleOf(t.url); if (h) handles.add(h); }));
  let verified = 0, broken = 0;
  handles.forEach(h => { const m = REPO_META[h]; if (m) m.exists ? verified++ : broken++; });
  $('#count').textContent = ALL.length;
  $('#toolcount').textContent = tools;
  $('#repocount').textContent = verified;
  $('#stats').innerHTML = [
    [ALL.length, 'reels'],
    [tools, 'tools found'],
    [verified, 'repos verified'],
    [broken, 'broken links'],
    [new Set(ALL.map(r => r.category)).size, 'categories']
  ].map(([n, l]) => `<div class="stat"><div class="n">${n}</div><div class="l">${l}</div></div>`).join('');
}

/* ---------- keyboard: "/" focus, command menu, Esc ---------- */
function keys() {
  const cmdk = $('#cmdk'), q = $('#cmdkq');
  const open = () => { cmdk.classList.add('on'); q.value = ''; setTimeout(() => q.focus(), 10); };
  const close = () => cmdk.classList.remove('on');
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== $('#q') && !cmdk.classList.contains('on')) {
      e.preventDefault(); $('#q').focus(); $('#q').select();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmdk.classList.contains('on') ? close() : open(); }
    if (e.key === 'Escape' && cmdk.classList.contains('on')) close();
  });
  cmdk.addEventListener('click', e => { if (e.target === cmdk) close(); });
  q.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const t = ALL.find(r => haystack(r).includes(q.value.toLowerCase()));
    if (t) location.href = '/reel.html?s=' + encodeURIComponent(t.slug);
  });
}

async function init() {
  $('#grid').innerHTML = skeletons();
  let data = { reels: [] };
  if (window.__DATA__) {
    data = window.__DATA__;
    REPO_META = window.__REPO_META__ || {};
  } else {
    try { data = await (await fetch('/data.json', { cache: 'no-cache' })).json(); } catch (e) { console.error(e); }
    try { const m = await (await fetch('/repo-meta.json', { cache: 'no-cache' })).json(); REPO_META = m.repos || {}; } catch (e) { REPO_META = {}; }
  }
  ALL = data.reels || [];
  const counts = ALL.reduce((m, r) => (m[r.category] = (m[r.category] || 0) + 1, m), {});
  $('#cat').innerHTML = '<option value="">All categories</option>' +
    Object.keys(counts).sort().map(c => `<option value="${esc(c)}">${EMOJI[c] || '🎬'} ${esc(c)} (${counts[c]})</option>`).join('');
  stats(); chips(counts); render(); keys();

  $('#q').addEventListener('input', e => { state.q = e.target.value; render(); });
  $('#cat').addEventListener('change', e => { state.cat = e.target.value; chips(counts); render(); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; render(); });

  // pointer-following glow (Fitts's law: the whole card is the target)
  document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('.card');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
  }, { passive: true });
}
init();
