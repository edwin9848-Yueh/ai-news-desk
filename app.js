const sources = [
  { name: "Reuters", domain: "reuters.com", status: "licensed RSS", lag: "2m", warn: false },
  { name: "Bloomberg", domain: "bloomberg.com", status: "RSS + meta", lag: "3m", warn: false },
  { name: "金十数据", domain: "jin10.com", status: "public feed", lag: "1m", warn: false },
  { name: "WSJ", domain: "wsj.com", status: "licensed feed", lag: "8m", warn: true },
  { name: "Washington Post", domain: "washingtonpost.com", status: "RSS + meta", lag: "5m", warn: false },
  { name: "财联社", domain: "cls.cn", status: "public flash", lag: "1m", warn: false },
];

const articles = [
  {
    source: "Reuters",
    domain: "reuters.com",
    category: "policy",
    score: 92,
    age: "2 min ago",
    title: "Kremlin accuses Armenia of providing platform for Ukraine's Zelenskiy",
    link: "https://www.reuters.com/world/",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1400&q=80",
    en: "Reuters reports that Moscow criticized Armenia after Ukraine's president made remarks in Yerevan. The item is suitable for a short geopolitical brief with the original link attached.",
    zh: "路透社报道称，乌克兰总统在埃里温发表讲话后，莫斯科批评亚美尼亚为其提供平台。该条适合生成简短地缘政治简报，并附原文链接。",
    points: [
      "Source text is from Reuters public feed, not model memory.",
      "The model may summarize context but cannot invent unpublished claims.",
      "Publish only after the original Reuters URL is attached.",
    ],
    evidence: [
      ["Original source", "Reuters public item", "https://www.reuters.com/world/"],
      ["Ingest method", "RSS/licensed feed adapter", "Adapter: reuters.world"],
      ["Policy", "No full-text republication; summary only", "Copyright guardrail"],
    ],
  },
  {
    source: "Bloomberg",
    domain: "bloomberg.com",
    category: "market",
    score: 89,
    age: "5 min ago",
    title: "AI wins have Alphabet poised to become world’s biggest company",
    link: "https://www.bloomberg.com/markets",
    image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1400&q=80",
    en: "A Bloomberg markets item links Alphabet's valuation momentum to AI-driven gains. The desk treats this as a markets story and preserves Bloomberg as the canonical source.",
    zh: "一条彭博市场新闻将 Alphabet 的估值动能与 AI 收益联系起来。工作台将其归类为市场新闻，并保留 Bloomberg 原文作为唯一权威来源。",
    points: [
      "Market impact is the primary angle.",
      "Do not add price targets unless present in the source feed.",
      "Attach Bloomberg URL and mark paywall-safe summary mode.",
    ],
    evidence: [
      ["Original source", "Bloomberg feed item", "https://www.bloomberg.com/markets"],
      ["Risk", "Possible paywall; summarize public metadata only", "Paywall safe mode"],
      ["Publishing", "Discord #新闻 and web archive", "Ready for review"],
    ],
  },
  {
    source: "金十数据",
    domain: "jin10.com",
    category: "market",
    score: 86,
    age: "1 min ago",
    title: "美元指数短线走高，市场等待新的政策信号",
    link: "https://www.jin10.com/",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1400&q=80",
    en: "Jin10 flash data indicates a short-term move in the dollar index while traders wait for policy signals. This should be published as a market flash, not a long article.",
    zh: "金十快讯显示美元指数短线走高，交易员等待新的政策信号。该内容适合作为市场快讯发布，而不是扩写成长文。",
    points: [
      "Preserve the flash-news style.",
      "Avoid adding causes unless Jin10 states them.",
      "Use bilingual one-paragraph format for speed.",
    ],
    evidence: [
      ["Original source", "Jin10 public flash page", "https://www.jin10.com/"],
      ["Type", "Fast market bulletin", "Market flash"],
      ["Publish status", "Auto-post allowed after source check", "Trusted source"],
    ],
  },
  {
    source: "Washington Post",
    domain: "washingtonpost.com",
    category: "policy",
    score: 81,
    age: "7 min ago",
    title: "White House prepares new statement after Senate negotiations",
    link: "https://www.washingtonpost.com/",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1400&q=80",
    en: "A Washington Post item is queued for policy monitoring. The desk requires original-link retention and no reuse of full copyrighted article text.",
    zh: "一条华盛顿邮报内容进入政策监控队列。工作台要求保留原文链接，并禁止复刻受版权保护的完整正文。",
    points: [
      "Source may be paywalled; use only public metadata or licensed feed.",
      "Human review required before publication.",
      "Mark as policy, not markets.",
    ],
    evidence: [
      ["Original source", "Washington Post", "https://www.washingtonpost.com/"],
      ["Compliance", "Metadata summary only", "Copyright guardrail"],
      ["Review", "Needs editor approval", "Manual gate"],
    ],
  },
];

let selectedArticle = articles[0];
let activeFilter = "all";

const sourceList = document.querySelector("#sourceList");
const newsList = document.querySelector("#newsList");
const toast = document.querySelector("#toast");

function favicon(domain) {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderSources() {
  sourceList.innerHTML = sources
    .map(
      (source) => `
        <div class="source-card">
          <img src="${favicon(source.domain)}" alt="${source.name} logo" />
          <div>
            <strong>${source.name}</strong>
            <span>${source.status} · ${source.lag}</span>
          </div>
          <i class="status-dot ${source.warn ? "warn" : ""}" aria-label="${source.warn ? "warning" : "online"}"></i>
        </div>
      `
    )
    .join("");
}

function filteredArticles() {
  if (activeFilter === "all") return articles;
  return articles.filter((article) => article.category === activeFilter);
}

function renderNewsList() {
  newsList.innerHTML = filteredArticles()
    .map(
      (article) => `
        <article class="news-item ${article === selectedArticle ? "selected" : ""}" data-title="${article.title}">
          <div class="news-item-top">
            <span class="source-pill"><img src="${favicon(article.domain)}" alt="" />${article.source}</span>
            <span class="score">${article.score}%</span>
          </div>
          <h3>${article.title}</h3>
          <p>${article.age} · ${article.category}</p>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".news-item").forEach((item) => {
    item.addEventListener("click", () => {
      const title = item.dataset.title;
      selectedArticle = articles.find((article) => article.title === title) || selectedArticle;
      renderNewsList();
      renderArticle();
    });
  });
}

function renderArticle() {
  document.querySelector("#heroImage").src = selectedArticle.image;
  document.querySelector("#sourceBadge").textContent = selectedArticle.source;
  document.querySelector("#confidenceScore").textContent = `${selectedArticle.score}%`;
  document.querySelector("#articleMeta").textContent = `Ingested ${selectedArticle.age}`;
  document.querySelector("#articleTitle").textContent = selectedArticle.title;
  document.querySelector("#articleLink").href = selectedArticle.link;
  document.querySelector("#enSummary").textContent = selectedArticle.en;
  document.querySelector("#zhSummary").textContent = selectedArticle.zh;
  document.querySelector("#keyPoints").innerHTML = selectedArticle.points.map((point) => `<li>${point}</li>`).join("");
  document.querySelector("#evidenceStack").innerHTML = selectedArticle.evidence
    .map(
      ([label, value, link]) => `
        <div class="evidence-item">
          <strong>${label}</strong>
          <span>${value}</span>
          <a href="${link.startsWith("http") ? link : selectedArticle.link}" target="_blank" rel="noreferrer">${link}</a>
        </div>
      `
    )
    .join("");
  document.querySelector("#publishCopy").value = `【${selectedArticle.source}】\nEN: ${selectedArticle.title}\n中: ${selectedArticle.zh}\n\nSummary / 总结\n${selectedArticle.en}\n${selectedArticle.zh}\n\nOriginal / 原文: ${selectedArticle.link}`;
}

document.querySelectorAll(".segmented button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segmented button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    activeFilter = button.dataset.filter;
    renderNewsList();
  });
});

document.querySelectorAll(".tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((item) => item.classList.remove("selected"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("selected");
    document.querySelector(`#${button.dataset.tab}Tab`).classList.add("active");
  });
});

document.querySelector("#refreshSources").addEventListener("click", () => showToast("来源状态已刷新"));
document.querySelector("#simulateIngest").addEventListener("click", () => showToast("已模拟抓取 6 个来源的新条目"));
document.querySelector("#generateBrief").addEventListener("click", () => {
  document.querySelectorAll(".pipeline-step").forEach((step, index) => {
    if (index <= 2) step.classList.add("active");
  });
  showToast("已生成中英文摘要和证据链");
});
document.querySelector("#saveDraft").addEventListener("click", () => showToast("草稿已保存"));
document.querySelector("#publishNow").addEventListener("click", () => {
  document.querySelectorAll(".pipeline-step").forEach((step) => step.classList.add("active"));
  showToast(`已发布到 ${document.querySelector("#channelSelect").value}`);
});

renderSources();
renderNewsList();
renderArticle();
