const CACHE_NAME = "maoxuan-knowledge-v1";

const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg",
  "../毛选知识库/00_总目录.md",
  "../毛选知识库/01_核心思想/实事求是.md",
  "../毛选知识库/01_核心思想/群众路线.md",
  "../毛选知识库/01_核心思想/新民主主义革命.md",
  "../毛选知识库/01_核心思想/统一战线.md",
  "../毛选知识库/01_核心思想/武装斗争.md",
  "../毛选知识库/01_核心思想/党的建设.md",
  "../毛选知识库/02_重点文章/中国社会各阶级的分析.md",
  "../毛选知识库/02_重点文章/湖南农民运动考察报告.md",
  "../毛选知识库/02_重点文章/反对本本主义.md",
  "../毛选知识库/02_重点文章/星星之火，可以燎原.md",
  "../毛选知识库/02_重点文章/实践论.md",
  "../毛选知识库/02_重点文章/矛盾论.md",
  "../毛选知识库/02_重点文章/论持久战.md",
  "../毛选知识库/02_重点文章/新民主主义论.md",
  "../毛选知识库/02_重点文章/改造我们的学习.md",
  "../毛选知识库/02_重点文章/为人民服务.md",
  "../毛选知识库/03_概念卡片/主要矛盾.md",
  "../毛选知识库/03_概念卡片/调查研究.md",
  "../毛选知识库/03_概念卡片/农村包围城市.md",
  "../毛选知识库/03_概念卡片/人民战争.md",
  "../毛选知识库/03_概念卡片/批评与自我批评.md",
  "../毛选知识库/04_时间线/毛选文章时间线.md",
  "../毛选知识库/05_复习提纲/五大主题复习.md",
  "../毛选知识库/05_复习提纲/高频问题.md",
  "../毛选知识库/06_个人理解/我的读书笔记.md"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES.map((file) => encodeURI(file)))));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      });
    }),
  );
});

