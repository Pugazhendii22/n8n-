const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const EMOJI = { 'agent-design':'🤖','ai-tools':'🧰','llm-prompting':'✍️','ui-ux':'🎨','cybersecurity':'🔐','dev-tools':'🛠️','programming':'💻','productivity':'⚡','marketing-business':'📈','other':'🎬' };
const slug = new URLSearchParams(location.search).get('s');
const GH = /^https?:\/\/(?:www\.)?github\.com\/([^/]+)\/([^/?#]+)/i;
const handleOf = u => { const m = String(u||'').match(GH); if (m) return `${m[1]}/${m[2].replace(/\.git$/,'')}`;
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(String(u||'').trim()) ? String(u).trim() : null; };
const fmt = n => n >= 1000 ? (n/1000).toFixed(n>=10000?0:1).replace(/\.0$/,'')+'k' : String(n);

(async () => {
  const [data, metaRaw] = await Promise.all([
    fetch('/data.json', { cache: 'no-cache' }).then(r => r.json()),
    fetch('/repo-meta.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({ repos: {} }))
  ]);
  const META = metaRaw.repos || {};
  const all = data.reels || [];
  const r = all.find(x => x.slug === slug);
  if (!r) { $('#body').innerHTML = '<p class="sub">Reel not found. <a href="/">Back to library</a></p>'; return; }
  document.title = r.title + ' · Reel Library';

  const idx = all.findIndex(x => x.slug === r.slug);
  const prev = all[idx + 1], next = all[idx - 1];

  const tools = (r.tools || []).map(t => {
    const u = String(t.url || ''), h = handleOf(u), m = h ? META[h] : null;
    const status = !m ? '<span class="badge">not checked</span>'
      : m.exists ? `<span class="badge" style="color:var(--ok);border-color:rgba(110,231,168,.3)">✓ verified${m.stars!=null?` · ★ ${fmt(m.stars)}`:''}</span>`
      : `<span class="badge" style="color:var(--bad);border-color:rgba(252,165,165,.3)" title="${esc(m.reason||'')}">✗ ${esc(m.reason||'link broken')}</span>`;
    return `<tr>
      <td>${/^https?:/i.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t.name)}</a>` : esc(t.name)}</td>
      <td><span class="badge">${esc(t.type || '—')}</span></td>
      <td>${status}</td>
      <td class="dim">${esc(t.why || '')}</td>
    </tr>`;
  }).join('');

  const inv = (r.html || '');

  $('#body').innerHTML = `
    <div class="meta" style="margin-top:20px">
      <span class="badge cat">${EMOJI[r.category]||'🎬'} ${esc(r.category)}</span>
      ${r.author ? `<span class="badge">@${esc(r.author)}</span>` : ''}
      ${r.duration ? `<span class="badge">${Math.round(r.duration)}s</span>` : ''}
      ${r.date ? `<span class="badge">${esc(String(r.date).slice(0,10))}</span>` : ''}
      ${r.language ? `<span class="badge">${esc(r.language)}</span>` : ''}
      ${r.confidence != null ? `<span class="badge">${Math.round(r.confidence*100)}% confidence</span>` : ''}
    </div>
    <h1>${esc(r.title)}</h1>
    ${r.summary ? `<p class="summary">${esc(r.summary)}</p>` : ''}
    ${(r.key_points||[]).length ? `<h2>Key points</h2><ul class="kp">${r.key_points.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>` : ''}
    ${r.tip ? `<div class="tip"><b>Try this</b>${esc(r.tip)}</div>` : ''}
    ${tools ? `<h2>Tools / repos mentioned</h2>
      <div style="overflow-x:auto"><table class="tbl">
        <thead><tr><th>Name</th><th>Type</th><th>Link health</th><th>Why it matters</th></tr></thead>
        <tbody>${tools}</tbody></table></div>` : ''}
    ${(r.tags||[]).length ? `<div class="tags" style="margin-top:24px">${r.tags.map(t=>`<span class="tag">#${esc(t)}</span>`).join('')}</div>` : ''}
    ${inv ? `<hr>${inv}` : ''}
    <div class="pager">
      ${prev ? `<a class="go" href="/reel.html?s=${encodeURIComponent(prev.slug)}">← ${esc(prev.title.slice(0,42))}</a>` : '<span></span>'}
      ${next ? `<a class="go" href="/reel.html?s=${encodeURIComponent(next.slug)}">${esc(next.title.slice(0,42))} →</a>` : '<span></span>'}
    </div>
    ${r.source_url ? `<p style="margin-top:22px"><a class="go" href="${esc(r.source_url)}" target="_blank" rel="noopener">Open the original reel ↗</a></p>` : ''}`;
})();
