const categories = [
  { id: "all", label: "全部" },
  { id: "core", label: "核心思想" },
  { id: "article", label: "重点文章" },
  { id: "concept", label: "概念卡片" },
  { id: "timeline", label: "时间线" },
  { id: "review", label: "复习" },
  { id: "personal", label: "个人" },
];

const docs = [
  { id: "index", title: "总目录", category: "all", path: "../毛选知识库/00_总目录.md", summary: "知识库总入口与学习路径" },
  { id: "shi-shi-qiu-shi", title: "实事求是", category: "core", path: "../毛选知识库/01_核心思想/实事求是.md", summary: "从实际出发，理论联系实践" },
  { id: "qun-zhong-lu-xian", title: "群众路线", category: "core", path: "../毛选知识库/01_核心思想/群众路线.md", summary: "从群众中来，到群众中去" },
  { id: "xin-min-zhu", title: "新民主主义革命", category: "core", path: "../毛选知识库/01_核心思想/新民主主义革命.md", summary: "中国革命阶段、对象和动力" },
  { id: "tong-yi-zhan-xian", title: "统一战线", category: "core", path: "../毛选知识库/01_核心思想/统一战线.md", summary: "团结多数，孤立主要敌人" },
  { id: "wu-zhuang-dou-zheng", title: "武装斗争", category: "core", path: "../毛选知识库/01_核心思想/武装斗争.md", summary: "人民军队、根据地与长期斗争" },
  { id: "dang-de-jian-she", title: "党的建设", category: "core", path: "../毛选知识库/01_核心思想/党的建设.md", summary: "思想、组织与作风建设" },
  { id: "jie-ji-fen-xi", title: "中国社会各阶级的分析", category: "article", path: "../毛选知识库/02_重点文章/中国社会各阶级的分析.md", summary: "谁是敌人，谁是朋友" },
  { id: "nong-min-yun-dong", title: "湖南农民运动考察报告", category: "article", path: "../毛选知识库/02_重点文章/湖南农民运动考察报告.md", summary: "农民群众与革命动力" },
  { id: "fan-dui-ben-ben", title: "反对本本主义", category: "article", path: "../毛选知识库/02_重点文章/反对本本主义.md", summary: "没有调查就没有发言权" },
  { id: "xing-xing-zhi-huo", title: "星星之火，可以燎原", category: "article", path: "../毛选知识库/02_重点文章/星星之火，可以燎原.md", summary: "农村根据地的发展可能" },
  { id: "shi-jian-lun", title: "实践论", category: "article", path: "../毛选知识库/02_重点文章/实践论.md", summary: "认识来源于实践" },
  { id: "mao-dun-lun", title: "矛盾论", category: "article", path: "../毛选知识库/02_重点文章/矛盾论.md", summary: "主要矛盾与具体分析" },
  { id: "lun-chi-jiu-zhan", title: "论持久战", category: "article", path: "../毛选知识库/02_重点文章/论持久战.md", summary: "抗战战略判断" },
  { id: "xin-min-zhu-lun", title: "新民主主义论", category: "article", path: "../毛选知识库/02_重点文章/新民主主义论.md", summary: "革命性质、文化与前途" },
  { id: "gai-zao-xue-xi", title: "改造我们的学习", category: "article", path: "../毛选知识库/02_重点文章/改造我们的学习.md", summary: "反对主观主义学风" },
  { id: "wei-ren-min", title: "为人民服务", category: "article", path: "../毛选知识库/02_重点文章/为人民服务.md", summary: "人民利益与组织伦理" },
  { id: "zhu-yao-mao-dun", title: "主要矛盾", category: "concept", path: "../毛选知识库/03_概念卡片/主要矛盾.md", summary: "抓住决定局势的关键矛盾" },
  { id: "diao-cha-yan-jiu", title: "调查研究", category: "concept", path: "../毛选知识库/03_概念卡片/调查研究.md", summary: "先弄清事实，再形成判断" },
  { id: "nong-cun-bao-wei", title: "农村包围城市", category: "concept", path: "../毛选知识库/03_概念卡片/农村包围城市.md", summary: "从农村根据地走向全国胜利" },
  { id: "ren-min-zhan-zheng", title: "人民战争", category: "concept", path: "../毛选知识库/03_概念卡片/人民战争.md", summary: "依靠组织起来的人民" },
  { id: "pi-ping", title: "批评与自我批评", category: "concept", path: "../毛选知识库/03_概念卡片/批评与自我批评.md", summary: "发现问题，改进工作" },
  { id: "timeline", title: "毛选文章时间线", category: "timeline", path: "../毛选知识库/04_时间线/毛选文章时间线.md", summary: "按历史阶段理解文章" },
  { id: "theme-review", title: "五大主题复习", category: "review", path: "../毛选知识库/05_复习提纲/五大主题复习.md", summary: "方法论、理论、道路、军事、组织" },
  { id: "faq", title: "高频问题", category: "review", path: "../毛选知识库/05_复习提纲/高频问题.md", summary: "适合快速复盘" },
  { id: "my-notes", title: "我的读书笔记", category: "personal", path: "../毛选知识库/06_个人理解/我的读书笔记.md", summary: "个人理解与待读清单" },
];

const state = {
  category: "all",
  query: "",
  currentId: new URLSearchParams(location.search).get("doc") || "index",
  markdownCache: new Map(),
  searchIndex: new Map(),
  deferredPrompt: null,
};

const categoryTabs = document.querySelector("#categoryTabs");
const docList = document.querySelector("#docList");
const content = document.querySelector("#content");
const searchInput = document.querySelector("#searchInput");
const currentCategory = document.querySelector("#currentCategory");
const currentTitle = document.querySelector("#currentTitle");
const navToggle = document.querySelector("#navToggle");
const installButton = document.querySelector("#installButton");
const stats = document.querySelector("#stats");

function categoryName(id) {
  return categories.find((item) => item.id === id)?.label || "知识库";
}

function renderStats() {
  const statItems = [
    ["26", "篇笔记"],
    ["6", "类主题"],
    ["5", "复习入口"],
  ];
  stats.innerHTML = statItems
    .map(([number, label]) => `<div class="stat"><strong>${number}</strong><span>${label}</span></div>`)
    .join("");
}

function renderCategories() {
  categoryTabs.innerHTML = categories
    .map(
      (category) => `
        <button class="category-tab ${category.id === state.category ? "is-active" : ""}" type="button" data-category="${category.id}">
          ${category.label}
        </button>
      `,
    )
    .join("");
}

function getVisibleDocs() {
  const query = state.query.trim().toLowerCase();
  return docs.filter((doc) => {
    const categoryMatch = state.category === "all" || doc.category === state.category || doc.id === "index";
    if (!categoryMatch) return false;
    if (!query) return true;
    const indexed = `${doc.title} ${doc.summary} ${state.searchIndex.get(doc.id) || ""}`.toLowerCase();
    return indexed.includes(query);
  });
}

function renderDocList() {
  const visibleDocs = getVisibleDocs();
  if (!visibleDocs.length) {
    docList.innerHTML = `<div class="empty-state">没有找到匹配内容，可以换个关键词试试。</div>`;
    return;
  }

  docList.innerHTML = visibleDocs
    .map(
      (doc) => `
        <button class="doc-item ${doc.id === state.currentId ? "is-active" : ""}" type="button" data-doc="${doc.id}">
          <strong>${doc.title}</strong>
          <span>${doc.summary}</span>
        </button>
      `,
    )
    .join("");
}

async function getMarkdown(doc) {
  if (state.markdownCache.has(doc.id)) return state.markdownCache.get(doc.id);

  const response = await fetch(encodeURI(doc.path));
  if (!response.ok) {
    throw new Error(`无法读取 ${doc.title}`);
  }
  const markdown = await response.text();
  state.markdownCache.set(doc.id, markdown);
  state.searchIndex.set(doc.id, markdown.replace(/[#*\-[\]()`]/g, " "));
  return markdown;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/\[\[([^\]]+)\]\]/g, (_, title) => {
      const target = docs.find((doc) => doc.title === title);
      if (!target) return `<span>${title}</span>`;
      return `<a href="?doc=${target.id}" data-link="${target.id}">${title}</a>`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let inList = false;
  let inCode = false;

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();

    if (line.startsWith("```")) {
      if (inCode) {
        html.push("</code></pre>");
        inCode = false;
      } else {
        html.push("<pre><code>");
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      html.push(`${escapeHtml(line)}\n`);
      continue;
    }

    if (!line.trim()) {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
      html.push(`<h${heading[1].length}>${inlineMarkdown(heading[2])}</h${heading[1].length}>`);
      continue;
    }

    const listItem = line.match(/^-\s+(.*)$/);
    if (listItem) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${inlineMarkdown(listItem[1])}</li>`);
      continue;
    }

    if (inList) {
      html.push("</ul>");
      inList = false;
    }
    html.push(`<p>${inlineMarkdown(line)}</p>`);
  }

  if (inList) html.push("</ul>");
  if (inCode) html.push("</code></pre>");
  return html.join("\n");
}

async function openDoc(id, updateHistory = true) {
  const doc = docs.find((item) => item.id === id) || docs[0];
  state.currentId = doc.id;
  currentCategory.textContent = categoryName(doc.category);
  currentTitle.textContent = doc.title;
  content.innerHTML = `<div class="empty-state">正在打开 ${doc.title}...</div>`;
  renderDocList();

  try {
    const markdown = await getMarkdown(doc);
    content.innerHTML = markdownToHtml(markdown);
    content.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (updateHistory) {
      history.pushState({ doc: doc.id }, "", `?doc=${doc.id}`);
    }
  } catch (error) {
    content.innerHTML = `
      <div class="empty-state">
        没能读取这篇笔记。请确认当前是从本地预览服务或部署站点打开，而不是直接双击 HTML 文件。
      </div>
    `;
  }
}

async function warmSearchIndex() {
  await Promise.allSettled(docs.map((doc) => getMarkdown(doc)));
  renderDocList();
}

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderCategories();
  renderDocList();
});

docList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-doc]");
  if (!button) return;
  document.body.classList.remove("nav-open");
  openDoc(button.dataset.doc);
});

content.addEventListener("click", (event) => {
  const link = event.target.closest("[data-link]");
  if (!link) return;
  event.preventDefault();
  openDoc(link.dataset.link);
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderDocList();
});

navToggle.addEventListener("click", () => {
  document.body.classList.toggle("nav-open");
});

window.addEventListener("popstate", (event) => {
  openDoc(event.state?.doc || new URLSearchParams(location.search).get("doc") || "index", false);
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  state.deferredPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!state.deferredPrompt) return;
  state.deferredPrompt.prompt();
  await state.deferredPrompt.userChoice;
  state.deferredPrompt = null;
  installButton.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderStats();
renderCategories();
renderDocList();
openDoc(state.currentId, false);
warmSearchIndex();

