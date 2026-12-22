// Sayfayı "cross-origin isolated" yapar; böylece ses2.js birden çok çekirdek kullanabilir.
// Yalnızca /iklim/ altında çalışır, başka sitelere giden isteklere dokunmaz.
oninstall = () => skipWaiting();
onactivate = e => e.waitUntil(clients.claim());
onfetch = e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || (e.request.cache === "only-if-cached" && e.request.mode !== "same-origin")) return;
  e.respondWith(fetch(e.request).then(r => {
    if (!r.status || r.type === "opaque") return r;
    const h = new Headers(r.headers);
    h.set("Cross-Origin-Opener-Policy", "same-origin"); h.set("Cross-Origin-Embedder-Policy", "require-corp"); h.set("Cross-Origin-Resource-Policy", "same-origin");
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
  }));
};
