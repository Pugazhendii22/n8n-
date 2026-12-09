import { defineConfig } from 'vite';
export default defineConfig({
  build: { rollupOptions: { input: { main: 'index.html', reel: 'reel.html', demo: 'demo.html', playbook: 'playbook.html', goldmine: 'goldmine.html' } } },
  // allow the sandbox preview host (and any tunnel host) to load the built site
  preview: { host: '0.0.0.0', port: 4173, allowedHosts: true, strictPort: true },
  server:  { host: '0.0.0.0', port: 4173, allowedHosts: true }
});
