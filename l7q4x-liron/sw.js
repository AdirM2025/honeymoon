// Pass-through worker: takes over this folder's scope from the parent worker so audio range requests and fresh files go straight to the network.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
