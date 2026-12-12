// Weekly review, December 12, 2026.
(function () {
  const item = {
  "id": "anything-app-builder",
  "name": "Anything",
  "monogram": "A",
  "founded": "—",
  "ceased": "2027",
  "eventDate": "2026-12-06",
  "region": "global",
  "sector": "ai-infra",
  "outcome": "product-sunset",
  "location": "—",
  "peakValue": "—",
  "capital": "—",
  "confidence": "High",
  "accent": "graphite",
  "causeTags": [],
  "en": {
    "capitalLabel": "Undisclosed",
    "sectorLabel": "AI application builder",
    "statusLabel": "App building and hosting wind-down announced",
    "summary": "Anything's official documentation sets separate deadlines for editing, hosting and project export. December 6 is the first reviewed news report date; the official page is undated.",
    "cause": "The closure documentation does not explain the business cause.",
    "lesson": "A hosted builder's exit plan needs to cover the application and its operational dependencies.",
    "timeline": [
      {
        "year": "December 11, 2026",
        "title": "Editor deadline",
        "body": "Published apps are scheduled to stay live after editing ends."
      },
      {
        "year": "January 4, 2027",
        "title": "Hosting deadline",
        "body": "Apps are scheduled to go offline while export remains available."
      },
      {
        "year": "March 4, 2027",
        "title": "Deletion deadline",
        "body": "Unmigrated or unexported project data is scheduled for deletion."
      }
    ],
    "findings": [
      {
        "type": "fact",
        "title": "Official exit plan",
        "body": "The notice provides export and migration paths for free and paid accounts."
      },
      {
        "type": "inference",
        "title": "Operational dependencies extend the move",
        "body": "Customers must account for domains and payment integrations alongside code."
      }
    ],
    "sources": [
      {
        "label": "Official closure documentation (undated; years corroborated by reporting)",
        "publisher": "Anything",
        "date": "Undated",
        "url": "https://www.anything.com/docs/closure",
        "primary": true
      },
      {
        "label": "Shutdown deadline cross-check",
        "publisher": "Shutdown Watch",
        "date": "2026-12-10",
        "url": "https://shutdownwatch.com/shutdowns/anything/",
        "primary": false
      }
    ]
  },
  "zh": {
    "capitalLabel": "未披露",
    "sectorLabel": "AI 应用构建平台",
    "statusLabel": "已宣布结束应用构建与托管",
    "summary": "Anything 官方文档分别列出编辑、托管和导出期限。12 月 6 日为本次核验到的最早新闻报道日期，官方页面未署日期。",
    "cause": "停服文档未解释具体经营原因。",
    "lesson": "托管构建平台的退出方案应覆盖应用及其运行依赖。",
    "timeline": [
      {
        "year": "2026 年 12 月 11 日",
        "title": "编辑截止",
        "body": "按安排，已发布应用暂时继续在线。"
      },
      {
        "year": "2027 年 1 月 4 日",
        "title": "托管截止",
        "body": "应用计划下线，导出仍保留。"
      },
      {
        "year": "2027 年 3 月 4 日",
        "title": "删除期限",
        "body": "未迁移或导出的项目数据计划删除。"
      }
    ],
    "findings": [
      {
        "type": "fact",
        "title": "官方提供退出路径",
        "body": "通知为免费和付费账户提供导出及迁移方案。"
      },
      {
        "type": "inference",
        "title": "迁移还涉及运行依赖",
        "body": "域名和支付集成也需要纳入迁移安排。"
      }
    ],
    "sources": [
      {
        "label": "官方停服文档（未署日期，年份经报道交叉核验）",
        "publisher": "Anything",
        "date": "Undated",
        "url": "https://www.anything.com/docs/closure",
        "primary": true
      },
      {
        "label": "Shutdown deadline cross-check",
        "publisher": "Shutdown Watch",
        "date": "2026-12-10",
        "url": "https://shutdownwatch.com/shutdowns/anything/",
        "primary": false
      }
    ]
  }
};
  if (!window.AUTOPSY_CASES_2026.some(existing => existing.id === item.id)) {
    window.AUTOPSY_CASES_2026.push(item);
  }
})();
