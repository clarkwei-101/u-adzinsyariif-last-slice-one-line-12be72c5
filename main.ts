import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(new URL(import.meta.url))), 'output');
const entry = 'The last slice sat cold at the box corner; nobody wanted it.';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), entry, 'utf8');

export function write(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), 'The last slice sat cold at the box corner; nobody wanted it.', 'utf8');
}
