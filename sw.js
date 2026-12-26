/* Keeps what was played, so that the game opens again quickly, and also without internet or while the host sleeps. Nothing about the player is kept here: only the page and its files. src/offline.ts starts it.
   The page is asked for first and the kept one is the second choice. Files whose address changes with their content are taken from here when they are here. Everything else (rooms with friends, voices, saves) goes past it. */
const PAGE = 'filsim-page', FILES = 'filsim-files', WAIT = 6000;
/** The folder the game is served from: / on its own server, /filsim/ or the like on a page of GitHub. */
const HOME = new URL('./', self.location.href).pathname;
const forGood = u => u.pathname.startsWith(HOME + 'assets/') && (/^\?v=[\w-]{8}$/.test(u.search) || /-[\w-]{8}\.(js|css|woff2)$/.test(u.pathname));
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

/** Throws out the files that this page does not know: they are from another build. What the page names is in it, with its mark; the parts of the program change together with the main one. */
async function tidy(was, now) {
  const main = t => /assets\/index-[\w-]{8}\.js/.exec(t)?.[0], c = await caches.open(FILES), same = was && main(was) === main(now), mark = u => u.searchParams.get('v');
  for (const r of await c.keys()) { const u = new URL(r.url), m = mark(u); if (m ? !now.includes(`"${m}"`) : !same && !now.includes(u.pathname.slice(HOME.length))) await c.delete(r); }
}
async function keepPage(r) {
  const c = await caches.open(PAGE), old = await c.match(HOME), was = old ? await old.text() : '', now = await r.clone().text(); if (was === now) return;
  await c.put(HOME, r); await tidy(was, now);
}
async function page(e) {
  let late = false;   // the kept page is open by then, and needs its files: the new one is taken the next time
  const asked = fetch(e.request).then(r => { if (!r.ok) throw r; if (!late) e.waitUntil(keepPage(r.clone()).catch(() => {})); return r; }), kept = await (await caches.open(PAGE)).match(HOME);
  if (!kept) return asked.catch(x => { if (x instanceof Response) return x; throw x; });
  return Promise.race([asked, new Promise(res => setTimeout(() => { late = true; res(kept); }, WAIT))]).catch(() => kept);
}
async function file(e) {
  const c = await caches.open(FILES), hit = await c.match(e.request.url); if (hit) return hit;
  const r = await fetch(e.request); if (r.status === 200) { const copy = r.clone(); e.waitUntil(c.put(e.request.url, copy).catch(() => {})); } return r;
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') { if (u.pathname === HOME || u.pathname === HOME + 'index.html') e.respondWith(page(e)); }
  else if (forGood(u) && !e.request.headers.has('range')) e.respondWith(file(e));
});
/** What the page had fetched before this was there. The browser still has it, so this costs no traffic. */
self.addEventListener('message', e => {
  if (!Array.isArray(e.data?.files) || new URL(e.source?.url ?? 'x:').origin !== self.location.origin) return;
  e.waitUntil((async () => {
    const c = await caches.open(FILES), r = await fetch(HOME, { cache: 'no-cache' }).catch(() => null); if (r?.ok) await keepPage(r).catch(() => {});
    for (const x of e.data.files.slice(0, 2000)) try { const u = new URL(x); if (u.origin !== self.location.origin || !forGood(u) || (await c.match(u.href))) continue; const f = await fetch(u.href, { cache: 'force-cache' }); if (f.status === 200) await c.put(u.href, f); } catch { /* it is fetched again when it is needed */ }
  })());
});
