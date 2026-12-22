/* Build Up – Service Worker: App-Shell offline, Cache-first. Bei Änderungen VERSION erhöhen. */
var VERSION="buildup-1.4.1";
var SHELL=["./","index.html","manifest.json","css/app.css","js/data.js","js/engine.js","js/quests.js","js/mind.js","js/classes.js","js/season2.js","js/season2ui.js","js/update.js","js/feats.js","js/bossart.js","js/boss.js","js/steps.js","js/mindui.js","js/art.js","js/fx.js","js/views.js","js/app.js",
"fonts/syne-latin-700-normal.woff2","fonts/syne-latin-800-normal.woff2","fonts/archivo-latin-400-normal.woff2","fonts/archivo-latin-600-normal.woff2","fonts/archivo-latin-800-normal.woff2","fonts/space-mono-latin-700-normal.woff2","fonts/anton-latin-400-normal.woff2",
"icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(SHELL)}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("message",function(e){if(e.data==="skipWaiting")self.skipWaiting()});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;if(/version\.json$|\/addons\//.test(new URL(r.url).pathname))return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(r).then(function(res){if(res&&res.ok&&new URL(r.url).origin===location.origin){var cp=res.clone();caches.open(VERSION).then(function(c){c.put(r,cp)})}return res})
      .catch(function(){return r.mode==="navigate"?caches.match("index.html"):Response.error()})}))});
