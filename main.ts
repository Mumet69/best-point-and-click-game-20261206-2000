// The Keeper's Last Light — entry program (Node 22, standard library only).
// Copies game/ and screenshots/ from this repository to the output directory
// and writes /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Deterministic: the same repository always writes the same bytes.

import { buildDossier } from './vendor/makefun-game.ts';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function listEntries(dir: string): string[] {
  const names = readdirSync(dir).sort();
  const entries: string[] = [];
  for (const name of names) {
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      entries.push(...listEntries(path).map((child) => join(name, child)));
    } else if (stat.isFile()) {
      entries.push(name);
    }
  }
  return entries;
}

function copyTree(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  for (const entry of listEntries(sourceDir)) {
    const source = join(sourceDir, entry);
    const target = join(targetDir, entry);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(source, target);
  }
}

function main(): void {
  const gameDir = join(REPO_ROOT, 'game');
  const shotsDir = join(REPO_ROOT, 'screenshots');
  if (!existsSync(gameDir)) throw new Error('game/ is missing from the repository');
  if (!existsSync(shotsDir)) throw new Error('screenshots/ is missing from the repository');
  if (!existsSync(join(gameDir, 'index.html'))) {
    throw new Error('game/index.html is missing from the repository');
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyTree(gameDir, join(OUTPUT_DIR, 'game'));
  copyTree(shotsDir, join(OUTPUT_DIR, 'screenshots'));

  const dossier = buildDossier(OUTPUT_DIR, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  if (dossier.length === 0) throw new Error('buildDossier wrote an empty dossier');
  writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier);

  const gameFiles = listEntries(gameDir).length;
  const shotFiles = listEntries(shotsDir).length;
  console.log(
    `The Keeper's Last Light: ${gameFiles} game files, ${shotFiles} screenshots, ` +
      `dossier ${dossier.length} bytes -> ${OUTPUT_DIR}`,
  );
}

main();
