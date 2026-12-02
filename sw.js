// অফলাইনে অ্যাপ খুলতে সাহায্য করে: ফাইল নেটওয়ার্ক থেকে আনে, না পেলে সেভ করা কপি দেয়।
// দাম (Supabase) এখানে ক্যাশ হয় না; দামের অফলাইন কপি অ্যাপ নিজেই রাখে।
var C="rx-shell-v2";
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","manifest.json","logo.png"])}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
 e.respondWith(fetch(r,{cache:"no-cache"}).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}))});
