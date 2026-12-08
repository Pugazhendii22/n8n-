import { marked } from 'marked';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
(async () => {
  const el = document.getElementById('pb');
  try {
    const md = await (await fetch('/playbook.md', { cache: 'no-cache' })).text();
    // turn "- [ ] " checkboxes into real checkboxes, keep the rest as markdown
    const html = marked.parse(md.replace(/^- \[ \] /gm, '- <input type="checkbox" disabled> '), { mangle: false, headerIds: false });
    el.innerHTML = html;
    // slug links (#9-anti-ai-slop-checklist) already work via headings
  } catch (e) {
    el.innerHTML = '<p class="sub">Could not load the playbook.</p>';
  }
})();
