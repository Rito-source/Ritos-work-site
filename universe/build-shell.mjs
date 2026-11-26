import { readFile, writeFile } from 'node:fs/promises';

const files = ['planets-data.js', 'universe.js', 'orbit-scene.js'];
const sections = await Promise.all(files.map(async file => {
  const source = await readFile(new URL(file, import.meta.url), 'utf8');
  return '// ' + file + '\n' + source;
}));
await writeFile(new URL('app-shell.js', import.meta.url), sections.join('\n;\n'));
