import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(here, '../data/jobs.sqlite');
mkdirSync(dirname(dbPath), { recursive: true });
const db = new DatabaseSync(dbPath);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT, company TEXT NOT NULL, title TEXT NOT NULL,
    type TEXT NOT NULL, location TEXT NOT NULL, salary TEXT, category TEXT NOT NULL,
    description TEXT NOT NULL, tags TEXT NOT NULL DEFAULT '[]', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT, job_id INTEGER NOT NULL REFERENCES jobs(id),
    name TEXT NOT NULL, email TEXT NOT NULL, resume_name TEXT, note TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const port = Number(process.env.PORT || 3001);
const send = (res, status, data) => {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'x-content-type-options': 'nosniff', 'cache-control': 'no-store' });
  res.end(JSON.stringify(data));
};
async function readBody(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) throw new Error('Request body is too large');
  }
  return JSON.parse(raw || '{}');
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && url.pathname === '/api/health') return send(res, 200, { status: 'ok' });
  if (req.method === 'GET' && url.pathname === '/api/jobs') {
    const jobs = db.prepare('SELECT * FROM jobs ORDER BY created_at DESC').all().map(job => ({ ...job, tags: JSON.parse(job.tags) }));
    return send(res, 200, jobs);
  }
  if (req.method === 'POST' && url.pathname === '/api/jobs') {
    try {
      const data = await readBody(req);
      for (const key of ['company', 'title', 'type', 'location', 'category', 'description']) {
        if (typeof data[key] !== 'string' || !data[key].trim()) return send(res, 400, { error: `${key} is required` });
      }
      const tags = Array.isArray(data.tags) ? data.tags.filter(x => typeof x === 'string').slice(0, 20) : [];
      const result = db.prepare('INSERT INTO jobs (company,title,type,location,salary,category,description,tags) VALUES (?,?,?,?,?,?,?,?)')
        .run(data.company.trim().slice(0,120), data.title.trim().slice(0,160), data.type.slice(0,40), data.location.trim().slice(0,120), String(data.salary || '').slice(0,80), data.category.slice(0,40), data.description.trim().slice(0,5000), JSON.stringify(tags));
      return send(res, 201, { id: Number(result.lastInsertRowid) });
    } catch { return send(res, 400, { error: 'Invalid JSON request' }); }
  }
  const appMatch = url.pathname.match(/^\/api\/jobs\/(\d+)\/applications$/);
  if (req.method === 'POST' && appMatch) {
    try {
      const data = await readBody(req);
      if (!db.prepare('SELECT id FROM jobs WHERE id=?').get(Number(appMatch[1]))) return send(res, 404, { error: 'Job not found' });
      if (typeof data.name !== 'string' || !data.name.trim() || typeof data.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return send(res, 400, { error: 'A name and valid email are required' });
      const result = db.prepare('INSERT INTO applications (job_id,name,email,resume_name,note) VALUES (?,?,?,?,?)')
        .run(Number(appMatch[1]), data.name.trim().slice(0,120), data.email.trim().slice(0,254), String(data.resumeName || '').slice(0,200), String(data.note || '').slice(0,2000));
      return send(res, 201, { id: Number(result.lastInsertRowid), message: 'Application received' });
    } catch { return send(res, 400, { error: 'Invalid JSON request' }); }
  }
  send(res, 404, { error: 'Not found' });
});
server.listen(port, () => console.log(`Northstar API listening on http://localhost:${port}`));

