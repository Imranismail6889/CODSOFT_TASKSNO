import path from 'node:path';
import { existsSync } from 'node:fs';
const localModules = path.resolve('node_modules');
const sharedModules = path.resolve('..', 'job board', 'node_modules');
const modules = existsSync(path.join(localModules, 'react')) ? localModules : sharedModules;
const aliases = existsSync(path.join(modules, 'react')) ? [
  { find: /^react$/, replacement: path.join(modules, 'react', 'index.js') },
  { find: /^react\/jsx-runtime$/, replacement: path.join(modules, 'react', 'jsx-runtime.js') },
  { find: /^react\/jsx-dev-runtime$/, replacement: path.join(modules, 'react', 'jsx-dev-runtime.js') },
  { find: /^react-dom\/client$/, replacement: path.join(modules, 'react-dom', 'client.js') }
] : [];
export default {base:'/CODSOFT_TASKSNO/e-commerce/',cacheDir:path.resolve('dist','.vite-cache'),resolve:{alias:aliases}};


