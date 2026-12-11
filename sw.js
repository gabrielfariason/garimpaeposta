// Service worker simples: guarda a casca do app para abrir rápido (os dados vêm sempre da rede)
const CACHE = "garimpa-v21";
const CASCA = ["/app/", "/app.js", "/estilo.css", "/icones/g.svg", "/icones/icone-192.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CASCA)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((k) => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});

// Avisos no celular (no máximo 4 por dia; quem decide é o servidor)
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { corpo: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.titulo || "Garimpa e Posta", {
    body: d.corpo || "Tem oferta nova muito boa pra você.",
    icon: "/icones/icone-192.png",
    badge: "/icones/icone-192.png",
    image: d.imagem,
    tag: d.tag || "garimpa",
    data: { url: d.url || "/app/#hoje" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  let alvo = new URL(e.notification.data?.url || "/app/#hoje", self.registration.scope);
  if (!alvo.pathname.startsWith("/app")) alvo = new URL("/app/" + alvo.search + alvo.hash, self.registration.scope);
  alvo = alvo.href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((lista) => {
    for (const c of lista) if (c.url.startsWith(self.registration.scope)) { c.navigate(alvo); return c.focus(); }
    return self.clients.openWindow(alvo);
  }));
});
