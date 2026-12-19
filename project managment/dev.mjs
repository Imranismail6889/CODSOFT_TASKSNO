import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('.', import.meta.url));
const api = spawn(process.execPath, ['server/index.js'], { cwd, stdio: 'inherit' });
const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '0.0.0.0'], { cwd, stdio: 'inherit' });
let closing = false;
function stop(code = 0) { if (closing) return; closing = true; api.kill(); vite.kill(); process.exitCode = code; }
api.on('exit', code => { if (!closing) stop(code || 1); });
vite.on('exit', code => { if (!closing) stop(code || 0); });
process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
