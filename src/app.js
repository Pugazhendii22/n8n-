// Reads /data.json (generated at build time from content/reels/*.md) and renders the library.
const $ = s => document.querySelector(s);
let ALL = [];

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const EMOJI = {
  'agent-design': '🤖', 'ai-tools': '🧰', 'llm-prompting': '✍️', 'ui-ux': '🎨',
  'cybersecurity': '🔐', 'dev-tools': '🛠️', 'programming': '💻', 'productivity': '⚡',
  'marketing-business': '📈', 'other': '🎬'
};
const state = { q: '', cat: '', sort: 'new' };

function haystack(r) {
  if (r._hay) return r._hay;
  r._hay = [r.title, r.summary, (r.tags || []).join(' '), (r.tools || []).map(t => t.name + ' ' + (t.why || '')).join(' '),
            (r.repos || []).map(x => x.url).join(' '), r.author, r.category, r.tip, (r.html || '').replace(/<[^>]+>/g, ' ')]
            .join(' ').toLowerCase();
  return r._hay;
}

function card(r) {
  const tools = (r.tools || []).slice(0, 6).map(t => {
    const url = String(t.url || '');
    const repo = (r.repos || []).find(x => String(x.url).toLowerCase().replace(/\/+$/, '') === url.toLowerCase().replace(/\/+$/, ''));
    let badge = '';
    if (repo) badge = repo.exists
      ? `<span class="verified">✅ ${repo.stars != null ? '★' + repo.stars : 'verified'}</span>`
      : `<span class="notfound">❓ not found</span>`;
    const name = /^https?:\/\//i.test(url)
      ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(t.name)}</a>`
      : esc(t.name);
    return `<div class="tool">• <span>${name}${t.type ? ` <span class="typ">${esc(t.type)}</span>` : ''}${badge ? ' ' + badge : ''}</span></div>`;
  }).join('');

  const kp = (r.key_points || []).length
    ? `<ul class="kp">${r.key_points.slice(0, 3).map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : '';

  return `<article class="card">
    <div class="meta">
      <span class="badge cat">${EMOJI[r.category] || '🎬'} ${esc(r.category || 'other')}</span>
      ${r.author ? `<span class="badge">@${esc(r.author)}</span>` : ''}
      ${r.duration ? `<span class="badge">${Math.round(r.duration)}s</span>` : ''}
      ${r.date ? `<span>${esc(String(r.date).slice(0, 10))}</span>` : ''}
    </div>
    <h2>${esc(r.title)}</h2>
    <p class="summary">${esc(r.summary)}</p>
    ${kp}
    ${tools ? `<div class="tools">${tools}</div>` : ''}
    ${r.tip ? `<div class="tip">💡 ${esc(r.tip)}</div>` : ''}
    ${(r.tags || []).length ? `<div class="tags">${r.tags.slice(0, 8).map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div>` : ''}
    <footer>
      ${r.source_url ? `<a href="${esc(r.source_url)}" target="_blank" rel="noopener">Open reel ↗</a>` : '<span></span>'}
      <a href="/reel.html?s=${encodeURIComponent(r.slug)}">Details</a>
    </footer>
  </article>`;
}

function render() {
  const q = state.q.trim().toLowerCase();
  let list = ALL.filter(r => (!state.cat || r.category === state.cat) && (!q || haystack(r).includes(q)));
  if (state.sort === 'new') list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (state.sort === 'old') list.sort((a, b) => String(a.date).localeCompare(String(b.date)));
  if (state.sort === 'az') list.sort((a, b) => String(a.title).localeCompare(String(b.title)));
  $('#grid').innerHTML = list.map(card).join('');
  $('#empty').hidden = list.length > 0;
  $('#count').textContent = ALL.length;
}

function chips(counts) {
  $('#chips').innerHTML = Object.entries(counts).sort((a, b) => b[1] - a[1])
    .map(([c, n]) => `<span class="chip ${state.cat === c ? 'on' : ''}" data-cat="${esc(c)}">${EMOJI[c] || '🎬'} ${esc(c)} · ${n}</span>`)
    .join('');
  $('#chips').querySelectorAll('.chip').forEach(el => el.onclick = () => {
    state.cat = state.cat === el.dataset.cat ? '' : el.dataset.cat;
    $('#cat').value = state.cat; chips(counts); render();
  });
}

async function init() {
  let data = { reels: [] };
  if (window.__DATA__) {
    data = window.__DATA__;                       // offline/preview build with data inlined
  } else {
    try { data = await (await fetch('/data.json', { cache: 'no-cache' })).json(); } catch (e) { console.error(e); }
  }
  ALL = data.reels || [];
  const counts = ALL.reduce((m, r) => (m[r.category] = (m[r.category] || 0) + 1, m), {});
  $('#cat').innerHTML = '<option value="">All categories</option>' +
    Object.keys(counts).sort().map(c => `<option value="${esc(c)}">${esc(c)} (${counts[c]})</option>`).join('');
  chips(counts); render();

  $('#q').addEventListener('input', e => { state.q = e.target.value; render(); });
  $('#cat').addEventListener('change', e => { state.cat = e.target.value; chips(counts); render(); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; render(); });
}
init();
