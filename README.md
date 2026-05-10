# SourceDesk AI News Console

一个静态前端原型，用来展示“来源驱动”的 AI 新闻生成与发布台。

核心约束：

- AI 不能凭空编新闻，必须绑定来源、原文链接和抓取时间。
- Reuters、Bloomberg、WSJ、Washington Post 等来源应使用官方授权 API/RSS、公开 RSS、公开 meta，或合规供应商数据。
- 对可能有付费墙的内容只做公开标题、摘要和链接级别总结，不复制完整正文。
- 发布前保留人工审核闸门，特别是政策、金融、突发新闻。

生产化痛点：

- Reuters、Bloomberg、WSJ、Washington Post 都有版权、付费墙、反爬和授权边界。
- 金十、财联社公开页面结构可能频繁变化，需要监控解析失败。
- Discord、网站、X/Telegram 等发布渠道都有频率限制和内容风控。
- 多语摘要必须有证据链，避免模型把背景知识写成新闻事实。

打开 `index.html` 即可预览。
