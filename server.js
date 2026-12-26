// Alberto Watches server (Node.js, no packages needed). Run: node server.js
// It serves the website and saves users, logins, orders and messages in source/data/*.json
const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = 3000;
const ROOT = __dirname;
const DATA = path.join(ROOT, 'source', 'data');

// localStorage key -> file name, and what makes one record unique
const STORES = {
  alberto_users: ['users.json', (r) => r.email],
  alberto_logins: ['logins.json', (r) => r.email + r.time],
  alberto_orders: ['orders.json', (r) => r.id],
  alberto_messages: ['messages.json', (r) => r.id],
};
const PRIVATE = Object.values(STORES).map((s) => s[0]);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.xml': 'application/xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' };

const read = (file) => {
  const full = path.join(DATA, file);
  if (!fs.existsSync(full)) return [];
  return JSON.parse(fs.readFileSync(full, 'utf8') || '[]');
};

// Add new records to the file. Old records are never removed, so clearing the browser loses nothing.
function merge(key, records) {
  const [file, idOf] = STORES[key];
  const all = new Map(read(file).map((r) => [idOf(r), r]));
  records.forEach((r) => { if (r && !all.has(idOf(r))) all.set(idOf(r), r); });
  const list = [...all.values()];
  fs.writeFileSync(path.join(DATA, file), JSON.stringify(list, null, 2));
  return list;
}

http.createServer((req, res) => {
  const reply = (code, body, type = 'text/plain') => {
    res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body);
  };
  // only answer requests made to this computer
  if (!/^(localhost|127\.0\.0\.1):/.test(req.headers.host || '')) return reply(403, 'Forbidden');

  if (req.method === 'POST' && req.url === '/api/sync') {
    if (req.headers['content-type'] !== 'application/json') return reply(415, 'JSON only');
    let body = '';
    req.on('data', (chunk) => { body += chunk; if (body.length > 2e6) req.destroy(); });
    req.on('end', () => {
      try {
        const { key, records } = JSON.parse(body);
        if (!STORES[key] || !Array.isArray(records)) return reply(400, 'Bad request');
        reply(200, JSON.stringify(merge(key, records)), 'application/json');
      } catch (error) {
        console.error(error.message);
        reply(500, 'Could not save');
      }
    });
    return;
  }

  let file;
  try { file = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); } catch (e) { return reply(400, 'Bad request'); }
  if (file === path.join(ROOT, path.sep) || file === ROOT) file = path.join(ROOT, 'index.html');
  if (!file.startsWith(ROOT + path.sep) || PRIVATE.includes(path.basename(file).toLowerCase())) return reply(403, 'Forbidden');
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) return reply(404, 'Not found');
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Content-Length': stat.size });
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Website: http://localhost:${PORT}\nAdmin:   http://localhost:${PORT}/admin.html`));
