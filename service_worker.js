const CACHE_NAME = 'my-site-cache-v1';

const URLS_TO_CACHE = [
  '/',
  '/index.html',

  '/main/main_style.css',

  // ABOUT ME
  '/about_me/about_me.html',
  '/about_me/about_me_style.css',
  '/about_me/about me.jpg',

  // QUALIFICATIONS
  '/qualifications/qualifications.html',
  '/qualifications/qualifications_style.css',

  // MAIN SKILL PAGE
  '/skill_main/skills.html',
  '/skill_main/skills.css',

  // DESIGN 1
  '/skill_main/skill_design1/skill1.html',
  '/skill_main/skill_design1/skill1_style.css',

  // DESIGN 2
  '/skill_main/skill_design2/skill2.html',
  '/skill_main/skill_design2/skill2_style.css',

  // IMAGES
  '/skill_main/programming.png',
  '/skill_main/skill.png',
  '/skill_main/soft_skill.png',
  '/skill_main/technical.png',

  // IMAGES
  '/about_me/global.png',
  '/about_me/goal.png',
  '/about_me/movie.png',
  '/about_me/music.png',
  '/about_me/training.png',
  '/about_me/travel.png',
  '/about_me/Việt Nam.png',

  '/skill_main/programming.png',
  '/skill_main/skill.png',
  '/skill_main/soft skill.png',
  '/skill_main/technical.png'
];

self.addEventListener('install', event => {
  self.skipWaiting(); 

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames =>
      Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      )
    )
  );

  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then(networkResponse => {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        })
        .catch(() => {
          return caches.match('/index.html');
        });
    })
  );
});