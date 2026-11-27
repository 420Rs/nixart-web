const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const api = 'https://opq1k99m2f.apps.bot-hosting.cloud/api/storefront';
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method !== 'GET') { res.writeHead(405); return res.end(); }
  if (url.pathname === '/api/storefront') {
    try { const response = await fetch(api, { signal: AbortSignal.timeout(10000) }); res.writeHead(response.status, { 'Content-Type': 'application/json' }); return res.end(await response.text()); }
    catch (_) { res.writeHead(503); return res.end('{}'); }
  }
  const files = {
    '/': ['index.html', 'text/html; charset=utf-8'],
    '/favicon.svg': ['favicon.svg', 'image/svg+xml'],
    '/assets/shop-banners/revoice-studio.webp': ['assets/shop-banners/revoice-studio.webp', 'image/webp']
  };
  const entry = Object.hasOwn(files, url.pathname) ? files[url.pathname] : null;
  if (!entry) { res.writeHead(404); return res.end(); }
  const [file, contentType] = entry;
  const bytes = fs.readFileSync(path.join(root, file));
  const body = file === 'index.html' ? bytes.toString('utf8').replace(api, '/api/storefront') : bytes;
  res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store' });
  res.end(body);
});
server.listen(4180, '127.0.0.1', () => console.log('Local: http://127.0.0.1:4180'));
