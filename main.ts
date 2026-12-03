// Boost make.fun's newest posts on X — entry program.
//
// What it does, nothing more: it reads POSTS.json from the repository root,
// checks that it names 1 to 4 of the entrant's own X posts in the list form
// {"posts": [...]}, and copies those exact bytes to the output directory
// as POSTS.json. The house reads POSTS.json from the repository itself and
// the posts from X; nothing this program writes is scored.
//
// Validation, before any copy:
//   - the file parses as JSON and holds an object with a "posts" array
//   - the list holds 1 to 4 entries
//   - every entry is a string shaped like an X status address:
//     https://x.com/<handle>/status/<digits> (twitter.com, www. or
//     mobile. before either host, and /i/web/status/<id> also read),
//     with an optional query or fragment after it
//   - no post id appears twice, in any form of its address
//
// Paths come from import.meta.url and MAKEFUN_OUTPUT_DIR only, never from
// a relative path: the grader runs this program from another directory.
// The copy is byte-identical, so two runs write the same bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ALLOWED_HOSTS = new Set([
  "x.com",
  "www.x.com",
  "mobile.x.com",
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
]);

const STATUS_PATH = /^\/([^/]+)\/status\/(\d+)$/;
const WEB_STATUS_PATH = /^\/i\/web\/status\/(\d+)$/;
const MAX_POSTS = 4;

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Pull the numeric post id out of one list entry, or return null when the
// entry is not an X status address in a shape the house reads.
function postIdOf(entry) {
  if (typeof entry !== "string" || entry.length === 0) return null;
  let address;
  try {
    address = new URL(entry);
  } catch {
    return null;
  }
  if (address.protocol !== "https:") return null;
  if (!ALLOWED_HOSTS.has(address.hostname.toLowerCase())) return null;
  const web = WEB_STATUS_PATH.exec(address.pathname);
  if (web) return web[1];
  const plain = STATUS_PATH.exec(address.pathname);
  if (!plain) return null;
  // "/i/status/<id>" is not a user status address; the web form above
  // already covers /i/web/status/<id>.
  if (plain[1] === "i" || plain[1].length === 0) return null;
  return plain[2];
}

function main() {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(repoRoot, "POSTS.json");

  if (!existsSync(sourcePath)) fail("POSTS.json is missing from the repository root");

  let parsed;
  try {
    parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
  } catch (error) {
    fail(`POSTS.json does not parse as JSON: ${error.message}`);
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail('POSTS.json must hold an object of the form {"posts": [...]}');
  }
  if (!Array.isArray(parsed.posts)) {
    fail('POSTS.json must hold a "posts" array');
  }
  if (parsed.posts.length < 1 || parsed.posts.length > MAX_POSTS) {
    fail(`"posts" must name 1 to ${MAX_POSTS} posts, found ${parsed.posts.length}`);
  }

  const seen = new Set();
  for (const [index, entry] of parsed.posts.entries()) {
    const id = postIdOf(entry);
    if (id === null) {
      fail(`posts[${index}] is not an https X status address: ${String(entry)}`);
    }
    if (seen.has(id)) {
      fail(`posts[${index}] repeats post id ${id}`);
    }
    seen.add(id);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  copyFileSync(sourcePath, join(outDir, "POSTS.json"));

  console.log(`main.ts: copied ${parsed.posts.length} post(s) to ${join(outDir, "POSTS.json")}`);
}

main();
