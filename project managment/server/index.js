import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const db = new DatabaseSync(fileURLToPath(new URL('./projects.db', import.meta.url)));
db.exec(`CREATE TABLE IF NOT EXISTS workspace (id INTEGER PRIMARY KEY, data TEXT NOT NULL)`);
const getWorkspace = db.prepare('SELECT data FROM workspace WHERE id = 1');
const saveWorkspace = db.prepare('INSERT INTO workspace (id, data) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data');
const send = (res, status, data) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)); };
createServer(async (req, res) => {
  if (req.url === '/api/health' && req.method === 'GET') return send(res, 200, { ok: true });
  if (req.url === '/api/projects' && req.method === 'GET') return send(res, 200, JSON.parse(getWorkspace.get()?.data || '[]'));
  if (req.url === '/api/projects' && req.method === 'PUT') {
    let body = '';
    for await (const chunk of req) body += chunk;
    try {
      const projects = JSON.parse(body);
      if (!Array.isArray(projects) || projects.some(p => !p.name || !Array.isArray(p.tasks))) return send(res, 400, { error: 'Invalid projects' });
      saveWorkspace.run(JSON.stringify(projects));
      return send(res, 200, { ok: true });
    } catch { return send(res, 400, { error: 'Invalid JSON' }); }
  }
  send(res, 404, { error: 'Not found' });
}).listen(process.env.PORT || 3001, '127.0.0.1', () => console.log('Orbit API listening on http://127.0.0.1:' + (process.env.PORT || 3001)));
