/* BAPU offline copy. Version teamkrishna-2212. Keeps only the site's own files on the phone. */
const C = "bapu-teamkrishna-2212", FILES = ["./", "index.html", "zxing.min.js", "report-compare.js", "report-reader-text.js", "report-reader.js", "voice-clips.js", "voice-clips-list.js", "guide-text.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "preview.png"];
/* 22 Dec: fetch fresh copies (not the browser's 10-minute copy), so a new version really reaches the phone */
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  /* page: try the newest copy first, fall back to the saved one when offline */
  if (e.request.mode === "navigate") {
    /* 22 Dec: only the BAPU home page is saved for offline use, so another page (scan reader, test pages) never replaces it */
    const home = /^\/(index\.html)?$/.test(new URL(e.request.url).pathname.replace(/^.*?\/bapu/, "")) ;
    if (!home) return;
    e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put("index.html", k)); return r; }).catch(() => caches.match("index.html"))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
