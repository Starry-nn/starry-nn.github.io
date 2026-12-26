/* Bilingual pairs share the same links, order, project keys and dates. */
const projects = [
  {
    id:'orbit', name:'Orbit', scope:['Creator discovery · AI product','创作者匹配 · AI 产品'],
    role:['Google Hackathon, project lead · 2026','Google 黑客松，项目负责人 · 2026'],
    question:['What would make a marketer trust a creator recommendation?','推荐一位创作者时，什么能让品牌方相信这个判断？'],
    story:[
      ['A score is quick to scan and hard to defend in a client meeting. I designed a mobile feed that puts each creator’s work next to the reasoning behind the match.','一个分数很容易扫一眼，却很难在客户会上说明推荐理由。我设计了一个手机端信息流，把创作者的作品和匹配依据放在一起。'],
      ['In the prototype, a recommendation can point to a particular moment, like the product setup at 03:22. A marketer can save that detail with the shortlist and use it to draft a brief. They review the outreach before it goes out.','在原型里，每条推荐都可以落到具体的视频片段，比如 03:22 的产品展示。营销人员可以把片段和理由一起存入候选名单，接着起草合作简报。联系创作者之前，文案仍由人确认。']
    ],
    links:[['../orbit-creator-match-demo/','Try the prototype','体验产品原型'],['../orbit-creator-match-demo/demo/orbit-guided-tour.mp4','Watch 37s tour','观看 37 秒演示']]
  },
  {
    id:'signal', name:'SIGNAL', scope:['AI industry research · China & global','AI 行业追踪 · 中国与全球'],
    role:['Independent research tool · 2026','独立研究工具 · 2026'],
    question:['Did the company do three things this week, or did three people report the same thing?','一家公司本周做了三件事，还是同一件事被报道了三次？'],
    story:[
      ['That distinction gets lost in a busy feed. I built SIGNAL around companies. Releases, research, and funding sit together, with the source attached to each entry.','刷信息流时，这两种情况很容易混在一起。我把 SIGNAL 的基本单位定为公司，在同一家公司下面归集产品发布、研究进展和融资，保留每条记录的来源。'],
      ['I can start with a company, check a GitHub release, then compare it with what the team said on X. The weekly archive lets me go back and see when a change first appeared.','从公司出发，可以先看 GitHub 上的版本更新，再对照团队在 X 上的表述。回到每周存档，还能查到某个变化最早出现在什么时候。']
    ],
    links:[['../signal-weekly/','Open SIGNAL · 中文','浏览 SIGNAL'],['../signal-weekly/#companies','Company map','查看公司地图']]
  },
  {
    id:'autopsy', name:'Startup Autopsy', scope:['Venture research · Bilingual archive','创投研究 · 双语档案'],
    role:['Research, writing and product design · 2026','研究、写作与产品设计 · 2026'],
    question:['What happens when your investors are also your route to market?','当投资人也掌握着产品进入市场的渠道，会发生什么？'],
    story:[
      ['In the Argo AI case, Ford and Volkswagen backed the company and provided its path into vehicles. In 2022, both stepped away. I put the public record in chronological order before writing my interpretation.','在 Argo AI 的案例里，福特和大众既是投资方，也是技术进入量产汽车的关键渠道。2022 年，双方决定退出。我先按时间整理公开记录，再写自己的判断。'],
      ['My reading is that losing those partners threatened both funding and distribution at once. I label that as an inference. Readers can inspect the sources and compare this case with others in the archive.','我的理解是，失去这两家伙伴，资金和商业化渠道可能会同时中断。档案把这句话标为推断，读者可以检查来源，也能选取其他案例并排比较。']
    ],
    links:[['../startup-autopsy/#case=argo-ai','Read the Argo AI case','阅读 Argo AI 案例'],['../startup-autopsy/','Browse archive','浏览全部档案']]
  },
  {
    id:'sync', name:'Adaptive Sync', scope:['Workflow design · Interactive prototype','工作流设计 · 交互原型'],
    role:['Product concept for Slack and Asana · 2026','面向 Slack 和 Asana 的产品概念 · 2026'],
    question:['How does a casual “I’m blocked” in Slack reach the people whose deadlines depend on it?','Slack 里的一句「我卡住了」，怎么让后面排期受影响的人及时知道？'],
    story:[
      ['I designed a flow that picks up ownership, dates, and blockers in a conversation and proposes an Asana update. The person responsible can review the change in context.','我设计的流程会从对话中识别负责人、日期和阻碍，生成一条待确认的 Asana 更新。负责人可以回看原始对话，再决定是否接受。'],
      ['In the demo, a teammate has waited three days for production access. Two other tasks depend on their work. The alert names both so the team can decide whether to chase access or change the plan.','演示里，一位成员等了三天还没拿到生产环境权限。系统指出哪两项后续任务会受影响，团队就能判断应该先催权限，还是重排计划。']
    ],
    links:[['../asana-adaptive-sync/','Run the demo','打开交互演示']]
  },
  {
    id:'wavo', name:'Wavo! Open Course', scope:['AI education · Partnerships','AI 公开课 · 合作项目'],
    role:['Deputy project lead · 2024','项目副负责人 · 2024'],
    question:['How do you turn four partners’ expertise into one course a beginner can follow?','四家合作方各有所长，怎样把内容串成一门新手跟得上的课？'],
    story:[
      ['I co-led an open course with Volcano Engine, ZhenFund, Zhipu AI, and Devv.ai for people without technical training. We started with writing a prompt and worked up to coordinating several AI agents.','我参与主导了一门面向非技术人群的公开课，合作方包括火山引擎、真格基金、智谱 AI 和 Devv.ai。课程从写一条提示词开始，逐步过渡到多个智能体协作。'],
      ['I worked on the curriculum and coordinated speakers, scheduling, live sessions, promotion, and the learner community. The hardest editorial decision was what each class could safely assume the previous one had taught.','我参与课程设计，协调嘉宾、排期、直播、宣传和学员社群。打磨内容时，最费心的是判断每一节课开始前，能假设听众已经学会了什么。']
    ],
    links:[['https://mp.weixin.qq.com/s/0VYOR1ZFb41HbA2wt7oznQ','Course story · 中文','查看课程报道']]
  },
  {
    id:'town', name:'Starry Town', scope:['Interactive portfolio · 3D world','互动个人网站 · 3D 世界'],
    role:['Personal project · 2026','个人项目 · 2026'],
    question:['What if you could walk through someone’s résumé?','如果可以走进一个人的简历呢？'],
    story:[
      ['I built a small bilingual island where a visitor can wander between my projects, jobs, and life outside work. The same material is available in a quick view for anyone short on time.','我把自己的项目、工作和日常生活放进了一座中英双语的小岛。你可以漫无目的地走走，赶时间也能切到速览模式。'],
      ['Find the Showcase across the river, visit the guest board to design a resident, or stop to fish. The island keeps your place in your browser so you can pick up where you left off.','过河去展厅看作品，到留言板设计自己的小人，或者停下来钓鱼。小岛会在浏览器里记住进度，下次回来可以接着逛。']
    ],
    links:[['../starry-town/','Visit the island','去小岛逛逛']]
  }
];
const roles = [
  {
    org:['Monolith Capital','砺思资本 Monolith'], title:['Investment & Investment Operations Intern','投资与投资运营实习生'],
    time:['Dec 2025 – Present · Beijing','2025.12 至今 · 北京'],
    text:['I research foundation models, agents and AI applications. Before a founder call, I map the team and its closest competitors. Afterward, I separate what we learned from what still needs a source. I also designed a startup tracker the investment team uses across projects.','我研究基础模型、智能体和 AI 应用。与创始人交流前，我会梳理团队背景和最接近的竞品。聊完再把已确认的内容和还需要验证的问题分开。我也为投资团队设计了一个跨项目使用的公司追踪工具。']
  },
  {
    org:['Manus AI','Manus AI'], title:['New York Fellow & Campus Ambassador','纽约 Fellow 与校园大使'],
    time:['2026 · New York','2026 · 纽约'],
    text:['I joined the Campus Ambassador program in January and became a New York Fellow in November. I’m interested in the moments when someone trying an agent for the first time decides to trust it with a real task.','1 月入选校园大使项目，11 月成为纽约 Fellow。我关心的是，一个第一次接触智能体的人，会在什么时刻愿意把真实任务交给它。']
  },
  {
    org:['Crossing Media','十字路口 Crossing'], title:['Editorial & Content Operations Intern','编辑与内容运营实习生'],
    time:['Apr – Sep 2025 · Shanghai','2025.04 – 09 · 上海'],
    text:['I researched AI companies for newsletters, feature stories, and podcast companion pieces. I revised how we checked facts, reviewed drafts, and handed off stories. The team’s production efficiency improved by about 40%.','我为 AI 简报、深度文章和播客配套内容做公司研究，也重新梳理了事实核查、审稿和交接流程。团队内容生产效率提升了约 40%。']
  },
  {
    org:['Linear Capital','线性资本 Linear'], title:['Venture Platform & Marketing Operations Intern','创投平台与市场运营实习生'],
    time:['Nov 2024 – Apr 2025 · Shanghai','2024.11 – 2025.04 · 上海'],
    text:['I turned founder interviews and discussions from YC and a16z into topics for our team and community. For a Demo Day with more than 100 attendees, I helped coordinate guests, partners, event materials and follow-up.','我跟踪 YC、a16z 的讨论和创始人访谈，为团队与创业者社群准备选题。我还参与了百人以上的 Demo Day，负责嘉宾与合作方协调、现场物料和会后跟进。']
  },
  {
    org:['36Kr · Waves','36氪 · Waves'], title:['Media Operations Intern','媒体运营实习生'],
    time:['Jun – Oct 2024 · Beijing','2024.06 – 10 · 北京'],
    text:['I covered AI startups and venture deals and helped grow the Xiaohongshu channel to 10,000+ followers. Our top post reached over 400,000 views. I also researched overseas markets and tailored company visits around the questions founders had about expansion.','我做 AI 创业和投融资内容，参与将小红书账号做到一万多粉丝，最高单篇浏览量超过 40 万。我还为企业出海项目做市场调研，围绕创业者的具体问题安排走访。'],
    link:['https://mp.weixin.qq.com/s/zEojryWXUlqI9le5rpOWgA','Waves Odyssey · 中文','查看 Waves Odyssey']
  }
];
