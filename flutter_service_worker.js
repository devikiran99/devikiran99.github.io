'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "799ec0970afc516c69c58d10014f0a70",
"assets/AssetManifest.bin.json": "574a5052a15caac1460646d736ca537c",
"assets/assets/files/Devikiran_Shetty_PN.pdf": "6b9eccc23d1b8017d3fd9de652d597b3",
"assets/assets/images/certificates/android_testing_certificate.png": "55d0b63a8d2a05ddb050e93646554dd3",
"assets/assets/images/certificates/ci_cd_pipeline_certificate.png": "9d12bfbb3a4a4330661587fd62a3247b",
"assets/assets/images/certificates/docker_certificate.png": "a45b24f4751b719c3fc52a6f66be4f34",
"assets/assets/images/certificates/flutter_development_certificate.png": "e66ef69373d25d0a47cf14c7736f3667",
"assets/assets/images/certificates/jetpack_compose_certificate.png": "18823e5a4edde40a453423152edc4e6c",
"assets/assets/images/institution/kseb_logo.jpg": "b82fb7eff294a00f16eef33c8a7f1bf1",
"assets/assets/images/institution/nmamit_nitte_logo.png": "1fc09d664e091e54467ed57ff7868281",
"assets/assets/images/institution/vc_puttur_logo.png": "90ebfd5943493e16cb07e0acd0d0e086",
"assets/assets/images/skills/aws.svg": "5594e8bc885617ae889a5de38d26203b",
"assets/assets/images/skills/c.svg": "7984f1f99e00b58e6402c5624e1dc298",
"assets/assets/images/skills/ci_cd_pipe_line.svg": "82cca0b341f48a041ff1f07f996a96bb",
"assets/assets/images/skills/dart.svg": "efd3ef176e2b9fcb29fa7ae1d71b2288",
"assets/assets/images/skills/firebase.svg": "e49de29322e84ba9bef16c93af22891d",
"assets/assets/images/skills/flutter.svg": "5ff1722cbed36fdb869cba0c95788d42",
"assets/assets/images/skills/git.svg": "eb5bed3baa1a15e2151416578c554719",
"assets/assets/images/skills/github.svg": "33869f0f4a1df74a27332301cf6fef88",
"assets/assets/images/skills/gitlab.svg": "0db0ec712c3ee797ffc11677b91b246c",
"assets/assets/images/skills/google_play_console.svg": "c0f1c7108573e773eba21fb5a9dfe628",
"assets/assets/images/skills/java.svg": "9c20efb28a4b24b9b4e65514be13f296",
"assets/assets/images/skills/jetpack_compose.svg": "ad7e5dea775eb333e3b4522a436991a6",
"assets/assets/images/skills/kotlin.svg": "31294f6018f5b6b4732b16fdf68f844b",
"assets/assets/images/skills/room_database.svg": "9d0102209f1c6a0aa291dec783890a7f",
"assets/assets/images/skills/spring_boot.svg": "8f4a3137fbc42829e9290fa2287ea16c",
"assets/assets/images/skills/sqlite.svg": "9cd0afda09d84d1dff47a2e1a86522bd",
"assets/assets/images/skills/xml.svg": "a31e306c1e3755e3402aa3aaa3e877dd",
"assets/assets/utils/github.svg": "8087ce86d002d4f6af3d02cb3f2f2033",
"assets/assets/utils/google_play.svg": "0489d3b75d582335b58f0324ee3efcc8",
"assets/assets/utils/linkedin.svg": "5b2195ddf9e879047dd8a163c4194920",
"assets/assets/utils/profile.jpg": "db6faf9a0f4a592f6a9e7bc3bc1c5100",
"assets/FontManifest.json": "97c2528ecc2fbf4093965257fdba1854",
"assets/fonts/MaterialIcons-Regular.otf": "89049c7fd1319bb76fa4e3feac15f825",
"assets/NOTICES": "b5a52c06527ecb0dcb28d339f3213066",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Brands-Regular-400.otf": "440da663f17184f21f007a3a2bf60f69",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Regular-400.otf": "df86a1976d76bd04cf3fcaf5add2dd0f",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Solid-900.otf": "67516112146307b7f39dd6b4ec90b536",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "d27e66928fc257409c5b285ca140647d",
"canvaskit/canvaskit.wasm": "0601f94e5ba7422d7d0f15082f291f59",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "c21f552d607bfd35d6c2c65e7594e17b",
"canvaskit/chromium/canvaskit.wasm": "a3ac017bb86e93f8e7aa79afdb9a6a7a",
"canvaskit/skwasm.js": "95f1685cbe3a3e1d94cac24eb0148a02",
"canvaskit/skwasm.js.symbols": "1a5b8c8bd31b6b53fd8a420bfc634397",
"canvaskit/skwasm.wasm": "87c3f232cc3c98bc37a5857ce259dcb5",
"canvaskit/skwasm_heavy.js": "53b1d7d620269ae543e0dc5311a07f49",
"canvaskit/skwasm_heavy.js.symbols": "3b16e8e140eebd4a10c80852be7e9354",
"canvaskit/skwasm_heavy.wasm": "7d6fb8111343b68829a36dfba156fc57",
"flutter.js": "35408b1be0f5de68cc5d1c5175d717ed",
"flutter_bootstrap.js": "032b7b6c52f6815ddcde469ccc026ecb",
"icons/profile192.jpg": "e36a0a97c7ed385b8e94a66280eb37d2",
"icons/profile512.jpg": "96c7f8354463f48236e05ef5241a9f89",
"icons/profileMasked192.jpg": "e36a0a97c7ed385b8e94a66280eb37d2",
"icons/profileMasked512.jpg": "96c7f8354463f48236e05ef5241a9f89",
"index.html": "4aba2abf2314ab33119308ba6db5f0bc",
"/": "4aba2abf2314ab33119308ba6db5f0bc",
"main.dart.js": "b8a1ba4c569abf1af073979f95e050d4",
"manifest.json": "23e09bc3314a7d5a84a5477aa3a12444",
"profile.jpg": "db6faf9a0f4a592f6a9e7bc3bc1c5100",
"version.json": "ed4196a263a7919322bbf877a1c4ca63"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
