// Workbox owns the versioned cache. Verify its exact revision keys without fetching over the network.
import { cacheNames, clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, PrecacheController, PrecacheRoute } from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';

// GitHub Pages sometimes answers a burst of requests with 429 or 503. One failed file fails the whole
// install, so retry those answers a few times with a growing pause.
const RETRY_DELAYS_MS = [500, 1500, 4000];
const controller = new PrecacheController({ plugins: [{
  async fetchDidSucceed({ request, response }) {
    for (const delay of RETRY_DELAYS_MS) {
      if (response.status !== 429 && response.status < 500) break;
      await new Promise(resolve => setTimeout(resolve, delay));
      response = await fetch(request);
    }
    return response;
  },
}] });

const files = self.__WB_MANIFEST;
controller.addToCacheList(files);
registerRoute(new PrecacheRoute(controller));
self.addEventListener('install', event => event.waitUntil(downloadMissing(event)));
self.addEventListener('activate', event => controller.activate(event));
cleanupOutdatedCaches();
clientsClaim();
registerRoute(new NavigationRoute(controller.createHandlerBoundToURL('index.html')));

async function missingFiles() {
  const cache = await caches.open(cacheNames.precache);
  const keys = new Set((await cache.keys()).map(request => request.url));
  return files.filter(file => !keys.has(controller.getCacheKeyForURL(file.url)));
}

// Workbox's own install fetches one file at a time, which takes minutes for thousands of small files.
// Fetch a few at once instead, still through its strategy so revisions and failed responses are handled the same.
const PARALLEL_DOWNLOADS = 8;
async function downloadMissing(event) {
  const queue = await missingFiles();
  const total = queue.length;
  let done = 0;
  async function downloadNext() {
    for (let file = queue.shift(); file; file = queue.shift()) {
      const request = new Request(file.url, { cache: file.revision ? 'reload' : 'default', credentials: 'same-origin' });
      const params = { cacheKey: controller.getCacheKeyForURL(file.url) };
      await Promise.all(controller.strategy.handleAll({ request, event, params }));
      reportDownload(++done, total);
    }
  }
  try { await Promise.all(Array.from({ length: PARALLEL_DOWNLOADS }, downloadNext)); }
  catch (error) { queue.length = 0; throw error; }
}

// Tell open guide windows how far the install is. Files kept from the previous version don't count.
const REPORT_GAP_MS = 200;
const progressChannel = new BroadcastChannel('install-progress');
let lastReport = 0;
function reportDownload(done, total) {
  if (done < total && Date.now() - lastReport < REPORT_GAP_MS) return;
  lastReport = Date.now();
  progressChannel.postMessage({ done, total });
}

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
  if (event.data?.type === 'CHECK_FILES' && event.ports[0]) {
    const port = event.ports[0];
    event.waitUntil(missingFiles().then(missing => port.postMessage({ total: files.length, missing: missing.length }), () => port.postMessage(null)));
  }
});
