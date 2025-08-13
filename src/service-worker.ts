/// <reference types="@sveltejs/kit" />
/// <reference lib="webworker"/>

declare let self: ServiceWorkerGlobalScope;

import { build, files, version } from '$service-worker';

const CACHE = `cache-${version}`;
const ASSETS = [...build, ...files];
const STATIC_CACHE = 'dpgp-static';
const STATIC_PATHS = ['/cms/assets/'];

const shouldCache = (url) => {
  const path = new URL(url).pathname;
  return STATIC_PATHS.some((p) => path.startsWith(p));
};

self.addEventListener('install', (event) => {
  async function addFilesToCache() {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
  }
  event.waitUntil(addFilesToCache());
});

self.addEventListener('activate', (event) => {
  async function deleteOldCaches() {
    for (const key of await caches.keys()) {
      if (key !== CACHE) await caches.delete(key);
    }
  }

  event.waitUntil(deleteOldCaches());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  async function respond() {
    const request = event.request;
    const url = new URL(request.url);
    const cache = await caches.open(CACHE);

    if (ASSETS.includes(url.pathname)) {
      const cachedResponse = await cache.match(url.pathname);
      if (cachedResponse) return cachedResponse;
    } else if (shouldCache(url)) {
      return caches.open(STATIC_CACHE).then(async (staticCache) => {
        const cachedResponse = await staticCache.match(request);
        if (cachedResponse) {
          return cachedResponse;
        } else {
          return fetch(request).then((networkResponse) => {
            if (networkResponse.ok) {
              staticCache.put(request, networkResponse.clone());
            } else if (networkResponse.type !== 'opaque') {
              console.warn(
                `[SW] Request failed for ${request.url} with status ${networkResponse.status}`
              );
            }
            return networkResponse;
          });
        }
      });
    }
    try {
      const response = await fetch(request);
      const isNotExtension = url.protocol === 'http:';
      const isSuccess = response.status === 200;

      if (isNotExtension && isSuccess) {
        cache.put(request, response.clone());
      }

      return response;
    } catch {
      const cachedResponse = await cache.match(url.pathname);
      if (cachedResponse) return cachedResponse;
    }

    return new Response('Not found', { status: 404 });
  }

  event.respondWith(respond());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'UPDATE') {
    self.skipWaiting();
  }
});
