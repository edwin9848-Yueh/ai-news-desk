const marketSeed = [
  { symbol: "SPX", name: "S&P 500", value: 6532.18, change: 0.42 },
  { symbol: "NDX", name: "Nasdaq", value: 23518.44, change: 0.68 },
  { symbol: "BTC", name: "Bitcoin", value: 128420, change: 1.14 },
  { symbol: "ETH", name: "Ethereum", value: 4862.7, change: 0.91 },
  { symbol: "RUT", name: "Russell 2000", value: 2388.21, change: -0.18 },
  { symbol: "XAUUSD", name: "Gold", value: 4128.6, change: 0.27 },
  { symbol: "BRENT", name: "Brent Oil", value: 83.42, change: -0.36 },
  { symbol: "HSTECH", name: "Hang Seng Tech", value: 6218.9, change: 1.03 },
  { symbol: "HSI", name: "Hang Seng", value: 27462.5, change: 0.74 },
  { symbol: "KOSPI", name: "Korea", value: 3528.1, change: -0.12 },
  { symbol: "NIKKEI", name: "Japan", value: 49218.7, change: 0.31 },
];

const stories = [
  {
    source: "Bloomberg",
    category: "market",
    time: "1 min ago",
    title: "Aramco CEO warns of long oil market disruption as profit jumps",
    link: "https://www.bloomberg.com/markets",
    zh: "沙特阿美管理层警告，原油市场的供应扰动可能持续更久。盈利改善强化了能源股短线关注度，但油价波动仍受地缘风险和需求预期牵引。",
    en: "Aramco's management warned that oil-market disruption may last longer while profit improved. The story keeps energy equities and Brent supply risk in focus.",
    points: [
      "Energy supply risk remains the lead market angle.",
      "Brent reaction matters more than one company headline.",
      "Watch Middle East shipping and OPEC commentary.",
    ],
  },
  {
    source: "Reuters",
    category: "policy",
    time: "2 min ago",
    title: "Geopolitical risks and oil shock cited as top worries in Fed stability report",
    link: "https://www.reuters.com/markets/",
    zh: "美联储金融稳定报告将地缘风险与油价冲击列为主要担忧。若能源价格重新上行，可能影响通胀预期、利率路径和风险资产定价。",
    en: "The Fed's stability report highlighted geopolitical risk and oil shocks as top concerns. A renewed energy spike could feed into inflation expectations and risk pricing.",
    points: [
      "Policy risk is moving through the inflation channel.",
      "Oil shock sensitivity is back on the macro dashboard.",
      "Equity multiples may react if rate-cut expectations fade.",
    ],
  },
  {
    source: "财联社",
    category: "market",
    time: "4 min ago",
    title: "下周资本市场大事提醒：中美通胀数据揭晓，阿里、腾讯、中芯等财报轮番登场",
    link: "https://www.cls.cn/telegraph",
    zh: "下周市场关注中美通胀数据和多家大型科技公司财报。宏观数据与企业盈利将共同影响港股科技、半导体和互联网板块情绪。",
    en: "Next week brings China and U.S. inflation data plus earnings from major technology names. Macro prints and company results may drive Hong Kong tech and semiconductor sentiment.",
    points: [
      "China and U.S. CPI data are the macro anchors.",
      "Alibaba, Tencent and SMIC earnings are sector catalysts.",
      "Hong Kong tech may see higher event-driven volatility.",
    ],
  },
  {
    source: "金十数据",
    category: "market",
    time: "5 min ago",
    title: "美元指数短线走高，交易员等待新的政策信号",
    link: "https://www.jin10.com/",
    zh: "美元指数短线走高，市场等待新的政策信号。若美债收益率同步上行，黄金、人民币和风险资产可能出现联动波动。",
    en: "The dollar index moved higher in short-term trading as investors waited for policy signals. A parallel rise in Treasury yields could pressure gold and risk assets.",
    points: [
      "Dollar strength is the immediate cross-asset signal.",
      "Gold and offshore yuan are key follow-through checks.",
      "Policy headlines may decide whether the move extends.",
    ],
  },
  {
    source: "Bloomberg",
    category: "market",
    time: "7 min ago",
    title: "AI gains have Alphabet poised to challenge the world's largest companies",
    link: "https://www.bloomberg.com/technology",
    zh: "AI 业务增长继续支撑 Alphabet 的估值叙事。市场关注云业务、模型产品化和广告效率改善是否能转化为持续利润增长。",
    en: "AI-related gains continue to support Alphabet's valuation narrative. Investors are watching whether cloud, model deployment and ad efficiency can translate into sustained profit growth.",
    points: [
      "AI monetization remains the central equity story.",
      "Cloud growth and margins are the confirmation metrics.",
      "Mega-cap leadership remains concentrated.",
    ],
  },
  {
    source: "Reuters",
    category: "geopolitics",
    time: "9 min ago",
    title: "Kremlin accuses Armenia of providing platform for Ukraine's Zelenskiy",
    link: "https://www.reuters.com/world/",
    zh: "俄罗斯批评亚美尼亚为乌克兰总统提供发声平台，显示莫斯科与埃里温关系继续降温。该事件可能加剧高加索地区外交摩擦。",
    en: "Russia criticized Armenia for giving Ukraine's president a platform, underscoring further strain between Moscow and Yerevan. The dispute may add diplomatic friction in the Caucasus.",
    points: [
      "Russia-Armenia relations remain under pressure.",
      "Ukraine diplomacy is widening regional fault lines.",
      "Watch for follow-up statements from Yerevan and Moscow.",
    ],
  },
  {
    source: "财联社",
    category: "market",
    time: "12 min ago",
    title: "SpaceX上市预期升温，空天产业链关注度提升",
    link: "https://www.cls.cn/telegraph",
    zh: "SpaceX 上市预期带动空天产业链关注。市场可能继续寻找卫星通信、商业航天、材料和电子零部件等映射方向。",
    en: "Rising expectations around a potential SpaceX listing lifted attention on the space supply chain. Investors may look for satellite, aerospace materials and electronics exposure.",
    points: [
      "Theme trading is spreading through aerospace suppliers.",
      "Supply-chain validation matters more than broad concept names.",
      "Volatility may rise around listing headlines.",
    ],
  },
];

let selectedStory = stories[0];
let activeFilter = "all";
let secondsToRefresh = 300;

const marketTicker = document.querySelector("#marketTicker");
const newsStream = document.querySelector("#newsStream");
const refreshClock = document.querySelector("#refreshClock");

function formatValue(item) {
  if (["BTC", "ETH"].includes(item.symbol)) {
    return `$${item.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  }
  if (["XAUUSD", "BRENT"].includes(item.symbol)) {
    return item.value.toLocaleString(undefined, { maximumFractionDigits: 2 });
  }
  return item.value.toLocaleString(undefined, { maximumFractionDigits: 1 });
}

function renderTicker() {
  const rows = [...marketSeed, ...marketSeed]
    .map((item) => {
      const up = item.change >= 0;
      const sign = up ? "+" : "";
      return `
        <span class="ticker-item ${up ? "up" : "down"}">
          <strong>${item.symbol}</strong>
          <em>${formatValue(item)}</em>
          <span>${sign}${item.change.toFixed(2)}%</span>
        </span>
      `;
    })
    .join("");
  marketTicker.innerHTML = rows;
}

function nudgeMarkets() {
  marketSeed.forEach((item) => {
    const drift = (Math.random() - 0.48) * 0.06;
    item.change = Math.max(-3.5, Math.min(3.5, item.change + drift));
    item.value = item.value * (1 + drift / 500);
  });
  renderTicker();
}

function filteredStories() {
  if (activeFilter === "all") return stories;
  return stories.filter((story) => story.category === activeFilter);
}

function renderNews() {
  newsStream.innerHTML = filteredStories()
    .map(
      (story, index) => `
        <article class="news-row ${story === selectedStory ? "selected" : ""}" data-index="${stories.indexOf(story)}">
          <div class="row-time">${story.time}</div>
          <div class="row-body">
            <div class="row-meta">
              <span>${story.source}</span>
              <span>${story.category}</span>
            </div>
            <h3>${story.title}</h3>
            <p>${story.zh}</p>
          </div>
          <div class="row-pulse" style="animation-delay: ${index * 0.28}s"></div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".news-row").forEach((row) => {
    row.addEventListener("click", () => {
      selectedStory = stories[Number(row.dataset.index)] || selectedStory;
      renderNews();
      renderDetail();
    });
  });
}

function renderDetail() {
  document.querySelector("#detailSource").textContent = selectedStory.source;
  document.querySelector("#detailTime").textContent = selectedStory.time;
  document.querySelector("#detailTitle").textContent = selectedStory.title;
  document.querySelector("#detailLink").href = selectedStory.link;
  document.querySelector("#detailZh").textContent = selectedStory.zh;
  document.querySelector("#detailEn").textContent = selectedStory.en;
  document.querySelector("#detailPoints").innerHTML = selectedStory.points.map((point) => `<li>${point}</li>`).join("");
}

function rotateBreakingStory() {
  const next = {
    source: ["Bloomberg", "Reuters", "财联社"][Math.floor(Math.random() * 3)],
    category: ["market", "policy", "geopolitics"][Math.floor(Math.random() * 3)],
    time: "just now",
    title: [
      "US equity futures edge higher as traders weigh policy signals",
      "Asia tech shares extend gains on AI supply-chain optimism",
      "Oil traders monitor shipping risk after fresh Middle East headlines",
    ][Math.floor(Math.random() * 3)],
    link: "https://www.bloomberg.com/markets",
    zh: "这是一条自动滚动的演示新闻，用于模拟新消息进入队列。真实部署时可以替换为后端生成的 JSON feed。",
    en: "This simulated item demonstrates how fresh headlines enter the live queue. In production, it can be replaced by a backend-generated JSON feed.",
    points: [
      "New items appear at the top of the queue.",
      "The selected story updates automatically unless the user clicks another item.",
      "Static GitHub Pages needs an external feed for true live data.",
    ],
  };
  stories.unshift(next);
  if (stories.length > 14) stories.pop();
  selectedStory = next;
  renderNews();
  renderDetail();
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    activeFilter = button.dataset.filter;
    selectedStory = filteredStories()[0] || stories[0];
    renderNews();
    renderDetail();
  });
});

setInterval(() => {
  secondsToRefresh -= 1;
  if (secondsToRefresh <= 0) {
    rotateBreakingStory();
    secondsToRefresh = 300;
  }
  const minutes = String(Math.floor(secondsToRefresh / 60)).padStart(2, "0");
  const seconds = String(secondsToRefresh % 60).padStart(2, "0");
  refreshClock.textContent = `Auto refresh ${minutes}:${seconds}`;
}, 1000);

setInterval(nudgeMarkets, 2400);

renderTicker();
renderNews();
renderDetail();
