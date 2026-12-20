// Service worker: a small script the browser runs in the background.
// It saves the app's files on the phone so the scorecard opens with no signal.
// Change VERSION on every deploy so phones pick up the update, and change the two ?v= numbers in index.html to match.
const VERSION = "v38";
const CACHE = "chaingang-" + VERSION;
// app.css and app.js carry the version number, exactly as index.html asks for them, so a page and its script always match.
const V = VERSION.slice(1);
const FILES = ["./", "index.html", "app.css?v=" + V, "app.js?v=" + V, "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "fonts/montserrat-latin.woff2", "brand/powered-by-danalytics.svg", "lib/qrcode.js", "lib/jsQR.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES);
    // Optional extras made by scripts/fetch_course_assets.py: elevation profiles and aerial tiles.
    // If they aren't there yet, the app still works.
    await c.add("data/elevation.json").catch(() => {});
    await c.addAll(["aerial/course.json", "aerial/course.jpg"]).catch(() => {});
    try {
      const r = await fetch("aerial/index.json");
      if (r.ok) { const j = await r.clone().json(); await c.put("aerial/index.json", r); await c.addAll(j.tiles.map(t => "aerial/" + t + ".jpg")); }
    } catch (err) {}
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  // Delete the app-file caches from older versions. Other caches stay: "cg-aerial-tiles" holds the aerial photos
  // the app downloaded for courses you mapped, and those should survive an update.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k.startsWith("chaingang-")).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // The shared course library and the review page always go straight to the network: never answered from the saved copy
  // (data/library = the course library kept as files: the app keeps its own copy of the list for when there is no signal)
  if (url.origin === location.origin && (url.pathname.startsWith("/api/") || url.pathname.startsWith("/.netlify/") || url.pathname.endsWith("/admin.html") || url.pathname.includes("/data/library"))) return;
  if (e.request.mode === "navigate") {
    // The page itself: try the network first for the newest version, fall back to the saved copy
    // On a course the signal is often one weak bar: the network neither answers nor fails, it just hangs.
    // So if it has not answered in 2.5 seconds, open the saved copy. The fresh one is still saved for next time.
    const saved = caches.match("./");
    // The saved copy is not replaced here. A newer page needs a newer app.js and app.css, and those are saved all together
    // when the new service worker installs. Saving only the page could leave a phone with a page and no script to match.
    const net = fetch(e.request).then(r => { if (!r.ok && r.status >= 500) throw new Error("server error"); return r; });
    const slow = new Promise(done => setTimeout(() => saved.then(hit => hit && done(hit)), 2500));
    e.respondWith(Promise.race([net, slow]).catch(() => saved));
    return;
  }
  if (url.origin === location.origin || url.hostname.endsWith("fonts.gstatic.com")) {
    // Icons and fonts: use the saved copy right away, refresh it in the background
    e.respondWith(caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => { if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
