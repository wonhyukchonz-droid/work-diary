var V="wd22-1",F=["./","index.html","app.js","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return /^wd\d*-\d+$/.test(x)&&x!==V;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
// newest version first, saved copy when offline
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok){var k=r.clone();caches.open(V).then(function(c){c.put(e.request,k);});}return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match("index.html");});}));});
self.addEventListener("push",function(e){
  e.waitUntil(caches.open("wd-state").then(function(c){return c.match("lang");}).then(function(r){return r?r.text():"TH";}).catch(function(){return"TH";}).then(function(l){
    var h=(new Date().getUTCHours()+7)%24,am=h<15,x=l==="EN"?["Work Diary",am?"Time for your lunch check-in. Tap to start.":"Time for your end-of-work check-in. Tap to start."]:l==="KO"?["업무 다이어리",am?"점심 설문 시간입니다. 눌러서 시작하세요":"퇴근 무렵 설문 시간입니다. 눌러서 시작하세요"]:["บันทึกการทำงาน",am?"ถึงเวลาตอบช่วงพักเที่ยง แตะเพื่อเริ่ม":"ถึงเวลาตอบก่อนเลิกงาน แตะเพื่อเริ่ม"];
    return self.registration.showNotification(x[0],{body:x[1],icon:"icon-192.png",badge:"badge-96.png",tag:"diary",renotify:true,requireInteraction:true,vibrate:[200,100,200]});}));});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(w){for(var i=0;i<w.length;i++)if("focus"in w[i])return w[i].focus();return self.clients.openWindow("./");}));});
