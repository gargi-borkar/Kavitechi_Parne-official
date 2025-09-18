'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "0b42c1f231f9a129379f887d111d7cb1",
"assets/AssetManifest.bin.json": "e4feed2d5fb68b7c1e2fd07ebf988c8e",
"assets/AssetManifest.json": "efcf31e63609fc4058134334fae9f75e",
"assets/assets/audio/ElevenLabs_2025-07-09T20_40_55_Yash%2520M%2520-%2520Warm%2520Customer%2520Care%2520Agent_pvc_sp91_s35_sb16_v3.mp3": "2316a1ce3e6866282ccddc6199923f37",
"assets/assets/audio/ElevenLabs_2025-07-09T21_21_58_Yash%2520M%2520-%2520Warm%2520Customer%2520Care%2520Agent_pvc_sp91_s35_sb16_v3.mp3": "98525cb5cb351367b614f9a9de6e672b",
"assets/assets/audio/POEM1.mp3": "25b5a3b45295f5cd6844e145aca36ddb",
"assets/assets/audio/POEM10.mp3": "b48a8fd0a1b826e636e0c065837ed2b5",
"assets/assets/audio/POEM11.mp3": "205a7e13c36b208136d176e0180c268c",
"assets/assets/audio/POEM12.mp3": "b9ef32e4060c36c4998f28545ab9b147",
"assets/assets/audio/POEM13.mp3": "69e031fac4e8fdab8cc38022167ae157",
"assets/assets/audio/POEM14.mp3": "9786a1bfbdabbb678c3e7fd135e30482",
"assets/assets/audio/POEM15.mp3": "fffe5105e397e9113a12fbe949ff370f",
"assets/assets/audio/POEM16.mp3": "a4c902fce1e6634289705e3a3730291d",
"assets/assets/audio/POEM17.mp3": "035389791d2547d8f60406fea61cbae9",
"assets/assets/audio/POEM18.mp3": "5e0b4a641de7f4899b7448d250334715",
"assets/assets/audio/POEM19.mp3": "6df88acebb6dcbb23568415505bf2de2",
"assets/assets/audio/POEM2.mp3": "9b585b1c937e781459dc28e4046a464a",
"assets/assets/audio/POEM20.mp3": "9e6408d92de472589caba408aef3a248",
"assets/assets/audio/POEM21.mp3": "b358ebc466bf1c962642cb93a9e393e6",
"assets/assets/audio/POEM22.mp3": "b1e3cec42d606348d1912a58a388e99d",
"assets/assets/audio/POEM23.mp3": "4d891e706a73a5ef840f8968e2028f61",
"assets/assets/audio/POEM24.mp3": "dc5b6fd6dd2010f4a96a692348fb05b0",
"assets/assets/audio/POEM25.mp3": "6b2b3b573f9f69b434dd0ab04a0377c0",
"assets/assets/audio/POEM26.mp3": "47328d2f38ca6ff68791ae1aad009285",
"assets/assets/audio/POEM27.mp3": "0d02180751a015f7903f1186dee53828",
"assets/assets/audio/POEM3.mp3": "7af9f13e996da4d5eab8a97044b5e8d3",
"assets/assets/audio/POEM4.mp3": "a84109204b6755ec2d96e12f305ae862",
"assets/assets/audio/POEM5.mp3": "ba3eb32d3a09e08aa8cfb5db68717c35",
"assets/assets/audio/POEM6.mp3": "01a68dbd0ab788b1f140f4045a56ad4b",
"assets/assets/audio/POEM7.mp3": "81d03629c0f2ba14051f2585b704224c",
"assets/assets/audio/POEM8.mp3": "16c79df203118ad1a8566c07dc9c121a",
"assets/assets/audio/POEM9.mp3": "fba400d7d1dab2e59a2a303ddcc56f5e",
"assets/assets/author.jpg": "f0286aa4cb0dddbd7139f75a19163cdb",
"assets/assets/book_background.jpg": "47b9f819e225fd77d282c609304ab9ed",
"assets/assets/images/POEM1.jpeg": "26ddb7edc67c6634e340532f93f2b441",
"assets/assets/images/POEM1.jpg": "64516e4349729d14cce1b8264551d365",
"assets/assets/images/POEM10.jpeg": "7d03312f740671fc21f8331aeb161fcf",
"assets/assets/images/POEM11.jpeg": "0623b81c8e4dfbd8a78118889055bea5",
"assets/assets/images/POEM12.jpeg": "234054aa6392e028cf438b45467f6b2b",
"assets/assets/images/POEM12.jpg": "80627e04943a4ca06e11c4c2b2353440",
"assets/assets/images/POEM13.jpeg": "cb33f6a0ad34d46c6bf5bba2fc1d8635",
"assets/assets/images/POEM14.jpeg": "276924ba5c27e8f51d8e2aaf8b3d06f2",
"assets/assets/images/POEM15.jpeg": "1e0bf38bbd511f88d55a5f701a4bff08",
"assets/assets/images/POEM16.jpeg": "20418cc1d8a3fda9dde8024bec535863",
"assets/assets/images/POEM16.jpg": "5d88e225a063f5eb7006b800d0b597e0",
"assets/assets/images/POEM17.jpeg": "3943c6684655de4945158a38881d3c0d",
"assets/assets/images/POEM18.jpeg": "f39b13a71d2aaaa81989a0ab26cb1fec",
"assets/assets/images/POEM18.jpg": "9fa35e7da12237711ce48a04aaf07457",
"assets/assets/images/POEM19.jpeg": "0a856ef0b04c43a41e20f03893f3d243",
"assets/assets/images/POEM2.jpeg": "c066b669d245a46a4dc4b2f9ad3cda97",
"assets/assets/images/POEM20.jpeg": "bb377893c281942f3b1f13970ac6967e",
"assets/assets/images/POEM21.jpeg": "2490590ece7be34a5b20618f377a886c",
"assets/assets/images/POEM22.jpeg": "51711ba0f64c905bc88fc212b2186579",
"assets/assets/images/POEM23.jpeg": "d509566615473a24aad45df3ce75eb7a",
"assets/assets/images/POEM24.jpeg": "19db039db0e8839f54b89688b7bd9314",
"assets/assets/images/POEM25.jpeg": "6388f6eaddf21a1d7a0f2cdb906e9e75",
"assets/assets/images/POEM26.jpeg": "4d32113dec01f01bc2478ab027da8a24",
"assets/assets/images/POEM27.jpeg": "2b9597f82e86b90b295e286cbb5e333f",
"assets/assets/images/POEM3.jpeg": "70900a16b64953531490c287c5568908",
"assets/assets/images/POEM4.jpeg": "fd9142053f9bcee6028df2a4c9be305f",
"assets/assets/images/POEM5.jpeg": "3a86c9e2d01180929a9d5ed4152f63fe",
"assets/assets/images/POEM6.jpeg": "d0b8e72a868f0f003e3bd585781e5314",
"assets/assets/images/POEM7.jpeg": "38ea2baf7c07e798a7d036bfc50e498e",
"assets/assets/images/POEM7.jpg": "65ee7a10213d586efb77bbbcbe3fb6bf",
"assets/assets/images/POEM8.jpeg": "8ef06b4b1c92dc2f188717e3627bce2b",
"assets/assets/images/POEM9.jpeg": "fa373102c5ed78b8c45d94afe3751e16",
"assets/assets/images/POEM9.jpg": "e42855e4aa674392161d95238dd013da",
"assets/assets/poems.json": "82b72fa7ad8cb85beeba1655f431d826",
"assets/FontManifest.json": "7b2a36307916a9721811788013e65289",
"assets/fonts/MaterialIcons-Regular.otf": "345a481de7670efced50221d91adcbe6",
"assets/NOTICES": "967b8d7edf5234f0ce3183d1227be0bc",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/web/audio/ElevenLabs_2025-07-09T20_40_55_Yash%2520M%2520-%2520Warm%2520Customer%2520Care%2520Agent_pvc_sp91_s35_sb16_v3.mp3": "2316a1ce3e6866282ccddc6199923f37",
"assets/web/audio/ElevenLabs_2025-07-09T21_21_58_Yash%2520M%2520-%2520Warm%2520Customer%2520Care%2520Agent_pvc_sp91_s35_sb16_v3.mp3": "98525cb5cb351367b614f9a9de6e672b",
"assets/web/audio/POEM1.mp3": "25b5a3b45295f5cd6844e145aca36ddb",
"assets/web/audio/POEM10.mp3": "b48a8fd0a1b826e636e0c065837ed2b5",
"assets/web/audio/POEM11.mp3": "205a7e13c36b208136d176e0180c268c",
"assets/web/audio/POEM12.mp3": "b9ef32e4060c36c4998f28545ab9b147",
"assets/web/audio/POEM13.mp3": "69e031fac4e8fdab8cc38022167ae157",
"assets/web/audio/POEM14.mp3": "9786a1bfbdabbb678c3e7fd135e30482",
"assets/web/audio/POEM15.mp3": "fffe5105e397e9113a12fbe949ff370f",
"assets/web/audio/POEM16.mp3": "a4c902fce1e6634289705e3a3730291d",
"assets/web/audio/POEM17.mp3": "035389791d2547d8f60406fea61cbae9",
"assets/web/audio/POEM18.mp3": "5e0b4a641de7f4899b7448d250334715",
"assets/web/audio/POEM19.mp3": "6df88acebb6dcbb23568415505bf2de2",
"assets/web/audio/POEM2.mp3": "9b585b1c937e781459dc28e4046a464a",
"assets/web/audio/POEM20.mp3": "9e6408d92de472589caba408aef3a248",
"assets/web/audio/POEM21.mp3": "b358ebc466bf1c962642cb93a9e393e6",
"assets/web/audio/POEM22.mp3": "b1e3cec42d606348d1912a58a388e99d",
"assets/web/audio/POEM23.mp3": "4d891e706a73a5ef840f8968e2028f61",
"assets/web/audio/POEM24.mp3": "dc5b6fd6dd2010f4a96a692348fb05b0",
"assets/web/audio/POEM25.mp3": "6b2b3b573f9f69b434dd0ab04a0377c0",
"assets/web/audio/POEM26.mp3": "47328d2f38ca6ff68791ae1aad009285",
"assets/web/audio/POEM27.mp3": "0d02180751a015f7903f1186dee53828",
"assets/web/audio/POEM3.mp3": "7af9f13e996da4d5eab8a97044b5e8d3",
"assets/web/audio/POEM4.mp3": "a84109204b6755ec2d96e12f305ae862",
"assets/web/audio/POEM5.mp3": "ba3eb32d3a09e08aa8cfb5db68717c35",
"assets/web/audio/POEM6.mp3": "01a68dbd0ab788b1f140f4045a56ad4b",
"assets/web/audio/POEM7.mp3": "81d03629c0f2ba14051f2585b704224c",
"assets/web/audio/POEM8.mp3": "16c79df203118ad1a8566c07dc9c121a",
"assets/web/audio/POEM9.mp3": "fba400d7d1dab2e59a2a303ddcc56f5e",
"audio/ElevenLabs_2025-07-09T20_40_55_Yash%20M%20-%20Warm%20Customer%20Care%20Agent_pvc_sp91_s35_sb16_v3.mp3": "2316a1ce3e6866282ccddc6199923f37",
"audio/ElevenLabs_2025-07-09T21_21_58_Yash%20M%20-%20Warm%20Customer%20Care%20Agent_pvc_sp91_s35_sb16_v3.mp3": "98525cb5cb351367b614f9a9de6e672b",
"audio/POEM1.mp3": "25b5a3b45295f5cd6844e145aca36ddb",
"audio/POEM10.mp3": "b48a8fd0a1b826e636e0c065837ed2b5",
"audio/POEM11.mp3": "205a7e13c36b208136d176e0180c268c",
"audio/POEM12.mp3": "b9ef32e4060c36c4998f28545ab9b147",
"audio/POEM13.mp3": "69e031fac4e8fdab8cc38022167ae157",
"audio/POEM14.mp3": "9786a1bfbdabbb678c3e7fd135e30482",
"audio/POEM15.mp3": "fffe5105e397e9113a12fbe949ff370f",
"audio/POEM16.mp3": "a4c902fce1e6634289705e3a3730291d",
"audio/POEM17.mp3": "035389791d2547d8f60406fea61cbae9",
"audio/POEM18.mp3": "5e0b4a641de7f4899b7448d250334715",
"audio/POEM19.mp3": "6df88acebb6dcbb23568415505bf2de2",
"audio/POEM2.mp3": "9b585b1c937e781459dc28e4046a464a",
"audio/POEM20.mp3": "9e6408d92de472589caba408aef3a248",
"audio/POEM21.mp3": "b358ebc466bf1c962642cb93a9e393e6",
"audio/POEM22.mp3": "b1e3cec42d606348d1912a58a388e99d",
"audio/POEM23.mp3": "4d891e706a73a5ef840f8968e2028f61",
"audio/POEM24.mp3": "dc5b6fd6dd2010f4a96a692348fb05b0",
"audio/POEM25.mp3": "6b2b3b573f9f69b434dd0ab04a0377c0",
"audio/POEM26.mp3": "47328d2f38ca6ff68791ae1aad009285",
"audio/POEM27.mp3": "0d02180751a015f7903f1186dee53828",
"audio/POEM3.mp3": "7af9f13e996da4d5eab8a97044b5e8d3",
"audio/POEM4.mp3": "a84109204b6755ec2d96e12f305ae862",
"audio/POEM5.mp3": "ba3eb32d3a09e08aa8cfb5db68717c35",
"audio/POEM6.mp3": "01a68dbd0ab788b1f140f4045a56ad4b",
"audio/POEM7.mp3": "81d03629c0f2ba14051f2585b704224c",
"audio/POEM8.mp3": "16c79df203118ad1a8566c07dc9c121a",
"audio/POEM9.mp3": "fba400d7d1dab2e59a2a303ddcc56f5e",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "ec57ec42a5a9a5120588fb42215de85f",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "81f5551ff9724def9e1cb9900f34b308",
"/": "81f5551ff9724def9e1cb9900f34b308",
"main.dart.js": "03502311e8184a46bb734c11daefdf7a",
"manifest.json": "ab472d47d6fd487165e8bd098a125840",
"version.json": "23c2f6d68ccdf057a4a51f9918f3ab04"};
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
