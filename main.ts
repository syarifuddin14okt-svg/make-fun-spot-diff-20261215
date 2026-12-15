// Twinlight Atelier — make.fun entry hand-in program (Node 22+, standard library only).
//
// The game is the static site in game/ (a single self-contained index.html: five
// code-painted spot-the-difference scenes, no assets, no network). This program
// copies game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with buildDossier from the vendored make.fun library.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate our own deliverables before copying anything, so a local run fails
// loudly with a readable reason instead of producing a refused dossier.
function fail(message: string): never {
  console.error(`twinlight-atelier: ${message}`);
  process.exit(1);
}

const indexHtml = join(here, 'game', 'index.html');
if (!existsSync(indexHtml) || !statSync(indexHtml).isFile()) {
  fail('game/index.html is missing');
}
if (statSync(indexHtml).size > 1024 * 1024) {
  fail('game/index.html is over the 1 MiB cap');
}

const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name)).sort()
  : [];
if (shots.length < 3 || shots.length > 4) {
  fail(`screenshots/ must hold 3 or 4 PNG/JPEG screenshots, found ${shots.length}`);
}
for (const name of shots) {
  const size = statSync(join(shotsDir, name)).size;
  if (size > 262144) fail(`screenshots/${name} is ${size} bytes, over the 256 KiB cap`);
  if (size === 0) fail(`screenshots/${name} is empty`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's caps, as in the kit starter: text_max_bytes shapes the dossier
// bytes; the rest refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(
    `twinlight-atelier: copied game/ + ${shots.length} screenshots to ${out}, ` +
      `wrote dossier.json (${Buffer.byteLength(dossier)} bytes)`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`twinlight-atelier: dossier refused: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
