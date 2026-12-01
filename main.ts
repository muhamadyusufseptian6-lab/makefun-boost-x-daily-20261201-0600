// Boost-X daily 1 Dec — entry program (Node 22, standard library only).
//
// The entry is the four X posts themselves: each one quotes a different
// @makefunai post from this bounty's pool, carries make.fun / @makefunai and
// our play code in its own words, and was posted from @budipetirr inside the
// bounty's window. This program does the one mechanical job the bounty asks
// of it: it copies POSTS.json (the list of those four posts' addresses) from
// the repository root into the output directory, and exits 0. The house
// reads POSTS.json from the repository and the posts' reposts, quotes and
// likes from X through FxTwitter; nothing this program writes is scored.
//
// Run it locally the way the kit describes:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It must finish with exit code 0 and write the same bytes on every run:
// the copy is byte-for-byte, so two runs of this program always agree.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`could not copy POSTS.json from ${source}: ${(err as Error).message}`);
  process.exit(1);
}
