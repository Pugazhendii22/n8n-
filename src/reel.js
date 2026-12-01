const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const EMOJI = { 'agent-design':'🤖','ai-tools':'🧰','llm-prompting':'✍️','ui-ux':'🎨','cybersecurity':'🔐','dev-tools':'🛠️','programming':'💻','productivity':'⚡','marketing-business':'📈','other':'🎬' };
const slug = new URLSearchParams(location.search).get('s');
(async () => {
  const data = await (await fetch('/data.json', { cache: 'no-cache' })).json();
  const r = (data.reels || []).find(x => x.slug === slug);
  if (!r) { $('#body').innerHTML = '<p class="sub">Reel not found. <a href="/">Back to library</a></p>'; return; }
  document.title = r.title + ' · Reel Library';
  const repos = (r.repos || []).filter(x => x.exists);
  $('#body').innerHTML = `
    <div class="meta" style="margin-top:18px">
      <span class="badge cat">${EMOJI[r.category]||'🎬'} ${esc(r.category)}</span>
      ${r.author ? `<span class="badge">@${esc(r.author)}</span>` : ''}
      ${r.duration ? `<span class="badge">${Math.round(r.duration)}s</span>` : ''}
      ${r.date ? `<span class="badge">${esc(String(r.date).slice(0,10))}</span>` : ''}
      ${r.language ? `<span class="badge">${esc(r.language)}</span>` : ''}
    </div>
    <h1>${esc(r.title)}</h1>
    ${r.summary ? `<p class="summary">${esc(r.summary)}</p>` : ''}
    ${(r.key_points || []).length ? `<h2>Key points</h2><ul class="kp">${r.key_points.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
    ${(r.tools || []).length ? `<h2>Tools / repos mentioned</h2><table><tr><th>Name</th><th>Type</th><th>Link</th></tr>
      ${r.tools.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.type || '')}</td><td>${/^https?:/i.test(t.url||'') ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">open</a>` : '—'}</td></tr>`).join('')}
    </table>` : ''}
    ${repos.length ? `<h2>Verified on GitHub</h2><ul>${repos.map(x => `<li><a href="${esc(x.html_url || x.url)}" target="_blank" rel="noopener">${esc(x.url)}</a>${x.stars != null ? ` · ★ ${x.stars}` : ''}</li>`).join('')}</ul>` : ''}
    ${r.tip ? `<h2>Try this</h2><div class="tip">💡 ${esc(r.tip)}</div>` : ''}
    ${(r.tags || []).length ? `<div class="tags" style="margin-top:22px">${r.tags.map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div>` : ''}
    ${r.html ? `<hr>${r.html}` : ''}
    ${r.source_url ? `<hr><p><a href="${esc(r.source_url)}" target="_blank" rel="noopener">Open the original reel ↗</a></p>` : ''}`;
})();
