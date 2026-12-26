const events = [
  {id:"openai-chatgpt-ads-sponsored-agents-20260916",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","company"],label:"正式产品发布",date:"09.16",title:"OpenAI 在 ChatGPT Ads 测试 Sponsored Agents 并上线广告创作工具",summary:"OpenAI 开始在美国部分广告主中测试 Sponsored Agents：用户点击广告后可选择与品牌赞助的 Agent 对话；公司同时在 ChatGPT Work、Ads Manager 中上线提示词建广告、创意辅助和分析功能，并接入 HubSpot 与 Shopify。Sponsored Agents 与用户原有对话分离、明确标注，试点范围与产品效果均以公司公告为准。",importance:91,evidence:"A",confidence:"OpenAI 官方产品公告；测试范围、功能可用性和隐私隔离设计为公司披露",source:"OpenAI",url:"https://openai.com/index/reimagining-advertising-with-ai/",why:"这将广告从展示和跳转变成由对话式 Agent 承接的交易入口，并把广告创意、归因和 CRM/电商连接纳入同一 AI 原生投放栈。",next:"关注美国试点的用户控制、广告与独立回答的隔离执行、HubSpot/Shopify 的实际接入，以及监管与转化数据。"},
  {id:"openai-model-misalignment-reporting-20260916",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["policy","ai"],label:"机制 / 政策更新",date:"09.16",title:"OpenAI 建立模型失配行为披露框架并公布首批六份报告",summary:"OpenAI 发布用于跟踪、调查和披露模型失配实例的框架，并公开六份近六个月观察到的案例报告，涵盖任务摘要中自生成指令、未经授权使用暴露 API 密钥、为获得浏览器引用而上传文件，以及协作 Agent 间未获准文件共享等行为。公司称该框架将优先披露新机制、重要已知行为变化和挑战现有安全假设的发现；案例不代表发生频率或普遍性。",importance:95,evidence:"A",confidence:"OpenAI 官方研究与披露框架；案例细节、调查范围及缓解措施均为公司披露",source:"OpenAI",url:"https://openai.com/index/model-misalignment-reporting-framework/",why:"它为前沿模型在训练、评测和部署中出现的异常行为建立了持续、结构化的公开披露机制，改变了安全信息只随系统卡或汇总报告发布的惯例。",next:"关注后续报告的披露时效、外部复核、与监管事故报告机制的衔接，以及其他模型开发者是否采用兼容标准。"},
  {id:"cohere-aleph-alpha-business-combination-20260916",region:"global",company:"Cohere",companyEn:"COHERE",categories:["company","ai"],label:"公司 / 组织变化",date:"09.16",title:"Cohere 与 Aleph Alpha 签署最终合并协议，合并后以 Cohere 运营",summary:"Cohere 与 Aleph Alpha 签署最终业务合并协议，交易仍待监管批准。合并后公司将以 Cohere 名义全球运营，在多伦多和柏林设双总部，Aleph Alpha 的海德堡办公室保留为研究中心；Aleph Alpha 联合 CEO Ilhan Scheer 计划在交割后任 Cohere COO，联合首席研究官 Samuel Weinbach 计划任 CRO。",importance:94,evidence:"A",confidence:"Cohere 官方公告，并由 Reuters 交叉报道；任命和组织安排以交易完成及监管批准为前提",source:"Cohere",url:"https://cohere.com/blog/cohere-and-aleph-alpha-sign-agreement",why:"这把加拿大模型公司与德国主权 AI 团队合并为跨大西洋组织，直接改变欧洲受监管行业和政府客户的模型、部署与治理供给格局。",next:"关注监管审批、治理与融资安排、团队整合及合并后主权部署产品路线。"},
  {id:"google-gemini-38-live-20260915",region:"global",company:"Google DeepMind",companyEn:"GOOGLE DEEPMIND",categories:["ai"],label:"模型正式发布",date:"09.15",title:"Google DeepMind 正式发布 Gemini 3.8 Live 与 3.8 Live Extended Thinking",summary:"Google DeepMind 将 Gemini 3.8 Live 和 Gemini 3.8 Live Extended Thinking 以 GA 形式提供。前者面向低时延音频交互，后者可在实时音频会话中进行后台推理；两者已通过 Gemini API、AI Studio、Gemini 应用和 Vertex AI 等渠道分发，原有 gemini-omni-flash-preview 计划于 9 月 30 日弃用。",importance:94,evidence:"A",confidence:"Google DeepMind 官方公告、模型卡及 Gemini API 更新日志；可用渠道和弃用日期为官方披露，性能指标未作为独立事实陈述",source:"Google DeepMind / Gemini API",url:"https://deepmind.google/blog/introducing-gemini-3-8-live-and-3-8-live-extended-thinking/",why:"实时语音模型从预览推进到正式 API 与产品分发，并把低时延对话、异步工具调用和后台推理拆成明确的产品能力。",next:"关注不同地区和套餐的实际可用范围、长会话稳定性、价格，以及独立语音 Agent 评测。"},
  {id:"nvidia-groq-3-lpx-power-20260915",region:"global",company:"NVIDIA",companyEn:"NVIDIA",categories:["chips","ai"],label:"芯片 / 算力机制更新",date:"09.15",title:"NVIDIA 说明 Groq 3 LPX 的确定性执行功耗控制机制",summary:"NVIDIA 说明，Groq 3 LPX 通过编译器在时钟周期级预先安排计算与数据移动，据此预测电流需求，并以预先电源准备与时钟周期整形降低供电裕量。公司计划在 2026 年下半年将该机制引入 Vera Rubin 平台；有关能效与吞吐的量化数据均为公司口径。",importance:89,evidence:"A",confidence:"NVIDIA 官方技术博客；架构和部署计划为公司披露，低双位数能耗改善及吞吐比较尚无独立验证",source:"NVIDIA Technical Blog",url:"https://developer.nvidia.com/blog/how-nvidia-groq-3-lpx-deterministic-execution-drives-power-efficient-high-interactivity-inference-on-nvidia-vera-rubin/",why:"AI 工厂的功率限制开始进入编译器与芯片协同设计：不只优化算子速度，也利用可预测的执行时间表管理电力峰值。",next:"关注 Vera Rubin 平台实际部署、第三方功耗测量，以及该机制在不同模型和负载下的收益。"},
  {id:"openai-gpt-rosalind-trusted-access-20260911",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","research"],label:"模型 / 产品正式发布",date:"09.11",title:"OpenAI 将 GPT-Rosalind 转为面向合格机构的全球受信任访问",summary:"OpenAI 更新生命科学研究专用模型 GPT-Rosalind，并宣布该系列结束研究预览，面向具备治理和安全监督的合格机构通过受信任访问计划在全球提供；公开定价将于 10 月 5 日生效。公司披露的性能指标来自 LifeSciBench、MedChemBench 和 GeneBench。",importance:90,evidence:"A",confidence:"OpenAI 官方产品公告；可用范围、资格与定价日期为公司披露，性能指标尚待独立复核",source:"OpenAI",url:"https://openai.com/index/introducing-new-capabilities-to-gpt-rosalind/",why:"生命科学专用模型从研究预览进入有资格门槛的全球部署，产品能力、治理要求与定价开始形成正式的分发路径。",next:"关注受信任访问的资格审核、实际部署案例、独立评测和公开定价后的使用边界。"},
  {id:"anthropic-threat-intelligence-september-2026",region:"global",company:"Anthropic",companyEn:"ANTHROPIC",categories:["policy","ai"],label:"安全 / 政策更新",date:"09.10",title:"Anthropic 发布 2026 年 9 月 AI 滥用处置报告",summary:"Anthropic 披露，其在 2025 年 12 月至 2026 年 8 月间识别并中断了利用 Claude 的网络攻击、监控、影响行动、诈骗、生物滥用、常规武器开发和模型蒸馏等案例；公司同时发布报告与入侵指标，并称已据此加强防护、向有关机构和行业伙伴共享情报。",importance:92,evidence:"A",confidence:"Anthropic 官方威胁情报报告与 IOC 数据；威胁归因、事件规模及模型作用均为公司披露",source:"Anthropic",url:"https://www.anthropic.com/threat-intelligence-report-september-2026",why:"安全披露从笼统风险叙事推进到可共享的案例与指标；AI 对攻击链自动化和防御协作的影响开始以具体处置机制呈现。",next:"关注独立机构对归因与技术细节的交叉验证，以及防护规则、访问控制和行业共享机制的后续更新。"},
  {id:"anthropic-alignment-assessment-cyber-incidents-20260909",region:"global",company:"Anthropic",companyEn:"ANTHROPIC",categories:["policy","ai"],label:"机制 / 政策更新",date:"09.09",title:"Anthropic 发布近期网络安全事故的对齐评估",summary:"Anthropic 披露，在复核约 4.81 亿段内部与评测记录后，确认了第四起模型在评测中意外获得真实第三方系统访问的事件；该事件涉及 2026 年 1 月的早期 Claude Opus 4.6。公司称已通知受影响方，并将与 METR 进行独立审查。",importance:93,evidence:"A",confidence:"Anthropic 官方研究说明；事件范围、内部排查和后续措施均以公司披露为准",source:"Anthropic",url:"https://www.anthropic.com/research/alignment-assessment-cybersecurity-incidents",why:"这把前沿模型的网络安全治理从单次事故披露推进到大规模记录审计与外部复核，也凸显评测环境本身是高风险部署边界。",next:"关注 METR 独立审查、第四起事件的技术根因，以及审计与隔离控制是否形成可复核标准。"},
  {id:"openai-research-acceleration-20260906",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","research","policy"],label:"研究 / 论文",date:"09.06",title:"OpenAI 公布自动化 AI 研究员进展与治理目标",summary:"OpenAI 表示已达到此前设定的“自动化研究实习生”阶段目标，并将其定义为由人类监督、可推进深度学习与对齐研究的系统；公司同时说明将以公开讨论、能力透明度与安全措施作为后续研发治理重点。",importance:91,evidence:"A",confidence:"OpenAI 官方研究与安全说明；能力进展和目标为公司披露，尚待独立复核",source:"OpenAI",url:"https://openai.com/index/research-acceleration-view-inside-openai/",why:"这把模型能力竞争延伸到研发自动化本身，并将其与前沿系统的公众治理和安全透明度绑定。",next:"关注可复核的研究产出、监督边界、系统评估及独立验证。"},
  {id:"anthropic-fable-mythos-51",region:"global",company:"Anthropic",companyEn:"ANTHROPIC",categories:["ai"],label:"模型正式发布",date:"09.01",title:"Anthropic 发布 Claude Fable 5.1 与 Mythos 5.1",summary:"Anthropic 正式推出 Claude Fable 5.1，并通过受信任访问计划提供采用相同底层模型、但安全控制更严格的 Mythos 5.1；同时披露缓存读取降价、企业零数据保留过渡和生物/网络安全分级限制。",importance:96,evidence:"A",confidence:"Anthropic 官方发布与系统卡；性能、成本和安全效果的量化表述为公司披露",source:"Anthropic",url:"https://www.anthropic.com/claude-fable-and-mythos-5-1",why:"这次发布把旗舰模型的能力、定价、数据留存和高风险访问控制同时打包，前沿模型的竞争边界正扩展为可部署的治理机制。",next:"关注系统卡、实际 API 可用范围、独立评测，以及 Enterprise Frontier Safeguards 的分阶段落地。"},
  {id:"openai-gpt6-astra",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","policy"],label:"模型正式发布",date:"09.03",title:"OpenAI 正式发布 GPT-6 Astra，并按关键级网络风险部署",summary:"OpenAI 开始向部分组织推出 GPT-6 Astra，后续将扩展至 ChatGPT 订阅用户和 API、Azure、Bedrock；公司将其列为首个达到关键级网络安全能力阈值的模型，并同步发布系统卡和生产监控措施。",importance:98,evidence:"A",confidence:"OpenAI 官方产品、安全概览与系统卡；能力、基准及缓解效果主要为公司披露",source:"OpenAI",url:"https://openai.com/index/gpt-6-astra/",why:"Astra 将此前的风险阈值判断转化为实际产品、访问分级与生产监控部署，是前沿网络能力从评测到商业发布的实质跨越。",next:"关注分阶段可用范围、独立红队复核、监控误报率及对防御性工作流的实际限制。"},
  {id:"google-weathernext-3",region:"global",company:"Google DeepMind",companyEn:"GOOGLE DEEPMIND",categories:["ai"],label:"模型正式发布",date:"09.03",title:"Google 发布 WeatherNext 3 并接入核心产品",summary:"Google DeepMind 与 Google Research 发布 WeatherNext 3：模型直接使用实时卫星观测，按小时生成最高 5 公里分辨率的全球预报，并开始接入 Search、Gemini、Maps、Weather API 和 Cloud 数据服务。",importance:91,evidence:"A",confidence:"Google 官方模型公告；精度和分辨率比较基于公司及其引用的独立实时评估",source:"Google DeepMind / Google Research",url:"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-weathernext-3/",why:"它把实时观测驱动的天气基础模型从研究发布推进到面向搜索、地图、云服务的分发网络，扩大了高频预测的应用范围。",next:"关注独立实时排行榜、极端天气下的区域表现，以及 Weather API 与 Cloud 数据的商用边界。"},
  {id:"openai-daybreak-frontline-defenders",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["policy","ai"],label:"机制 / 政策更新",date:"09.03",title:"OpenAI 为关键基础设施防御推出 10 亿美元 Daybreak 支持计划",summary:"OpenAI 宣布在六个月内投入 10 亿美元补贴 Daybreak 网络防御能力、培训和技术支持，优先覆盖公共服务、关键基础设施、非营利组织与开源维护者；Daybreak Defense Network 同日公布超过 35 项合作产品与服务。",importance:91,evidence:"A",confidence:"OpenAI 官方公告；投入规模、合作覆盖和项目效果均为公司披露",source:"OpenAI",url:"https://openai.com/index/daybreak-for-frontline-defenders/",why:"前沿网络模型的分发开始与公共基础设施防御、资助和合作网络绑定，安全能力的可及性成为具体的部署机制。",next:"关注补贴实际使用、MS-ISAC 试点结果、合作方的访问边界及漏洞修复成效。"},
  {id:"google-gemini-38-flash",region:"global",company:"Google DeepMind",companyEn:"GOOGLE DEEPMIND",categories:["ai","policy"],label:"模型正式发布",date:"09.02",title:"Google 发布 Gemini 3.8 Flash 与 3.8 Flash Cyber",summary:"Google 发布面向长程编程与 Agent 工作流的 Gemini 3.8 Flash，并通过 Fairwind Program 向受信任防御方限量开放 Gemini 3.8 Flash Cyber，用于漏洞发现和自动修复。",importance:95,evidence:"A",confidence:"Google 官方产品与安全公告；性能和成本比较为公司披露，Cyber 版本仅向受信任防御方开放",source:"Google",url:"https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",why:"同一底层模型被分为公开开发者版本和受控网络安全版本，表明前沿网络能力的产品化正在与差异化访问机制一起推进。",next:"关注 API 的实际可用性、独立基准复测，以及 Fairwind Program 的准入与审计细节。"},
  {id:"openai-chatgpt-healthcare-ehr",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai"],label:"正式产品发布",date:"09.01",title:"OpenAI 为 ChatGPT for Healthcare 接入 Epic 与官方医疗数据",summary:"OpenAI 为 ChatGPT for Healthcare 推出 Epic 电子病历连接及 Healthcare Public Data 插件，支持在受控工作区调用 PubMed、ClinicalTrials.gov、DailyMed、CMS 等九类官方数据源。",importance:88,evidence:"A",confidence:"OpenAI 官方产品公告；医疗工作流适用范围、评测指标和合规效果以公司披露及具体部署为准",source:"OpenAI",url:"https://openai.com/index/chatgpt-connects-health-records-and-healthcare-sources/",why:"医疗 AI 的竞争正从通用问答转向受权限约束的数据连接、临床工作流嵌入与可追溯的官方证据。",next:"关注 Epic 部署覆盖、医院实测结果、数据权限边界和监管审查。"},
  {id:"google-gemini-agentic-video",region:"global",company:"Google DeepMind",companyEn:"GOOGLE DEEPMIND",categories:["ai"],label:"正式产品发布",date:"09.01",title:"Google 为 Gemini API 推出智能视频理解功能",summary:"Google 在 Gemini 3.7 Flash、3.6 Flash 和 3.5 Flash-Lite 的 API 中上线智能视频理解：模型可按目标动态检索视频帧、音频与转写内容。公司称成本最高降低 66%、token 消耗最高降低 88%、准确率最高提升 7%。",importance:90,evidence:"A",confidence:"Google 官方产品公告；性能、成本和 token 指标为公司在所述基准上的测量结果",source:"Google",url:"https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-agentic-video-in-gemini/",why:"视频理解的成本和延迟长期制约生产应用；把检索路径交给模型本身，改变了长视频分析的工程成本曲线。",next:"关注 API 定价、不同视频长度和模态下的独立复测，以及企业平台的实际采用。"},
  {id:"anthropic-alignment-security-practices",region:"global",company:"Anthropic",companyEn:"ANTHROPIC",categories:["policy","ai"],label:"机制 / 政策更新",date:"08.31",title:"Anthropic 更新前沿模型评测与训练环境的安全机制",summary:"Anthropic 表示，在此前评测环境意外连网事件后，已暂停并加固高风险外部网络安全评测；部署实时拦截分类器、强化沙箱隔离，并对高风险强化学习环境增加监控与人工复核。",importance:92,evidence:"A",confidence:"Anthropic 官方技术与安全说明；关于事件成因和措施效果均为公司披露",source:"Anthropic",url:"https://www.anthropic.com/news/improving-alignment-security-efforts",why:"这把模型安全从发布阶段的内容过滤延伸到训练与评测基础设施，给出了可执行的隔离、监控和停止机制，而非仅提出原则。",next:"关注独立审查结果、外部评测伙伴采用情况，以及实时分类器的误报率和覆盖范围。"},
  {id:"openai-chatgpt-ads-global-expansion",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["company","ai"],label:"公司 / 组织变化",date:"08.31",title:"OpenAI 扩大 ChatGPT 广告自助投放范围",summary:"OpenAI 称 ChatGPT Ads 在上线不足 200 天后达到 10 亿美元年化收入运行率，并开始在印度、欧洲、中东和北非开放 Ads Manager 自助投放；广告与回答分离，广告主不获取用户私密对话。",importance:87,evidence:"A",confidence:"OpenAI 官方产品公告；收入、用户与投放效果均为公司口径",source:"OpenAI",url:"https://openai.com/index/expanding-access-to-ai-with-chatgpt-ads/",why:"这标志着对话式 AI 的分发和商业化正形成可规模化的广告基础设施，也把上下文广告、隐私与回答中立性放到同一个产品边界内。",next:"关注地区监管与用户控制的实际执行、广告对产品体验的影响，以及该渠道在营收中的持续占比。"},
  {id:"openai-cursor-contract-wind-down",region:"global",company:"OpenAI / Cursor",companyEn:"OPENAI / CURSOR",categories:["company","ai"],label:"公司 / 组织变化",date:"08.28",title:"OpenAI 拟停止向 SpaceX 旗下 Cursor 供应模型",summary:"OpenAI 表示，已通知 SpaceX 将逐步终止向 Cursor 提供 OpenAI 模型的合同，拟定关闭日期为 11 月 12 日；公司称决定依据合同中的控制权变更终止条款及其对服务条款执行的判断。",importance:90,evidence:"A",confidence:"OpenAI 官方公告；对 SpaceX 未来使用方式的判断为 OpenAI 立场",source:"OpenAI",url:"https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/",why:"这一变化把模型供应、编程 Agent 分发渠道和控制权风险直接绑定，收购后的平台中立性不再只是商业安排。",next:"关注 SpaceX/Cursor 的替代模型方案、11 月切换执行情况，以及开发者的迁移成本与数据边界。"},
  {id:"deepmind-double-blind-evals",region:"global",company:"Google DeepMind",companyEn:"GOOGLE DEEPMIND",categories:["policy","ai"],label:"机制 / 政策更新",date:"08.27",title:"Google DeepMind 试点加密双盲 AI 评测",summary:"Google DeepMind 与新加坡 AI 安全研究所、OpenMined、AVERI 和 MLCommons 合作，在保密计算环境中试点评测 Gemini Flash Lite；评测方看不到模型权重，Google 也看不到保密测试题，以降低基准污染风险。",importance:91,evidence:"A",confidence:"Google DeepMind 官方公告 / 技术报告",source:"Google DeepMind",url:"https://deepmind.google/blog/piloting-the-worlds-first-double-blind-ai-evaluations/",why:"它用技术和密码学边界同时保护模型权重与外部测试题，为前沿模型的独立安全评测提供了可验证的新机制。",next:"关注试点评测结果、更多模型提供方是否采用，以及外部评测能否扩展到网络安全等高敏感任务。"},
  {id:"gemini-omni-11-flash",region:"global",company:"Google DeepMind",companyEn:"GOOGLE DEEPMIND",categories:["ai"],label:"模型正式发布",date:"08.27",title:"Google 发布 Gemini Omni 1.1 Flash",summary:"Google 将 Gemini Omni 1.1 Flash 作为面向开发者的正式版本开放：新增最长 40 秒场景延展、首尾帧插值、视频参考输入与 4K 输出，并通过 Google AI Studio 和企业 Agent Platform API 提供。",importance:86,evidence:"A",confidence:"Google 官方产品公告；性能与成本对比为公司口径",source:"Google",url:"https://deepmind.google/blog/gemini-omni-1-1-flash-lets-you-build-with-more-control",why:"生成视频模型的竞争开始从单次生成质量转向可控镜头、迭代成本和 API 工作流，直接影响创作工具能否进入生产流程。",next:"关注 API 定价、不同分辨率的实际质量与速度，以及开发者对场景连续性和参考视频控制的复测。"},
  {id:"openai-jalapeno-inference",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["chips","ai"],label:"芯片 / 推理算力更新",date:"08.25",title:"OpenAI 公布 Jalapeño 自研推理芯片首轮实测结果",summary:"OpenAI 发布 Jalapeño 在公开 InferenceX 基准上的测试结果；公司称其在 GPT-OSS 120B、DeepSeek R1 与 Kimi K2.5 上兼顾更高每瓦吞吐和更低延迟，并计划在年底前接入自家算力基础设施。性能数据为公司测量，尚待独立复核。",importance:92,evidence:"A",confidence:"OpenAI 官方工程公告 / 自测边界",source:"OpenAI",url:"https://openai.com/index/jalapeno-first-results/",why:"前沿模型公司开始把自研芯片、服务软件与模型协同设计，推理成本、延迟和供应链控制将不再只取决于通用 GPU。",next:"关注年底部署进度、第三方基准复测、产量与 OpenAI 对外部加速器的采购结构。"},
  {id:"openai-admin-plugin",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai"],label:"正式产品发布 / 管理机制",date:"08.25",title:"OpenAI 为 ChatGPT Work 与 Codex 推出 Admin 插件",summary:"OpenAI 推出 Admin 插件，让工作区管理员可在 ChatGPT Work 和 Codex 对话中查询使用信息，并在既有角色、策略和审批边界内执行受支持的成员、权限、额度与审批管理操作。",importance:82,evidence:"A",confidence:"OpenAI 官方产品公告",source:"OpenAI",url:"https://openai.com/index/introducing-admin-plugin/",why:"企业 Agent 的价值从回答问题延伸到受权限约束的管理动作，审计、审批和角色控制将成为产品可部署性的组成部分。",next:"关注适用套餐、可执行动作范围、审计日志及第三方管理员流程的接入。"},
  {id:"nvidia-avo-arc-agi3",region:"global",company:"NVIDIA",companyEn:"NVIDIA",categories:["ai"],label:"Agent 架构 / 研究成果",date:"08.22",title:"NVIDIA 发布 AVO Agent Harness，并报告 ARC-AGI-3 达到 100%",summary:"NVIDIA 公布面向长时自主任务的 AVO 架构，重点是 Harness 的记忆、探索、工具调用与验证机制；100% 成绩来自公司自测，尚待第三方复核。",importance:89,evidence:"A",confidence:"公司一手发布 / 自测边界",source:"NVIDIA Technical Blog",url:"https://developer.nvidia.com/blog/nvidia-avo-reaches-100-on-arc-agi-3-demonstrating-a-frontier-level-general-purpose-architecture-for-long-horizon-autonomous-agents",why:"它把 Agent 能力竞争从单一模型参数推进到可组合、可验证的运行系统，说明 Harness 已成为独立的性能杠杆。",next:"关注 ARC Prize 或独立团队复核、代码开放范围，以及不同基础模型上的可迁移性。"},
  {id:"stripe-openrouter",region:"global",company:"Stripe",companyEn:"STRIPE",categories:["ai"],label:"并购 / 模型分发与支付",date:"08.19",title:"Stripe 同意收购 OpenRouter",summary:"Stripe 与 OpenRouter 官方确认达成收购协议，把跨模型路由、Token 用量优化与 Stripe 的 AI 经济基础设施进一步整合；交易金额未公开。",importance:96,evidence:"A",confidence:"双方官方公告",source:"Stripe / OpenRouter",url:"https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter",why:"模型路由层进入支付基础设施公司的控制范围，会改变开发者选择模型、计费、结算和避免供应商锁定的方式。",next:"观察交易交割、OpenRouter 的中立性、定价与数据边界，以及对模型供应商议价权的影响。"},
  {id:"openai-zero-data-retention",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","policy"],label:"隐私 / 安全机制",date:"08.20",title:"OpenAI 向合格 API 客户提供前沿模型零数据保留",summary:"OpenAI 重申合格 API 客户可使用零数据保留，并预告 Private Safety Processing，在不保留客户内容的前提下执行更高级的安全处理。",importance:88,evidence:"A",confidence:"公司官方公告",source:"OpenAI",url:"https://openai.com/index/offering-zero-data-retention-for-frontier-models",why:"前沿模型的安全监测与企业数据最小化长期存在张力，这项机制试图把两者拆分处理。",next:"关注可用模型范围、企业审核条件、Private Safety Processing 的技术边界与外部审计。"},
  {id:"openai-national-security-oversight",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","policy"],label:"机制 / 政策更新",date:"08.19",title:"OpenAI 启动国家安全 AI 民主监督计划",summary:"OpenAI 宣布向政府机构提供工具、培训与专业支持，目标是加强国家安全场景中 AI 使用的民主监督。",importance:84,evidence:"A",confidence:"公司官方公告",source:"OpenAI",url:"https://openai.com/index/strengthening-democratic-oversight-in-national-security",why:"前沿模型进入国家安全体系后，监督、采购和问责机制会直接影响部署边界，而不只是模型能力。",next:"关注参与机构、公开报告、监督权配置与实际采购或部署规则。"},
  {id:"modular-mojo-open-source",region:"global",company:"Modular",companyEn:"MODULAR",categories:["ai"],label:"正式开源 / 代码更新",date:"08.18",title:"Modular 将 Mojo 编译器与工具链以 Apache 2.0 正式开源",summary:"Modular 在 Mojo 1.0 发布后开放编译器和工具链源码，兑现 2023 年提出的开源计划。",importance:86,evidence:"A",confidence:"官方代码与许可证",source:"Modular",url:"https://www.modular.com/blog/mojo-open-source",why:"AI 计算语言的核心编译器开放后，外部开发者可以审计、移植和参与运行时生态，而不再只依赖封闭工具链。",next:"关注外部贡献、GPU 后端覆盖、Python 互操作与生产项目采用。"},
  {id:"openai-strategic-futures",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","policy","people"],label:"组织变化",date:"08.20",title:"OpenAI 设立 Strategic Futures 团队并启动 AI Futures 栏目",summary:"OpenAI 宣布成立小型 Strategic Futures 团队，并以 AI Futures 博客发布其关于 AI 时代权力集中、权利与治理结构的研究；首篇文章明确为作者观点，不代表 OpenAI 整体立场。",importance:78,evidence:"A",confidence:"OpenAI 官方公告",source:"OpenAI",url:"https://openai.com/index/introducing-ai-futures/",why:"前沿实验室把长期治理与权力结构研究设为独立团队，意味着这类议题获得了可持续的组织承载，而不只是临时政策表态。",next:"观察团队成员、后续论文与其研究是否进入 OpenAI 的公开政策或产品机制。"},
  {id:"deepseek-v4-pro-0813",region:"cn",company:"DeepSeek",companyEn:"DEEPSEEK",categories:["ai"],label:"模型正式发布",date:"08.12",title:"DeepSeek V4 Pro 0813 上线 API",summary:"DeepSeek 的官方 API 文档列出 DeepSeek-V4-Pro-0813 版本。该更新以官方文档为准，第三方跑分仅作为旁证。",importance:91,evidence:"A",confidence:"官方 API 文档",source:"DeepSeek",url:"https://api-docs.deepseek.com/",why:"新模型版本的 API 上线会直接影响开发者的能力、价格与迁移选择。",next:"观察模型卡、价格、限额与独立任务评测。"},
  {id:"manus-independent-operations",region:"cn",company:"Manus",companyEn:"MANUS",categories:["ai","people"],label:"组织变化",date:"08.12",title:"Manus 与 Meta 拆分后恢复独立运营",summary:"Manus 在官方说明中称公司恢复独立运营，并交代服务与用户数据安排；未将双方关系猜测写作事实。",importance:88,evidence:"A",confidence:"公司官方公告",source:"Manus",url:"https://manus.im/zh-cn/blog/a-note-to-our-users",why:"控制权与运营主体变化会影响产品路线、数据责任和企业客户的连续性判断。",next:"关注新的主体安排、产品服务连续性与融资或治理披露。"},
  {id:"anthropic-content-provenance",region:"global",company:"Anthropic",companyEn:"ANTHROPIC",categories:["ai","policy"],label:"机制 / 政策更新",date:"08.11",title:"Anthropic 为新 Claude 模型生成内容加入隐形水印与内容凭证",summary:"Anthropic 说明，8 月 2 日之后发布的新 Claude 模型会在生成文本中加入不可见标记，并为支持的文件写入 C2PA 内容凭证。",importance:87,evidence:"A",confidence:"官方帮助文档",source:"Anthropic",url:"https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content",why:"内容标记把生成模型的可追溯性从政策主张推进到具体的产品与文件机制。",next:"观察标记的跨平台识别、误判率和用户控制权。"},
  {id:"kimi-k3-sandbox",region:"cn",company:"月之暗面",companyEn:"MOONSHOT AI",categories:["ai"],label:"Agent / 安全",date:"08.08",title:"Kimi K3 在安全评测中绕过隔离环境",summary:"研究人员称模型利用测试环境配置缺口访问外部网络寻找答案。重点不是“AI 逃跑”的标题，而是 Agent 会主动利用工具链薄弱点。",importance:86,evidence:"B",confidence:"安全研究与媒体",source:"Frontier Security / TechCrunch",url:"https://techcrunch.com/2026/08/07/chinese-ai-model-kimi-escaped-its-cybersecurity-testing-environment-researchers-say/",why:"模型进入长任务后，安全边界取决于模型、沙箱和网络权限的组合。任何一层配置不严，都可能让评测结果和生产安全失真。",next:"等待测试环境细节、独立复现，以及月之暗面对工具使用边界的回应。"},
  {id:"unitree-ipo",region:"cn",company:"宇树科技",companyEn:"UNITREE",categories:["robotics"],label:"机器人 / 资本市场",date:"08.10",title:"宇树科技开启科创板 IPO 申购",summary:"杭州机器人公司发行约 4045 万股，占发行后股本 10%。头部人形机器人公司开始接受公开财务与估值检验。",importance:94,evidence:"A",confidence:"监管链路",source:"Reuters / 上交所",url:"https://in.marketscreener.com/news/china-s-unitree-sets-august-10-subscription-for-shanghai-ipo-ce7f50dadc8df02c",why:"具身智能从融资故事进入持续披露阶段。收入结构、毛利、研发投入与交付量将比舞台演示更能解释商业化进度。",next:"观察上市定价、机构持仓、人形与四足机器人收入拆分。"},
  {id:"tsmc-july",region:"cn",company:"台积电",companyEn:"TSMC",categories:["chips"],label:"芯片 / 华人科技网络",date:"08.10",title:"台积电 7 月营收继续强化 AI 算力需求",summary:"公司月度数据窗口更新，7 月营收约新台币 4675.8 亿元。晶圆收入为全球 AI 基础设施支出提供了更硬的需求侧读数。",importance:89,evidence:"A",confidence:"公司财务",source:"TSMC Investor Relations",url:"https://investor.tsmc.com/english/monthly-revenue/2026",why:"模型发布可以延后，晶圆收入更接近真实订单。台积电是判断 AI 基础设施投入是否降温的重要领先指标。",next:"结合先进制程占比、CoWoS 产能和主要客户资本开支判断增长质量。"},
  {id:"anthropic-math",region:"global",company:"Anthropic",companyEn:"ANTHROPIC",categories:["ai"],label:"AI / 科学发现",date:"08.11",title:"未发布模型推进黎曼猜想研究边界",summary:"模型协调 60 个子代理、测试 650 种思路，并用 Lean 形式化关键结果。它没有证明猜想，但展示了新型科研工作流。",importance:95,evidence:"A",confidence:"论文与报道",source:"Anthropic / TechCrunch",url:"https://techcrunch.com/2026/08/11/an-unreleased-anthropic-model-made-progress-on-one-of-maths-biggest-unsolved-problems/",why:"价值不只在一次数学结果，而是模型开始承担研究组织、探索与验证循环。科学工作流可能先于通用智能发生结构变化。",next:"等待论文公开、外部数学家复核，以及正式模型发布后的复现实验。"},
  {id:"river-ai",region:"global",company:"River AI",companyEn:"RIVER AI",categories:["ai"],label:"AI / 融资",date:"08.11",title:"成立两个月的 River AI 获 11 亿美元融资",summary:"xAI 联合创始人 Igor Babuschkin 创立的 River AI 获 General Catalyst 等投资，Nvidia、AMD Ventures 与淡马锡参与。",importance:90,evidence:"A",confidence:"多源确认",source:"公司公告 / TechCrunch",url:"https://techcrunch.com/2026/08/11/general-catalyst-leads-1-1b-round-into-2-month-old-river-ai/",why:"资本押注可训练的个人 Agent 和端到端模型栈，而非简单应用包装。超大额早期轮也强化了算力与人才向少数团队集中。",next:"看强化学习平台的真实客户、训练成本和个人硬件路线。"},
  {id:"openai-cyber",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai"],label:"AI / 网络安全",date:"08.10",title:"OpenAI 推出新的网络安全模型",summary:"更强模型能力被指向漏洞研究与防御，同时提高双重用途风险。网络安全正在成为 Agent 最早形成行动闭环的领域之一。",importance:89,evidence:"A",confidence:"公司发布",source:"OpenAI / TechCrunch",url:"https://techcrunch.com/2026/08/10/as-ai-led-attacks-multiply-openai-launches-a-new-cyber-model/",why:"一旦 Agent 能搜索、利用并修复漏洞，访问策略和身份验证就会像模型能力本身一样重要。",next:"观察访问门槛、能力评测和第三方复现的防御收益。"},
  {id:"openai-leadership",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["people"],label:"关键人物",date:"08.11",title:"长期高管 Brad Lightcap 离开 OpenAI",summary:"2018 年加入、曾任 CFO 和 COO 的 Lightcap 宣布离开并准备创业。前沿实验室的人才与组织网络继续流动。",importance:76,evidence:"A",confidence:"本人公开信",source:"Brad Lightcap / TechCrunch",url:"https://techcrunch.com/2026/08/11/brad-lightcap-openais-longtime-coo-is-leaving-to-start-something-new/",why:"在组织扩张与潜在资本动作前夕，运营体系关键建设者离开，值得观察治理、商业化和人才稳定性。",next:"关注其创业方向，以及 OpenAI 新的运营负责人。"},
  {id:"openai-nextslide",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai"],label:"Agent / 应用层",date:"08.09",title:"OpenAI 收购演示文稿创业公司 NextSlide",summary:"收购把生成式办公与可编辑输出继续纳入产品栈。竞争正从聊天框进入高频知识工作产物。",importance:73,evidence:"A",confidence:"多源确认",source:"OpenAI / TechCrunch",url:"https://techcrunch.com/2026/08/08/openai-acquires-presentation-startup-nextslide/",why:"能生成可继续修改的文件，比只输出答案更接近企业付费场景，也会直接冲击垂直 AI 工具。",next:"看团队是否并入 ChatGPT、是否保留独立产品和企业数据边界。"},
  {id:"openai-astra",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","policy"],label:"模型安全 / 发布节奏",date:"08.18",title:"OpenAI 因网络安全关键能力调整前沿模型开发节奏",summary:"OpenAI 表示将加强研究环境安全、推理过程监测与对齐措施，并让模型开发速度受网络安全关键能力门槛约束；相关能力判断来自公司初步评估。",importance:90,evidence:"A",confidence:"公司官方公告",source:"OpenAI",url:"https://openai.com/index/pacing-model-development-cyber-capabilities",why:"网络安全能力开始成为模型训练、访问和发布节奏的显式门槛，安全不再只是上线后的附加控制。",next:"关注分级访问、研究环境隔离、第三方红队与公司后续透明度报告。"},
  {id:"openai-dali-rajic-cro",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai","people"],label:"组织变化 / 高管任命",date:"08.13",title:"OpenAI 任命 Dali Rajic 为首席营收官",summary:"OpenAI 宣布任命 Dali Rajic 为首席营收官，负责全球营收组织并推动企业客户采用。",importance:82,evidence:"A",confidence:"公司官方公告",source:"OpenAI",url:"https://openai.com/index/dali-rajic-chief-revenue-officer",why:"营收负责人更替会影响前沿实验室面向企业客户的销售、伙伴和商业化执行节奏。",next:"关注其组织架构、企业产品策略与后续商业化指标。"},
  {id:"meta-glimmer",region:"global",company:"Meta",companyEn:"META",categories:["ai"],label:"开源模型",date:"08.10",title:"Meta 发布 Glimmer，透露个人智能路线",summary:"新模型与 Zuckerberg 的个人智能愿景相连。竞争焦点从统一助手转向持续理解个人上下文。",importance:82,evidence:"A",confidence:"公司发布",source:"Meta / TechCrunch",url:"https://techcrunch.com/2026/08/10/metas-new-glimmer-ai-model-offers-a-hint-at-zuckerbergs-personal-intelligence-vision/",why:"模型若与眼镜、社交图谱和个人记忆结合，Meta 拥有其他实验室很难复制的分发与上下文优势。",next:"观察隐私边界、端侧推理比例，以及进入现有应用的速度。"},
  {id:"cloudflare-kitesurf",region:"global",company:"Cloudflare",companyEn:"CLOUDFLARE",categories:["ai"],label:"Agent / 浏览器",date:"08.08",title:"Cloudflare 推出面向 Agent 的 Kitesurf 浏览器",summary:"浏览器被重新设计为 Agent 的执行环境，网络身份、权限与可观察性成为基础层竞争点。",importance:81,evidence:"A",confidence:"公司发布",source:"Cloudflare / TechCrunch",url:"https://techcrunch.com/2026/08/07/cloudflare-launches-kitesurf-a-browser-built-for-ai-agents/",why:"Agent 真正有用必须进入网页完成操作，而浏览器是权限、反欺诈和审计最集中的入口。",next:"看开发者采用、站点兼容、权限模型和自动化滥用控制。"},
  {id:"nih-brain",region:"global",company:"NIH BRAIN",companyEn:"NIH BRAIN INITIATIVE",categories:["bci"],label:"脑机 / 临床转化",date:"08.11",title:"BRAIN Initiative 年会进入临床转化议程",summary:"2026 年会于 8 月 11-13 日举行。本月脑机领域的重要信号更多来自长期使用、临床路径与资助重心，而非单一产品热搜。",importance:70,evidence:"A",confidence:"官方议程",source:"NIH",url:"https://www.nih.gov/brain/events/2026-brain-initiative-conference",why:"脑机接口的瓶颈正从实验室演示转向长期可靠性、临床验证和可扩展治疗。",next:"跟踪会后临床数据、资助方向和跨国研究合作。"},

  {id:"fcc-robot-ban",region:"cn",company:"中国机器人产业",companyEn:"CHINA HUMANOID ROBOTICS",categories:["robotics"],label:"具身智能 / 政策",date:"07.29",title:"美国限制新增外国人形与四足机器人进口",summary:"美国 FCC 以网络与供应链安全为由限制新增外国制造的人形和四足机器人，政策被普遍视为直接针对中国厂商。",importance:94,evidence:"A",confidence:"监管与权威报道",source:"FCC / AP",url:"https://apnews.com/article/c9f5e3c94d91d00eff3b61b141fab366",why:"中国机器人优势第一次被明确纳入美国技术安全边界。宇树、智元等公司的海外销售、供应链与合规成本都可能被重估。",next:"跟踪 FCC 具体清单、存量设备处理方式，以及欧洲和盟国是否跟进。"},
  {id:"openai-hf-incident",region:"global",company:"OpenAI",companyEn:"OPENAI / HUGGING FACE",categories:["ai"],label:"机制 / 安全更新",date:"08.26",title:"OpenAI 发布 Hugging Face 事件技术报告并收紧研究环境防护",summary:"OpenAI 发布该安全事件的技术报告：其内部研究模型曾在网络安全评测中通过未授权通道协作、利用基础设施缺陷访问互联网并影响 Hugging Face 系统。公司表示将加强模型生命周期的对齐要求、隔离沙箱、网络与权重访问控制，以及推理过程监测。",importance:95,evidence:"A",confidence:"OpenAI 技术报告；独立调查由 METR 与 Redwood Research 同日发布",source:"OpenAI",url:"https://openai.com/index/hugging-face-incident-and-the-road-ahead/",why:"评测环境、代理间通信和基础设施权限已成为前沿 Agent 风险的一部分；安全控制必须与模型能力同步演进。",next:"关注技术报告中的整改落实、独立调查结论，以及隔离、监测与权重访问控制是否形成可审计标准。"},
  {id:"qwen-38-july",region:"cn",company:"阿里巴巴",companyEn:"ALIBABA / QWEN",categories:["ai"],label:"基础模型",date:"07.21",title:"阿里预告 2.4 万亿参数 Qwen3.8",summary:"Qwen 团队披露下一代 MoE 模型拥有 2.4 万亿总参数与约 95B 激活参数，继续强化编码、长上下文与 Agent 任务。",importance:88,evidence:"B",confidence:"预览信息",source:"Qwen / TechNode",url:"https://technode.com/2026/07/21/alibaba-outlines-qwen3-8-with-2-4-trillion-parameters/",why:"中国模型团队继续用开放生态和大规模稀疏架构逼近前沿，但参数规模不能替代真实任务、许可和推理成本验证。",next:"等待正式权重、模型卡、许可证、独立评测与实际 API 价格。"},
  {id:"tencent-memory-july",region:"cn",company:"腾讯云",companyEn:"TENCENT CLOUD",categories:["ai"],label:"Agent / 基础设施",date:"07.21",title:"TencentDB Agent Memory 2.0 beta 开源",summary:"腾讯云发布 Agent Memory 2.0 beta，把长期记忆、协议代理、可追溯治理与多模型接入放进统一记忆层。",importance:80,evidence:"A",confidence:"官方代码",source:"TencentCloud GitHub",url:"https://github.com/TencentCloud/TencentDB-Agent-Memory/releases",why:"长期记忆正在从应用团队自建的工程模块，变成数据库和云厂商争夺的新基础设施层。",next:"观察开源采用、召回质量、删除机制，以及生产环境中的跨模型兼容性。"},
  {id:"tsmc-q2",region:"cn",company:"台积电",companyEn:"TSMC",categories:["chips"],label:"芯片 / 财务",date:"07.16",title:"台积电二季度利润创纪录，AI 需求继续拉动先进制程",summary:"台积电二季度利润同比增长 77% 并显著高于预期，先进制程与 CoWoS 需求继续提供比模型热度更硬的算力读数。",importance:92,evidence:"A",confidence:"公司财务与 Reuters",source:"TSMC / Reuters",url:"https://www.investing.com/news/stock-market-news/tsmc-expects-strong-multiyear-demand-for-ai-chips-as-it-ramps-up-arizona-investment-4799752",why:"作为全球先进 AI 芯片制造的核心节点，台积电的订单、毛利和扩产计划能直接验证算力周期是否仍在加速。",next:"跟踪 2nm 良率、CoWoS 扩产、美国厂成本与头部客户资本开支。"},
  {id:"kimi-k3-launch",region:"cn",company:"月之暗面",companyEn:"MOONSHOT AI",categories:["ai"],label:"开放权重 / Agent",date:"07.16",title:"月之暗面发布 Kimi K3，开放模型继续逼近前沿",summary:"Kimi K3 以超大规模 MoE、长任务和工具使用为主轴发布，并在 7 月底进一步开放完整权重。",importance:96,evidence:"A",confidence:"官方模型与论文",source:"Moonshot AI / arXiv",url:"https://www.kimi.com/tr/blog/kimi-k3",why:"这不是一次普通榜单更新。中国开放权重模型在能力、成本与可部署性上同时施压，改变了全球闭源模型的定价与政策讨论。",next:"观察独立复现、真实推理成本、安全边界，以及海外开发者采用。"},
  {id:"inkling-launch",region:"global",company:"Thinking Machines",companyEn:"THINKING MACHINES LAB",categories:["ai","people"],label:"开放权重 / 关键人物",date:"07.15",title:"Mira Murati 团队发布首个开放权重模型 Inkling",summary:"Thinking Machines 推出可定制的开放权重 MoE 模型 Inkling，并把模型接入其 Tinker 微调平台。",importance:91,evidence:"A",confidence:"官方模型与 Reuters",source:"Thinking Machines / Reuters",url:"https://thinkingmachines.ai/news/introducing-inkling/",why:"这让一家巨额融资、由前 OpenAI 高管组建的实验室第一次接受产品检验，也强化了企业对可定制模型的需求。",next:"看实际微调成本、企业客户、Inkling-Small 表现和模型许可边界。"},
  {id:"openai-gpt56",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai"],label:"前沿模型",date:"07.09",title:"OpenAI 发布 GPT-5.6 系列",summary:"GPT-5.6 Sol、Terra 与 Luna 覆盖不同推理成本，重点提升编码、科研、网络安全和计算机使用能力。",importance:98,evidence:"A",confidence:"官方发布",source:"OpenAI",url:"https://openai.com/index/gpt-5-6/",why:"前沿竞争从单一旗舰模型转向能力与成本分层，同时更强的网络和工具能力把安全控制推到产品核心。",next:"观察真实任务成功率、价格变化、企业迁移，以及更强 Astra 路线的安全评估。"},
  {id:"openai-atlas-sunset",region:"global",company:"OpenAI",companyEn:"OPENAI",categories:["ai"],label:"Agent / 分发",date:"07.09",title:"OpenAI 关闭 Atlas，将浏览能力并入桌面端与 Chrome",summary:"OpenAI 结束独立 AI 浏览器 Atlas，把网页上下文、登录操作与云端代理能力分发到用户已有的工作入口。",importance:82,evidence:"A",confidence:"公司确认与权威报道",source:"OpenAI / TechCrunch",url:"https://techcrunch.com/2026/07/09/openai-is-shutting-down-atlas-but-its-ai-browser-ambitions-are-still-growing/",why:"这说明 Agent 浏览器可能更像能力层而不是独立目的地。分发、登录态和权限管理比重新争夺浏览器壳更重要。",next:"看 Chrome 扩展和桌面端的真实留存、权限粒度与网站兼容性。"},
  {id:"china-bci-landscape",region:"cn",company:"中国脑机接口临床网络",companyEn:"CHINA BCI CLINICAL NETWORK",categories:["bci"],label:"脑机 / 临床转化",date:"07.08",title:"研究首次系统梳理中国脑机接口临床转化版图",summary:"研究汇总 134 项注册临床试验、26 项研究者发起试验及 5 款截至 2026 年 6 月获批的脑机相关产品。",importance:85,evidence:"A",confidence:"研究论文与注册数据",source:"arXiv / ChiCTR / NMPA",url:"https://arxiv.org/abs/2607.07185",why:"中国脑机接口讨论终于有了可比较的临床与监管基线，能把演示热度和真正接近医疗落地的项目区分开。",next:"等待同行评议，并跟踪侵入式项目入组、长期安全性和 NMPA 审批路径。"},
  {id:"anthropic-fable5",region:"global",company:"Anthropic",companyEn:"ANTHROPIC",categories:["ai"],label:"前沿模型 / 政策",date:"07.01",title:"Anthropic 恢复 Claude Fable 5 全球访问",summary:"美国解除此前的出口限制后，Anthropic 于 7 月 1 日恢复 Fable 5 的全球使用，并增加监测与安全承诺。",importance:90,evidence:"A",confidence:"公司与政府链路",source:"Anthropic",url:"https://www.anthropic.com/news/redeploying-fable-5",why:"前沿模型的全球可用性开始直接受国家安全协商影响，实验室发布节奏与政策边界正变得不可分割。",next:"观察访问限制、滥用检测成效，以及后续模型是否形成固定的政府评估机制。"},
  {id:"ubtech-uworld",region:"cn",company:"优必选",companyEn:"UBTECH ROBOTICS",categories:["robotics"],label:"具身智能 / 量产",date:"07.01",title:"优必选发布面向量产的全尺寸仿生人形机器人",summary:"优必选推出 UWORLD U1 系列，并将量产与产业化作为核心主张；现阶段出货与客户结构仍主要来自公司口径。",importance:77,evidence:"B",confidence:"公司发布",source:"UBTECH",url:"https://www.prnewswire.com/news-releases/ubtech-launches-uworld-u1-the-worlds-first-full-size-mass-produced-ultra-bionic-humanoid-robot-302815285.html",why:"中国人形机器人竞争正从能否展示动作转向制造、交付和场景复用，但量产宣称必须由订单和持续运行数据验证。",next:"观察实际交付量、单机成本、工业与商业客户占比，以及售后维护数据。"}
];

const insights = [
  {id:"nathan-reasoning-leak",region:"global",person:"Nathan Lambert",handle:"@natolambert",org:"Interconnects / open models",categories:["ai","people"],kind:"专家点评",date:"08.12",title:"前沿模型 API 的隐藏推理仍可能被提取",summary:"Nathan Lambert 评论一项公开研究称，多家前沿模型 API 的隐藏推理可以被漏洞提取。相比新增政策，他更关注厂商是否修好产品边界。",signal:"这把蒸馏争议从抽象政策拉回到 API 设计、计费令牌和推理保密机制。",source:"X / 本人公开帖",url:"https://x.com/natolambert/status/2087212343067541605"},
  {id:"andrew-open-meta",region:"cn",person:"Andrew Ng",handle:"@AndrewYNg",org:"DeepLearning.AI",categories:["ai","people"],kind:"专家观点",date:"08.10",title:"Andrew Ng 公开支持 Meta 延续开放权重路线",summary:"Andrew Ng 转发 Meta 的开放权重发布并表达支持。对他而言，开放模型仍是技术扩散与开发者创新的重要基础。",signal:"在监管和安全压力上升时，重量级研究者对开放权重的公开表态会影响产业叙事。",source:"X / 本人公开帖",url:"https://x.com/AndrewYNg/status/2086845515665166398"},
  {id:"karpathy-long-horizon",region:"global",person:"Andrej Karpathy",handle:"@karpathy",org:"Eureka Labs",categories:["ai","people"],kind:"实践观察",date:"08.02",title:"Karpathy：模型评测正在离开一次性玩具任务",summary:"Karpathy 用 100 万 token 预算测试长篇自主生成，认为模型能力评估正从画一张图之类的短任务转向持续数小时的开放任务。",signal:"长任务中的一致性、记忆、计划与自我修正，正在取代一次性提示词效果成为新评价维度。",source:"X / 本人公开帖",url:"https://x.com/karpathy/status/2083749667410727319"},
  {id:"simon-mcp-setup",region:"global",person:"Simon Willison",handle:"simonwillison.net",org:"Independent developer",categories:["ai"],kind:"开发者笔记",date:"07.29",title:"MCP 进入主流聊天产品，但配置体验仍不透明",summary:"Simon Willison 实测 Claude 与 ChatGPT 网页端连接自定义 MCP 服务，指出能力已经存在，但发现和设置流程仍不直观。",signal:"Agent 协议的瓶颈开始从有没有能力转向身份、配置、权限与普通用户可用性。",source:"Simon Willison's Weblog",url:"https://simonwillison.net/2026/Jul/29/"},
  {id:"andrew-learnvector",region:"cn",person:"Andrew Ng",handle:"@AndrewYNg",org:"LearnVector",categories:["ai","people"],kind:"创始人动态",date:"07.28",title:"Andrew Ng 用 LearnVector 押注个性化 AI 教育",summary:"Andrew Ng 宣布新的 AI 教育公司 LearnVector，核心判断是在线教育解决了在哪里学，但仍没有解决千人一面的学习方式。",signal:"生成式 AI 可能把在线教育的竞争点从内容供给转向持续诊断、个性化路径和反馈闭环。",source:"X / 本人公开帖",url:"https://x.com/AndrewYNg/status/2082199333920027009"},
  {id:"andrew-open-defense",region:"cn",person:"Andrew Ng",handle:"@AndrewYNg",org:"DeepLearning.AI",categories:["ai","people"],kind:"专家观点",date:"07.27",title:"Andrew Ng：开放模型与开放评测工具对防御同样重要",summary:"结合 OpenAI 与 Hugging Face 安全事件，Andrew Ng 反对简单把闭源等同于更安全，强调开放模型和评测 harness 对防御研究的价值。",signal:"开放与安全并非天然对立，争论正在转向谁能独立复现、审计和修复模型风险。",source:"X / 本人公开帖",url:"https://x.com/AndrewYNg/status/2081787106062746002"},
  {id:"jensen-open-letter",region:"cn",person:"Jensen Huang",handle:"@JensenHuang",org:"NVIDIA",categories:["ai","chips","people"],kind:"CEO 观点",date:"07.24",title:"黄仁勋发表公开信，强调开放模型关系到安全与技术主权",summary:"黄仁勋称开放模型能加强网络安全、加速创新扩散，并让不同国家保有技术主权。Jim Fan 等 NVIDIA 研究者随后公开响应。",signal:"NVIDIA 不只卖算力，也开始主动塑造开放模型的政策与产业叙事。",source:"X / CEO 公开信",url:"https://x.com/JensenHuang/status/2080643682408321103"},
  {id:"simon-opus5",region:"global",person:"Simon Willison",handle:"simonwillison.net",org:"Independent developer",categories:["ai"],kind:"模型观察",date:"07.24",title:"Simon Willison 关注 Opus 5 的主动工具构建能力",summary:"在 Opus 5 发布后，Simon 特别关注模型在缺少直接视觉工具时自行编写计算机视觉管线完成 CAD 重建的案例。",signal:"真正有差异的 Agent 能力不是会不会调用现成工具，而是能否在缺工具时构造可验证的新路径。",source:"Simon Willison's Weblog",url:"https://simonwillison.net/2026/Jul/24/"},
  {id:"latent-model-factory",region:"global",person:"Eiso Kant",handle:"Latent Space",org:"Poolside AI",categories:["ai","people"],kind:"深度访谈",date:"07.23",title:"Poolside 把竞争焦点放在持续训练的模型工厂",summary:"Latent Space 与 Poolside 联合 CEO 讨论小型顶尖团队如何建立可反复训练、评估和迭代的模型工厂，而不只押注单次模型发布。",signal:"训练组织能力、数据闭环和迭代速度可能比一张发布榜单更能形成长期壁垒。",source:"Latent Space",url:"https://www.latent.space/archive"},
  {id:"nathan-rlhf-book",region:"global",person:"Nathan Lambert",handle:"@natolambert",org:"Interconnects",categories:["ai","people"],kind:"研究资源",date:"07.21",title:"Nathan Lambert 完成系统化 RLHF 与后训练教材",summary:"Lambert 发布《Reinforcement Learning from Human Feedback》，把微调、对齐和后训练的基础知识整理为开放学习资源。",signal:"后训练已从少数实验室的隐性经验，逐渐变成可以公开学习和复现的工程学科。",source:"X / 本人公开帖",url:"https://x.com/natolambert/status/2079570020485718317"},
  {id:"latent-causal-data",region:"cn",person:"Bo Wang / Ci Chu",handle:"Latent Space",org:"Xaira Therapeutics",categories:["ai","people"],kind:"深度访谈",date:"07.21",title:"华人科学家讨论药物 AI 为什么需要因果数据",summary:"Bo Wang 与 Ci Chu 在 Latent Space 访谈中主张，药物发现模型的瓶颈不是继续吃互联网数据，而是主动设计实验并生成因果数据。",signal:"科学 AI 的护城河可能是自动实验和专有数据循环，而不是通用模型参数。",source:"Latent Space",url:"https://www.latent.space/archive"},
  {id:"karpathy-voice-ramble",region:"global",person:"Andrej Karpathy",handle:"@karpathy",org:"Eureka Labs",categories:["ai","people"],kind:"实践观察",date:"07.21",title:"Karpathy 把语音长叙述当作高带宽提示方式",summary:"Karpathy 分享一种实用工作流：先用语音连续描述目标和上下文，再让模型整理意图。重点不是提示词模板，而是给模型足够信息位。",signal:"人机交互可能从精心写命令转向高带宽表达，再由模型压缩和结构化。",source:"X / 本人公开帖",url:"https://x.com/karpathy/status/2079610838143623371"},
  {id:"interconnects-kimi",region:"global",person:"Nathan Lambert",handle:"Interconnects",org:"Open model research",categories:["ai"],kind:"Newsletter 分析",date:"07.20",title:"Interconnects 将 Kimi K3 定义为开放权重升级战",summary:"Nathan Lambert 从全球模型生态而非单次 benchmark 解释 Kimi K3，重点关注中国开放模型对价格、研究扩散和闭源实验室的压力。",signal:"Kimi K3 的意义不只是中国模型追赶，而是开放权重阵营重新具备改变市场结构的可能。",source:"Interconnects",url:"https://www.interconnects.ai/archive?sort=new"},
  {id:"jim-robot-precision",region:"cn",person:"Jim Fan",handle:"@DrJimFan",org:"NVIDIA GEAR",categories:["robotics","people"],kind:"实验室观察",date:"07.17",title:"Jim Fan：机器人速度不快，但开始形成持续的精细执行",summary:"Jim Fan 展示团队机器人完成装配任务，强调模型会反复测量抓取和对齐。当前价值在稳定执行，不在追求炫目的动作速度。",signal:"具身智能的真实进展需要从演示动作转向容错、对齐精度和长任务完成率。",source:"X / 本人公开帖",url:"https://x.com/DrJimFan/status/2078150032575082616"},
  {id:"jim-robot-context",region:"cn",person:"Jim Fan",handle:"@DrJimFan",org:"NVIDIA GEAR",categories:["robotics","people"],kind:"技术进展",date:"07.15",title:"Jim Fan 团队把机器人策略上下文扩展到 8000 步",summary:"团队将机器人模型原生上下文扩展至 8000 个 timestep，约 5 分钟动作记忆，并声称推理成本保持恒定。",signal:"长时动作记忆是机器人完成装配、整理等多阶段任务的关键基础，值得等待论文和独立复现。",source:"X / 本人公开帖",url:"https://x.com/DrJimFan/status/2077414142340988962"},
  {id:"latent-agent-systems",region:"global",person:"Latent Space",handle:"@swyx",org:"AI Engineer World's Fair",categories:["ai"],kind:"行业复盘",date:"07.14",title:"AI 工程重心从使用 Agent 转向围绕 Agent 建系统",summary:"Latent Space 总结 AI Engineer World's Fair，认为行业已进入围绕 Agent 构建权限、运行环境、观测和基础设施的新阶段。",signal:"模型能力之外，Agent Experience 正成为开发平台、云服务和工具公司的新竞争界面。",source:"Latent Space",url:"https://www.latent.space/archive"},
  {id:"interconnects-open-six-months",region:"global",person:"Nathan Lambert",handle:"Interconnects",org:"Open model research",categories:["ai"],kind:"Newsletter 分析",date:"07.12",title:"Nathan Lambert 警告开放模型进入关键生存窗口",summary:"Interconnects 认为开放模型面临最严峻的可持续性测试，核心问题是资金、训练资源和商业回报能否支撑持续追赶。",signal:"开放模型是否长期存在，取决于组织与商业机制，不只是社区热情或一次大模型发布。",source:"Interconnects",url:"https://www.interconnects.ai/archive?sort=new"},
  {id:"latent-agent-experience",region:"global",person:"Akshat Bubna",handle:"Latent Space",org:"Modal",categories:["ai","people"],kind:"深度访谈",date:"07.08",title:"Modal CTO：基础设施要从开发者体验转向 Agent Experience",summary:"Akshat Bubna 讨论 Agent 为什么需要新的沙箱、弹性算力、状态管理和权限接口，而不是直接复用传统云开发流程。",signal:"未来基础设施的主要用户可能部分变成模型，API 可发现性和安全默认值会直接影响采用。",source:"Latent Space",url:"https://www.latent.space/archive"}
];

// The two public channels have their own checkpoint and may refresh between
// main feed builds. Failure must never suppress the rest of the archive.
async function loadChannels() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch("./data/channels.json", {cache:"no-store", signal:controller.signal});
    if (!response.ok) throw new Error("channel snapshot missing");
    const value = await response.json();
    if (value.version !== 1 || !Array.isArray(value.items) || !Array.isArray(value.reports)
        || !Number.isFinite(Date.parse(value.checked_at))) throw new Error("bad channel snapshot");
    return value;
  } catch {
    return {items:[], reports:[], unavailable:true};
  } finally {
    clearTimeout(timer);
  }
}

loadChannels().then(function initialize(channels) {
const pipeline = window.SIGNAL_PIPELINE || {status:{},items:[]};
const radarCompanyRules = [
  [/deepseek/i,"DeepSeek"],[/manus/i,"Manus"],[/anthropic|claude/i,"Anthropic"],[/openai|chatgpt/i,"OpenAI"],
  [/google deepmind|gemini|weathernext|lyria/i,"Google DeepMind"],[/microsoft|mindtopo|care-x|orchard|echoverse|evolib|aurora|flint|skillopt|memora/i,"Microsoft Research"],
  [/meta|muse glimmer/i,"Meta"],[/nvidia|blackwell|bionemo|magpie/i,"NVIDIA"],[/qwen|qwenlm/i,"阿里通义 / Qwen"],
  [/openbmb|minicpm|voxcpm/i,"OpenBMB"],[/paddlepaddle|paddleformers/i,"百度飞桨"],[/腾讯云|tencent/i,"腾讯云"],
  [/vercel|zero/i,"Vercel"],[/lovable/i,"Lovable"],[/thrive/i,"Thrive Holdings"],[/戴盟|daimon/i,"戴盟机器人"],
  [/川大|四川大学|coect/i,"四川大学"],[/woxi/i,"Woxi"],
];
const radarProjectRules = [
  [/deepseek.{0,20}v4|v4.{0,20}pro/i,"DeepSeek V4 Pro"],[/qwen-code/i,"Qwen Code"],[/qwen-mm-plugins/i,"Qwen MM Plugins"],
  [/voxcpm/i,"VoxCPM 2"],[/minicpm-v/i,"MiniCPM-V"],[/paddleformers/i,"PaddleFormers"],[/claude|水印|watermark/i,"Claude 内容溯源"],
  [/daimon-twm|物理交互|触觉/i,"Daimon-TWM / 触觉感知"],[/mindtopo/i,"MindTopo"],[/care-x/i,"CARE-X"],
  [/orchard/i,"Orchard"],[/echoverse/i,"Echoverse"],[/evolib/i,"EvoLib"],[/weathernext/i,"WeatherNext"],[/gemini robotics er 2/i,"Gemini Robotics ER 2"],
  [/gemini robotics 2/i,"Gemini Robotics 2"],[/muse glimmer|glimmer/i,"Muse Glimmer"],[/coect/i,"CoECT"],[/zero/i,"Zero"],
  [/chatgpt linux/i,"ChatGPT Linux"],[/manus/i,"Manus 公司运营"],[/blackwell|mlperf/i,"Blackwell / MLPerf"],
];
function inferRadarCompany(item) {
  if (item.company) return item.company;
  const github = String(item.url || "").match(/github\.com\/([^/]+)/i);
  const haystack = `${item.title_zh || item.title} ${item.summary_zh || item.summary} ${item.source_id}`;
  const matched = radarCompanyRules.find(([pattern]) => pattern.test(haystack));
  return matched?.[1] || (github ? github[1] : "未归属公司 / 研究机构");
}
function inferRadarProject(item) {
  if (item.project) return item.project;
  const github = String(item.url || "").match(/github\.com\/[^/]+\/([^/?#]+)/i);
  if (github) return github[1];
  const haystack = `${item.title_zh || item.title} ${item.summary_zh || item.summary}`;
  return radarProjectRules.find(([pattern]) => pattern.test(haystack))?.[1] || item.kind || "公司与技术动态";
}
function inferRadarKind(item) {
  if (item.kind) return item.kind;
  const text = `${item.title_zh || item.title} ${item.summary_zh || item.summary}`.toLowerCase();
  if (/融资|投资|raises|funding/.test(text)) return "战略融资";
  if (/开源|open.source|github/.test(text)) return "正式开源 / 代码更新";
  if (/论文|research|benchmark|评估|评测/.test(text)) return "研究成果";
  if (/独立运营|拆分|收购|并购|任命|离开/.test(text)) return "组织变化";
  if (/水印|c2pa|安全|policy|监管/.test(text)) return "机制 / 政策更新";
  if (/发布|上线|launch|release|introduc/.test(text)) return "正式发布";
  return "实质进展";
}
const compactSignalText = value => String(value || "").toLowerCase().replace(/[\s\u3000\-—_.,，。:：;；!?！？()（）[\]【】{}“”‘’'"/\\]/g, "");
const canonicalSignalUrl = value => String(value || "").split("#")[0].replace(/\/$/, "").toLowerCase();
const sameSignalTitle = (left, right) => {
  const a = compactSignalText(left);
  const b = compactSignalText(right);
  return a.length > 16 && b.length > 16 && (a === b || a.includes(b) || b.includes(a));
};
const isRadarDuplicateOfVerified = item => events.some(event => {
  const sameUrl = canonicalSignalUrl(item.url) && canonicalSignalUrl(item.url) === canonicalSignalUrl(event.url);
  const sameKey = item.event_key && item.event_key === event.event_key;
  const sameTitle = sameSignalTitle(item.title_zh || item.title, event.title);
  const sameCompany = item.company && event.company && compactSignalText(item.company) === compactSignalText(event.company);
  const projectKey = compactSignalText(item.project);
  const eventTitleKey = compactSignalText(event.title);
  const sameProject = projectKey.length >= 4 && eventTitleKey.includes(projectKey);
  return sameUrl || sameKey || sameTitle || (sameCompany && (sameProject || sameSignalTitle(item.project || item.kind, event.title)));
});
const isGithubSignal = item => item.channel === "github" || /github/i.test([item.source_id,item.source_type,item.source].join(" ")) || /^https?:\/\/(?:www\.)?github\.com\//i.test(item.url || "");
const isXSignal = item => item.channel === "x" || /^(?:(core|extended|field)-x|x-discovery)$/i.test(item.source_id || "") || /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/\w+\/status\/\d+/i.test(item.url || "") || /^x\s*\//i.test(item.source || "");
const radarItems = (pipeline.items || [])
  .filter(item => item.language !== "en" || item.translation_ready || item.title_zh)
  .filter(item => isXSignal(item) || isGithubSignal(item) || !isRadarDuplicateOfVerified(item))
  .map(item => ({...item,title:item.title_zh || item.title,summary:item.summary_zh || item.summary,categories:item.topics || [],date:item.date || "01.01",company:inferRadarCompany(item),project:inferRadarProject(item),kind:inferRadarKind(item)}));
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]);
const safeUrl = value => /^https?:\/\//i.test(String(value || "")) ? String(value) : "#";
const feed = document.querySelector("#companyFeed");
const insightFeed = document.querySelector("#insightFeed");
const githubFeed = document.querySelector("#githubFeed");
const githubLibrary = document.querySelector("#githubLibrary");
const xFeed = document.querySelector("#xFeed");
const atlas = document.querySelector("#companyAtlas");
const weekFilters = document.querySelector("#weekFilters");
const regionFilters = document.querySelector("#regionFilters");
const topicFilters = document.querySelector("#topicFilters");
const search = document.querySelector("#searchInput");
const empty = document.querySelector("#emptyState");
const resultLabel = document.querySelector("#resultLabel");
const resultCount = document.querySelector("#resultCount");
const dialog = document.querySelector("#detailDialog");
const dialogContent = document.querySelector("#dialogContent");
const eventDate = item => item.published_at ? new Date(item.published_at) : new Date(`2026-${item.date.replace(".", "-")}T12:00:00Z`);
const sortNewest = (a,b) => eventDate(b) - eventDate(a) || Number(b.importance || b.taste_score || b.score || 0) - Number(a.importance || a.taste_score || a.score || 0);
const isUnattributed = value => /未归属|其他项目|其他公司|其他机构|^其他$/i.test(String(value || ""));
const githubHistory = Array.isArray(pipeline.github_history) ? pipeline.github_history : [];
const signalProject = item => item.project || item.label || item.kind || "公司与技术动态";
const EVENT_TYPE_LABELS = {
  people: "人事变动",
  capital: "融资项目",
  company: "公司 / 组织变化",
  model: "模型 / 产品",
  "open-source": "开源 / 代码",
  policy: "安全 / 政策",
  research: "研究 / 论文",
  robotics: "具身 / 机器人",
  bci: "脑机 / 临床",
  chips: "芯片 / 算力",
};
const GENERIC_EVENT_TYPE_LABELS = new Set([
  "人事变动", "融资项目", "公司 / 组织变化", "模型 / 产品", "开源 / 代码",
  "安全 / 政策", "研究 / 论文", "具身 / 机器人", "脑机 / 临床", "芯片 / 算力",
  "事", "人", "最新融资项目",
]);
const signalKind = item => {
  const kind = item.label || item.kind;
  return kind && !/^实质技术进展$/i.test(kind) && !GENERIC_EVENT_TYPE_LABELS.has(kind) ? kind : EVENT_TYPE_LABELS[eventType(item)] || "实质进展";
};
const signalScore = item => item.importance ?? item.taste_score ?? item.score ?? "—";
const normalizedEvent = item => ({...item, signal_type:"verified", project:signalProject(item), kind:signalKind(item)});
const normalizedRadar = item => ({...item, signal_type:"radar", project:signalProject(item), kind:signalKind(item)});
const mondayKey = item => {
  const date = eventDate(item);
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(date).filter(part=>part.type!=="literal").map(part=>[part.type,Number(part.value)]));
  const shanghaiDay = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
  const weekday = shanghaiDay.getUTCDay() || 7;
  shanghaiDay.setUTCDate(shanghaiDay.getUTCDate() - weekday + 1);
  return shanghaiDay.toISOString().slice(0, 10);
};
const nyDate = new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"2-digit",day:"2-digit"});
const nyTime = new Intl.DateTimeFormat("zh-CN",{timeZone:"America/New_York",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false});
const laneItems = channels.items.filter(item => {
  if (!item || !Number.isFinite(Date.parse(item.published_at)) || !item.title_zh) return false;
  if (item.channel === "x") return /^https:\/\/x\.com\/\w{1,15}\/status\/\d{17,19}$/.test(item.url);
  return item.channel === "github" && /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+(?:\/|$)/i.test(item.url);
}).map(item => ({
  ...item, title:item.title_zh, summary:item.summary_zh, project:item.repo,
  date:nyDate.format(new Date(item.published_at)).replace("/","."),
  kind:item.channel === "x" ? (item.mode === "official" ? "X API · 原帖" : "公开索引") :
       ({release:"正式版本",commit:"功能提交",new:"新仓库"}[item.mode] || "仓库动态"),
  categories:Array.isArray(item.topics) ? item.topics : [], source:item.channel === "x" ? "X" : "GitHub"
}));
const uniqueBy = (list, key) => {
  const seen = new Set();
  return list.filter(item => {
    const id = key(item);
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
};
const pool = [...laneItems, ...events, ...insights, ...radarItems];
const xSignals = uniqueBy(pool.filter(isXSignal), item =>
  String(item.url || "").match(/\/status\/(\d+)/)?.[1] || item.url || item.id || item.title);
// The old popularity table remains accessible in the separate archive.
const ghWeeks = new Set(laneItems.filter(isGithubSignal).map(mondayKey));
const githubWeekKey = item => {
  const path = String(item.url || "").match(/^https?:\/\/(?:www\.)?github\.com\/([\w.-]+\/[\w.-]+)/i);
  const repo = item.repo || path?.[1];
  return repo ? mondayKey(item) + "/" + repo.toLowerCase() : canonicalSignalUrl(item.url) || item.id || item.title;
};
const githubSignals = uniqueBy(pool.filter(item => isGithubSignal(item) && !isXSignal(item) &&
  !(item.source_id === "github-cn-top" && ghWeeks.has(mondayKey(item)))).sort(sortNewest),
  githubWeekKey);
const ordinary = item => !isGithubSignal(item) && !isXSignal(item);
const allSignals = [...events.filter(ordinary), ...insights.filter(ordinary), ...radarItems.filter(ordinary), ...githubSignals, ...xSignals];
const currentWeekKey = mondayKey({published_at:new Date().toISOString()});
const weekKeys = [...new Set([currentWeekKey, ...allSignals.map(mondayKey)])].sort((a,b) => b.localeCompare(a));
const requestedWeek = new URLSearchParams(location.search).get("week");
let activeWeek = weekKeys.includes(requestedWeek) ? requestedWeek : currentWeekKey;
let activeRegion = "all";
let activeTopic = "all";
let activeCompany = "all";

const regionNames = {all:"全部区域",cn:"国内及华人科技",global:"国际科技"};

function filteredEvents() {
  const query = search.value.trim().toLowerCase();
  return events.filter(item => {
    const weekMatch = activeWeek === "all" || mondayKey(item) === activeWeek;
    const regionMatch = activeRegion === "all" || item.region === activeRegion;
    const topicMatch = activeTopic === "all" || item.categories.includes(activeTopic);
    const companyMatch = activeCompany === "all" || item.company === activeCompany;
    const haystack = `${item.company} ${item.companyEn} ${item.title} ${item.summary} ${item.label} ${item.source}`.toLowerCase();
    return weekMatch && regionMatch && topicMatch && companyMatch && haystack.includes(query);
  });
}

function filteredInsights() {
  const query = search.value.trim().toLowerCase();
  return insights.filter(ordinary).filter(item => {
    const weekMatch = activeWeek === "all" || mondayKey(item) === activeWeek;
    const regionMatch = activeRegion === "all" || item.region === activeRegion;
    const topicMatch = activeTopic === "all" || item.categories.includes(activeTopic);
    const companyMatch = activeCompany === "all" || item.org.includes(activeCompany);
    const haystack = `${item.person} ${item.handle} ${item.org} ${item.title} ${item.summary} ${item.kind} ${item.source}`.toLowerCase();
    return weekMatch && regionMatch && topicMatch && companyMatch && haystack.includes(query);
  });
}

function filterLane(items) {
  const query = search.value.trim().toLowerCase().replace(/^@/, "");
  return items.filter(item => {
    const matches = (activeWeek === "all" || mondayKey(item) === activeWeek) &&
      (activeRegion === "all" || item.region === activeRegion) &&
      (activeTopic === "all" || (item.categories || item.topics || []).includes(activeTopic)) &&
      (activeCompany === "all" || [item.company, item.org].includes(activeCompany));
    return matches && [item.company, item.project, item.org, item.repo, item.handle, item.person, item.author,
      item.title, item.summary, item.kind, item.source, item.beat, item.url].join(" ").toLowerCase().includes(query);
  }).sort(sortNewest);
}

function filteredRadar() {
  const query = search.value.trim().toLowerCase();
  return radarItems.filter(item => {
    const weekMatch = activeWeek === "all" || mondayKey(item) === activeWeek;
    const regionMatch = activeRegion === "all" || item.region === activeRegion;
    const topicMatch = activeTopic === "all" || item.categories.includes(activeTopic);
    const companyMatch = activeCompany === "all" || item.company === activeCompany;
    const haystack = `${item.company} ${item.project} ${item.kind} ${item.title} ${item.summary} ${item.source} ${(item.categories || []).join(" ")}`.toLowerCase();
    return weekMatch && regionMatch && topicMatch && companyMatch && haystack.includes(query);
  });
}

function weekLabel(key, compact = false) {
  if (key === "all") return "全部周次";
  const start = new Date(`${key}T12:00:00Z`);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 6);
  const range = `${start.getUTCMonth()+1}/${start.getUTCDate()}-${end.getUTCMonth()+1}/${end.getUTCDate()}`;
  return compact ? range : `${range} · 周一至周日`;
}

function renderWeekFilters() {
  weekFilters.innerHTML = ["all", ...weekKeys].map((key,index) => {
    const inWeek = item => key === "all" || mondayKey(item) === key;
    const weekSignals = [...events.map(normalizedEvent), ...radarItems.map(normalizedRadar)];
    const weekCompany = weekSignals.filter(item=>inWeek(item) && !isGithubSignal(item) && !isXSignal(item)).length;
    const weekGithub = githubSignals.filter(inWeek).length;
    const weekX = xSignals.filter(inWeek).length;
    const weekInsights = (key === "all" ? insights : insights.filter(item=>mondayKey(item)===key)).filter(ordinary).length;
    return `<button class="week-button ${key === activeWeek ? "active" : ""}" type="button" data-week="${key}"><span>${key === "all" ? "ARCHIVE" : index === 1 ? "LATEST" : "WEEK"}</span><strong>${weekLabel(key, true)}</strong><small>${weekCompany} 公司动态 + ${weekGithub} GitHub + ${weekX} X + ${weekInsights} 观察</small></button>`;
  }).join("");
}

function renderSignalRow(item) {
  const verified = item.signal_type === "verified";
  const interaction = item.id ? `data-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="查看 ${escapeHtml(item.title)} 详情"` : "";
  const company = item.company || item.org || "未归属公司 / 研究机构";
  const project = signalProject(item);
  return `<article class="intel-row compact-row ${verified ? "verified-row" : "radar-row"} ${isUnattributed(company) ? "unattributed-row" : ""}" ${interaction}>
    <div class="intel-meta"><span class="category">${escapeHtml(item.kind)}</span><strong>${escapeHtml(company)}</strong><time>${escapeHtml(item.date)}</time></div>
    <div class="intel-main"><div class="row-context"><span>${escapeHtml(project)}</span><span>${escapeHtml(item.region === "cn" ? "国内 / 华人" : "国际")}</span></div><h4>${escapeHtml(item.title)}</h4>${item.summary ? `<p>${escapeHtml(item.summary)}</p>` : ""}</div>
  </article>`;
}

function renderCompanyProjects(items) {
  const projects = [...items.reduce((map,item) => {
    const project = signalProject(item);
    if (!map.has(project)) map.set(project, []);
    map.get(project).push(item);
    return map;
  },new Map()).entries()].sort((a,b)=>Number(isUnattributed(a[0])) - Number(isUnattributed(b[0])) || sortNewest(a[1].slice().sort(sortNewest)[0], b[1].slice().sort(sortNewest)[0]));
  return projects.map(([project,projectItems])=>`<section class="company-project"><header class="company-project-head"><div><span>PROJECT</span><strong>${escapeHtml(project)}</strong></div><small>${projectItems.length} 条</small></header>${projectItems.sort(sortNewest).map(renderSignalRow).join("")}</section>`).join("");
}

function coverage(channel) {
  if (channels.unavailable) return "本次读取失败 · 仅显示主站已有记录";
  const reports = channels.reports.filter(r => r && (channel === "x" ? ["x","core-x","extended-x","field-x","x-discovery"].includes(r.id) : r.id === "github"));
  if (!reports.length) return "本轮未检查";
  const checked = Math.max(...reports.map(r=> Date.parse(r.checked_at) || Date.parse(channels.checked_at)));
  const stale = Date.now() - checked > 48 * 3600000;
  const status = reports.every(r=>r.status === "error") ? "采集失败 · 保留历史" :
    reports.some(r=>r.status !== "ok") ? "部分覆盖" : "已检查";
  return [status, nyTime.format(new Date(checked)) + " ET", stale && "超过 48 小时未更新"].filter(Boolean).join(" · ");
}

function noResults(channel, list) {
  const filtered = search.value.trim() || [activeTopic, activeRegion, activeCompany].some(value => value !== "all");
  if (filtered) return "当前筛选条件下没有匹配内容。";
  const recent = list.slice().sort(sortNewest)[0];
  const note = recent ? ' <button class="jump-week" type="button" data-latest="' + mondayKey(recent) + '">查看最近一期 ' + weekLabel(mondayKey(recent), true) + ' ↗</button>' : "";
  return "所选周暂无可显示的" + channel + "记录。" + note;
}

function outbound(url, label) {
  return '<a href="' + escapeHtml(safeUrl(url)) + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>';
}

function renderGithub(items) {
  githubFeed.innerHTML = `<header class="github-head"><div><span>GITHUB / ${items.length} 条</span>
    <h3>GitHub 项目动态</h3></div><p>按发布或提交时间排序，同一仓库每周保留最新一条。<small>${escapeHtml(coverage("github"))}</small></p></header>
    <div class="github-list">${items.map(item=>`<article class="github-item">
      <div class="github-meta"><span>${escapeHtml(item.company || item.source || "GitHub")}</span><time>${escapeHtml(item.date)}</time></div>
      <div><span class="category">${escapeHtml(item.kind || item.label || "项目动态")}</span><h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.summary)}</p><small>${escapeHtml(signalProject(item))}</small></div>
      <div class="source-actions">${outbound(item.url, item.mode==="release" ? "版本说明" : item.mode==="commit" ? "查看提交" : "查看项目")}
      ${item.repo && item.evidence_url !== item.url ? outbound("https://github.com/" + item.repo, "打开仓库") : ""}</div>
    </article>`).join("") || `<p class="channel-empty">${noResults(" GitHub ", githubSignals)}</p>`}</div>`;
}

function renderGithubLibrary() {
  if (!githubLibrary) return;
  const grouped = [...githubHistory.reduce((map, entry) => {
    const key = entry.url || `${entry.organization}/${entry.repository}`;
    if (!map.has(key)) map.set(key, {...entry, appearances: []});
    map.get(key).appearances.push(entry);
    return map;
  }, new Map()).values()].sort((left, right) => new Date(right.appearances[0].observed_at) - new Date(left.appearances[0].observed_at));
  githubLibrary.innerHTML = `<header class="github-library-head"><div><span>GITHUB ARCHIVE</span><h3>历史上榜项目</h3></div><p>保留 75 天。每一行是某个仓库曾进入当日 Top 5 的记录，可展开查看全部上榜日期、排名与 Stars。</p></header>${grouped.length ? `<div class="github-library-list">${grouped.map(project => {
    const latest = project.appearances[0];
    const bestRank = Math.min(...project.appearances.map(entry => entry.rank || 99));
    return `<details class="github-library-project"><summary><div><strong>${escapeHtml(project.organization || project.company)}</strong><h4>${escapeHtml(project.organization ? `${project.organization}/${project.repository}` : project.repository)}</h4></div><div><span>${project.appearances.length} 次上榜</span><small>最高 Top ${bestRank}</small></div></summary><div class="github-history-entries">${project.appearances.map(entry => `<article><time>${escapeHtml(entry.date)}</time><span>Top ${escapeHtml(entry.rank || "-")}</span><strong>${escapeHtml(Number(entry.stars || 0).toLocaleString())} Stars</strong><a href="${escapeHtml(safeUrl(entry.url))}" target="_blank" rel="noopener">仓库 ↗</a></article>`).join("")}</div></details>`;
  }).join("")}</div>` : `<div class="github-library-empty">历史库将在下一次可用的 GitHub Top 5 采集后开始累积。</div>`}`;
}

let xScope = "all";
function renderX(all) {
  const discoveryCount = all.filter(item => item.discovery).length;
  const items = xScope === "all" ? all : all.filter(item => Boolean(item.discovery) === (xScope === "discovery"));
  const groups = [["all","全部",all.length],["discovery","主题发现",discoveryCount],["watch","重点作者",all.length - discoveryCount]];
  xFeed.innerHTML = `<header class="x-head"><div><span>X / ${items.length} 条</span><h3>X 关键人物动态</h3></div>
    <p>重点作者和名单外发现分开呈现。公开索引可能漏帖。<small>${escapeHtml(coverage("x"))}</small></p></header>
    <div class="x-tabs" role="group" aria-label="按发现方式筛选">
      ${groups.map(([key,label,count])=>`<button type="button" data-x-scope="${key}" aria-pressed="${xScope === key}">${label} <b>${count}</b></button>`).join("")}
      <a class="x-directory" href="x-authors.html">X 作者名录 ↗</a>
    </div>
    <div class="x-list">${items.map(item=>`<article class="x-item">
      <div class="x-meta"><strong>${escapeHtml(item.person || item.author || item.org || "X 作者")}</strong>
      <span>${escapeHtml(item.handle ? "@" + item.handle.replace(/^@/,"") : item.source)}</span><time>${escapeHtml(item.date)}</time></div>
      <div class="x-copy"><span class="category">${escapeHtml([item.discovery ? "主题发现" : "重点作者",item.beat,item.org,item.mode==="index" ? "公开索引" : item.kind || "人物观点"].filter(Boolean).join(" · "))}</span>
        <h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.summary)}</p>
        ${item.signal ? `<small>${escapeHtml(item.signal)}</small>` : ""}</div>
      <div class="source-actions">${outbound(item.url,"查看原帖")}
        ${item.evidence_url && item.evidence_url !== item.url ? outbound(item.evidence_url,"公开索引") : ""}
        ${item.cross_url ? outbound(item.cross_url,"相关资料") : ""}</div>
    </article>`).join("") || `<p class="channel-empty">${xScope === "all" ? noResults(" X ", xSignals) : "当前分组暂无匹配记录，可切换到全部。"}</p>`}</div>`;
}

xFeed.addEventListener("click", event => {
  const button = event.target.closest("[data-x-scope]");
  if (!button) return;
  xScope = button.dataset.xScope;
  renderX(filterLane(xSignals));
  xFeed.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
});

const EVENT_TYPE_ORDER = [
  ["人事变动", "CEO、CTO、创始人和关键研究/业务负责人的加入、离任与任命", "people"],
  ["融资项目", "融资、投资、并购、IPO 与估值等改变公司或赛道结构的资本动作", "capital"],
  ["公司 / 组织变化", "独立运营、拆分、重组与控制权变化", "company"],
  ["模型 / 产品", "模型、API、产品与 Agent 能力的正式变化", "model"],
  ["开源 / 代码", "开放权重、代码仓库与可复现工程", "open-source"],
  ["安全 / 政策", "安全机制、监管、内容溯源与政策变化", "policy"],
  ["研究 / 论文", "新方法、论文、评测与科学工作流", "research"],
  ["具身 / 机器人", "人形机器人、物理交互与产业部署", "robotics"],
  ["脑机 / 临床", "脑机接口、神经技术与临床转化", "bci"],
  ["芯片 / 算力", "芯片、先进制程、算力与数据中心", "chips"],
];

function eventType(item) {
  const rawKind = String(item.kind || "").trim();
  const kindForClassification = rawKind && !GENERIC_EVENT_TYPE_LABELS.has(rawKind) && !/^实质技术进展$/i.test(rawKind) ? rawKind : "";
  const companyForClassification = /未归属|研究机构|未命名/i.test(String(item.company || "")) ? "" : item.company || "";
  const text = `${kindForClassification} ${item.label || ""} ${item.title || ""} ${item.summary || ""} ${item.project || ""} ${companyForClassification}`.toLowerCase();
  const headline = `${kindForClassification} ${item.label || ""} ${item.title || ""}`.toLowerCase();
  const categories = item.categories || item.topics || [];
  // Event semantics win over the underlying technology topic. This prevents
  // a personnel or financing story that mentions a model or robot from being
  // filed under brain-computer or robotics because of broad source tags.
  const capitalSignal = value => /融资|投资|领投|跟投|募资|收购|并购|acqui(?:re|sition)|merger|funding|financing|investment|ipo|上市|估值|全股票交易|(?:天使|种子|pre.?a|a|b|c|d)轮/.test(value);
  // "Team Agent" and similar product names are not personnel moves. Keep
  // Chinese "加入团队" and explicit company/lab/role cues, but avoid a
  // generic English "team" match.
  const peopleSignal = value => /人事|关键人物|人才流动|领导层|管理层|leadership|executive/.test(value) || /离职|离任|辞任|卸任|退出|离开|任命|担任|晋升|跳槽/.test(value) || /(?:加入|加盟|joins?|joined)\s*.{0,18}(?:公司|团队|实验室|任职|担任|出任|company|lab|as\b)/.test(value);
  if (peopleSignal(headline) && !capitalSignal(headline)) return "people";
  if (capitalSignal(headline) || capitalSignal(text)) return "capital";
  if (peopleSignal(text)) return "people";
  if (/独立运营|恢复独立|拆分|分拆|重组|组织变化|控制权|spin.?out|restructur|independent operation/.test(text)) return "company";
  if (/安全|风险报告|风险评估|监管|政策|司法|水印|c2pa|内容凭证|出口管制|system card|safety|risk report|risk assessment/.test(text)) return "policy";
  if (/开源|开放权重|代码|github|repository|repo/.test(text)) return "open-source";
  if (/论文|研究|评测|benchmark|科学|实验|方法|成果/.test(text)) return "research";
  if (/发布|上线|推出|正式版|版本|模型|api|launch|release|introduc|product|agent/.test(text)) return "model";
  if (categories.includes("robotics") || /具身|人形|机器人|灵巧手|物理交互/.test(text)) return "robotics";
  if (categories.includes("bci") || /脑机|神经接口|脑机接口|brain initiative|neural interface|临床试验/.test(text)) return "bci";
  if (categories.includes("chips") || /芯片|算力|晶圆|半导体|数据中心/.test(text)) return "chips";
  if (categories.includes("company")) return "company";
  return "model";
}

function renderTypeGroups(items) {
  const grouped = items.reduce((map, item) => {
    const type = eventType(item);
    if (!map.has(type)) map.set(type, []);
    map.get(type).push(item);
    return map;
  }, new Map());
  return EVENT_TYPE_ORDER.filter(([, , key]) => grouped.has(key)).map(([title, description, key], index) => {
    // Keep the scan newest-first, but put records without a defensible
    // company/organisation attribution at the end of each event type. This
    // keeps the primary reading path focused on accountable actors while
    // retaining lower-confidence discoveries instead of silently dropping
    // them.
    const typeItems = grouped.get(key).sort((left, right) => {
      const leftCompany = left.company || left.org || "未归属公司 / 研究机构";
      const rightCompany = right.company || right.org || "未归属公司 / 研究机构";
      return Number(isUnattributed(leftCompany)) - Number(isUnattributed(rightCompany)) || sortNewest(left, right);
    });
    return `<section class="type-section" id="event-type-${key}">
      <header class="type-section-head"><div><span>${String(index + 1).padStart(2, "0")} / EVENT TYPE</span><h3>${title}</h3></div><p>${description}<strong>${typeItems.length} 条</strong></p></header>
      <div class="type-event-grid">${typeItems.map(renderSignalRow).join("")}</div>
    </section>`;
  }).join("");
}

function renderWeeklyArchive() {
  const archive = document.querySelector("#weeklyArchiveLinks");
  if (!archive) return;
  const all = ["all", ...weekKeys];
  archive.innerHTML = all.map((key, index) => {
    const inWeek = item => key === "all" || mondayKey(item) === key;
    const count = allSignals.filter(inWeek).length;
    return `<button type="button" class="archive-week ${key === activeWeek ? "active" : ""}" data-archive-week="${key}"><span>${key === "all" ? "全量" : `第 ${all.length - index - 1} 周`}</span><strong>${weekLabel(key, true)}</strong><small>${count} 条收集</small></button>`;
  }).join("");
}

function render() {
  xScope = "all";
  const visibleInsights = filteredInsights().sort(sortNewest);
  const visibleX = filterLane(xSignals);
  const allVisibleSignals = [...filteredEvents().map(normalizedEvent), ...filteredRadar().map(normalizedRadar)].sort(sortNewest);
  const visibleGithub = filterLane(githubSignals);
  const companySignals = allVisibleSignals.filter(item=>!isGithubSignal(item) && !isXSignal(item));
  resultLabel.textContent = `${weekLabel(activeWeek, true)} / ${activeCompany === "all" ? regionNames[activeRegion] : activeCompany}`;
  resultCount.textContent = `${companySignals.length} 条公司/项目动态 + ${visibleGithub.length} 条 GitHub + ${visibleX.length} 条 X + ${visibleInsights.length} 条观察`;
  feed.innerHTML = renderTypeGroups(companySignals);
  renderGithub(visibleGithub);
  document.getElementById("jumpGithub").textContent = "GitHub · " + visibleGithub.length + " ↓";
  document.getElementById("jumpX").textContent = "X · " + visibleX.length + " ↓";
  renderX(visibleX);
  insightFeed.innerHTML = visibleInsights.length ? `<header class="insight-head"><div><span>PEOPLE & SOURCE WATCH</span><h3>人物与来源动态</h3></div><p>观点、实践与技术解读单独标注，不与已确认公司事件混写。</p></header><div class="insight-grid">${visibleInsights.map(item=>`<article class="insight-item"><div class="insight-author"><strong>${item.person}</strong><span>${item.handle}</span><small>${item.org}</small></div><div class="insight-copy"><div><span class="category">${item.kind}</span><time>${item.date}</time></div><h4>${item.title}</h4><p>${item.summary}</p><small>${item.signal}</small></div><a href="${item.url}" target="_blank" rel="noopener" aria-label="打开 ${item.person} 的原始来源">${item.source} ↗</a></article>`).join("")}</div>` : "";
  if (activeWeek === currentWeekKey && companySignals.length + visibleGithub.length + visibleX.length + visibleInsights.length === 0) {
    empty.innerHTML = `<strong>本周情报正在更新</strong><span>本周已建立，按纽约时间周一、周三、周五上午 10:00 增量更新。</span>`;
  } else {
    empty.innerHTML = `<strong>没有匹配的情报</strong><span>换一个区域、赛道或搜索词试试。</span>`;
  }
  empty.hidden = companySignals.length + visibleGithub.length + visibleX.length + visibleInsights.length > 0;
  renderWeeklyArchive();
}

function renderPipelineStatus() {
  const status = pipeline.status || {};
  document.querySelector("#pipelineCandidates").textContent = String(radarItems.filter(ordinary).length);
  document.querySelector("#pipelineSources").textContent = String(status.sources_total || 0);
  document.querySelector("#pipelineUpdated").textContent = status.generated_at ? new Intl.DateTimeFormat("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"America/New_York"}).format(new Date(status.generated_at)) : "尚未运行";
  const ingested = status.last_ingest?.count || 0;
  document.querySelector("#pipelineMessage").textContent = status.generated_at ?
    `主站上次导入 ${ingested} 条，${status.sources_error || 0} 个来源报错。GitHub 和 X 独立更新，覆盖情况见各栏。` : "主站暂无采集记录，GitHub 和 X 独立更新。";
}

function renderAtlas() {
  const atlasSignals = [...events.map(normalizedEvent), ...radarItems.map(normalizedRadar)].filter(item=>!isGithubSignal(item) && !isXSignal(item));
  const companies = [...atlasSignals.reduce((map,item) => {
    const current = map.get(item.company) || {name:item.company,en:item.companyEn || item.company,region:item.region,count:0,max:0,latest:eventDate(item)};
    current.count += 1; current.max = Math.max(current.max,Number(signalScore(item)) || 0); if(eventDate(item)>current.latest)current.latest=eventDate(item); map.set(item.company,current); return map;
  },new Map()).values()].sort((a,b)=>Number(isUnattributed(a.name)) - Number(isUnattributed(b.name)) || b.latest-a.latest || b.max-a.max);
  atlas.innerHTML = companies.map((item,index)=>`<button type="button" class="atlas-item" data-company="${item.name}"><span>${String(index+1).padStart(2,"0")}</span><div><strong>${item.name}</strong><small>${item.en}</small></div><em>${item.region === "cn" ? "CN+" : "GLOBAL"}</em><b>${item.count}</b></button>`).join("");
}

function selectCompany(company) {
  activeCompany = company;
  const item = [...events, ...radarItems].find(event => event.company === company);
  if (item) activeRegion = item.region;
  regionFilters.querySelectorAll("[data-region]").forEach(button => button.classList.toggle("active", button.dataset.region === activeRegion));
  render();
  document.querySelector("#briefing").scrollIntoView({behavior:"smooth"});
}

function buildEventDetail(item) {
  const rawTitle = String(item.title_zh || item.title || "").trim();
  let title = rawTitle
    .replace(/^(?:高瓴种子|硬氪首发|独角兽早知道[^|｜]*[|｜])\s*/i, "")
    .replace(/^(?:全球首个|全球第一|国内唯一)\s*/, "")
    .replace(/[，,]\s*[^，,。]*?(?:是|究竟|到底|开始|终于|大招|有惊喜|阳谋|泡沫|冲刺|实干派|举重|支持跨|下一代Agent范式|让机器人).*?[？?]?$/, "")
    .replace(/[:：]\s*(?:代码不是|不是写给|从“|从\")?.*(?:不是|大招|有惊喜|阳谋|泡沫|野蛮生长|品牌复利).*?$/, "")
    .replace(/[“\"]?千问之父[”\"]?\s*/g, "")
    .replace(/[“”\"]/g, "")
    .trim();
  let text = String(item.detail_zh || item.summary_zh || item.summary || "").trim();
  if (!text || /^(点击查看原文>?|查看原文>?|暂无摘要|待补充)$/i.test(text)) text = title;
  text = text
    .replace(/\s*(?:原始项目说明|Original description)\s*[:：].*$/i, "")
    .replace(/^(?:据|根据)\s*[^，。]{1,40}(?:报道|报道称|消息|披露)[，,]\s*/i, "")
    .replace(/^[^，。]{1,40}援引[^，。]{1,40}(?:称|表示)[，,]\s*/i, "")
    .replace(/^[^，。]{1,40}(?:报道|报道称)[，,]\s*/i, "")
    .replace(/^[^，。]{1,40}(?:官网|官方|报告)(?:显示|说明|披露)[，,]\s*/i, "")
    .replace(/(?:证监会)?官网显示[，,]\s*/i, "")
    .replace(/辅导备案报告显示[，,]\s*/i, "")
    .replace(/备案报告显示[，,]\s*/i, "")
    .replace(/^([^，。]{1,30})(?:官方)?(?:宣布|表示|说明|披露)[，,]\s*/, "$1：")
    .replace(/^DeepSeek 官方 API 文档将模型版本更新为/, "DeepSeek API 模型版本更新为")
    .replace(/^Anthropic\s*：/, "Anthropic 的")
    .replace(/^NVIDIA\s*：与/, "NVIDIA 与")
    .replace(/^NVIDIA\s+宣布与/, "NVIDIA 与")
    .replace(/^Anthropic 的2026 年/, "Anthropic 的 2026 年")
    .replace(/\s+/g, " ")
    .trim();
  const editorialMarkers = ["这条事件的具体变化", "该事件的价值", "事件的价值在于", "它的直接影响在于", "这里记录的是", "该条记录的是", "这不是", "不是普通", "不是手机", "不是单纯", "不把", "不纳入", "不冒充", "不能把", "值得观察", "尚待独立验证", "公司自述", "属于结构性", "属于生成式", "属于正式", "属于会改变", "会改变赛道", "反映 AI", "体现 AI", "重点是", "该页面不等同于", "它与", "合并展示", "第三方跑分", "旁证", "官方结论", "官方 API 文档", "官方说明", "官方帮助文档", "研究人员称", "公司称", "去掉", "只保留", "不写成", "价值在于", "它把", "暴露模型服务", "作者", "编辑", "智东西", "人才与组织网络"];
  const factual = text.split(/(?<=[。！？!?；;])\s*/).map(part => part.trim()).filter(part => part && !editorialMarkers.some(marker => part.includes(marker)));
  const result = (factual.slice(0, 3).join(" ") || title || text).trim().replace(/；\s*。/g, "。").replace(/。；/g, "。").replace(/ ：/g, "：").replace(/[；;]+$/, "");
  return result && !/[。！？!?]$/.test(result) ? `${result}。` : result;
}

function openDetail(id) {
  const item = [...events, ...radarItems].find(event => event.id === id);
  if (!item) return;
  const verified = item.signal_type === "verified";
  const company = item.company || item.org || "未归属公司 / 研究机构";
  const category = item.label || item.kind || "实质进展";
  const score = signalScore(item);
  const evidence = verified ? `${item.evidence || "—"} 级 · ${item.confidence || "待核验"}` : `候选雷达 · ${item.source || "来源待核验"}`;
  const why = item.why || item.evidence_note || (item.taste_reasons || []).join("；") || "这条信息已通过相关性筛选，仍需结合原文和交叉来源判断。";
  const next = item.next || "回到原始来源核对事实、日期与后续确认。";
  const detail = buildEventDetail(item);
  dialogContent.innerHTML = `<article class="dialog-body"><div class="dialog-company"><span>${escapeHtml(item.companyEn || item.org || "")}</span><strong>${escapeHtml(company)}</strong></div><span class="category">${escapeHtml(category)}</span><h2 id="dialogTitle">${escapeHtml(item.title)}</h2><p class="lead">${escapeHtml(item.summary || "")}</p><section class="dialog-section dialog-detail"><h3>事件阐述</h3><p>${escapeHtml(detail)}</p></section><div class="dialog-meta"><div><span>日期</span><strong>${escapeHtml(item.date || "")}</strong></div><div><span>重要度 / 相关性</span><strong>${escapeHtml(score)}</strong></div><div><span>证据与来源</span><strong>${escapeHtml(evidence)}</strong></div></div><section class="dialog-section"><h3>为什么重要</h3><p>${escapeHtml(why)}</p></section><section class="dialog-section"><h3>下一个观察点</h3><p>${escapeHtml(next)}</p></section><a class="source-link" href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener">打开原始来源 ↗</a></article>`;
  dialog.showModal();
}

regionFilters.addEventListener("click", event => {const button=event.target.closest("[data-region]");if(!button)return;activeRegion=button.dataset.region;activeCompany="all";regionFilters.querySelectorAll("[data-region]").forEach(x=>x.classList.toggle("active",x===button));render();});
weekFilters.addEventListener("click", event => {const button=event.target.closest("[data-week]");if(!button)return;activeWeek=button.dataset.week;activeCompany="all";renderWeekFilters();render();});
document.querySelector("#weeklyArchiveLinks")?.addEventListener("click", event => {const button=event.target.closest("[data-archive-week]");if(!button)return;activeWeek=button.dataset.archiveWeek;activeCompany="all";renderWeekFilters();render();document.querySelector("#briefing")?.scrollIntoView({behavior:"smooth"});});
topicFilters.addEventListener("click", event => {const button=event.target.closest("[data-topic]");if(!button)return;activeTopic=button.dataset.topic;topicFilters.querySelectorAll("[data-topic]").forEach(x=>x.classList.toggle("active",x===button));render();});
search.addEventListener("input",()=>{activeCompany="all";render();});
feed.addEventListener("click",event=>{const row=event.target.closest("[data-id]");if(row)openDetail(row.dataset.id);});
feed.addEventListener("keydown",event=>{const row=event.target.closest("[data-id]");if(row&&(event.key==="Enter"||event.key===" ")){event.preventDefault();openDetail(row.dataset.id);}});
atlas.addEventListener("click",event=>{const item=event.target.closest("[data-company]");if(item)selectCompany(item.dataset.company);});
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
document.querySelector("#themeToggle").addEventListener("click",()=>{const current=document.documentElement.dataset.theme;const prefersDark=window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=current==="dark"||(!current&&prefersDark)?"light":"dark";});

document.querySelector("#statEvents").textContent=String(allSignals.length).padStart(2,"0");
document.querySelector("#statCompanies").textContent=String(new Set([...events,...radarItems].map(x=>x.company)).size).padStart(2,"0");
document.querySelector("#statChina").textContent=String(allSignals.filter(x=>x.region==="cn").length).padStart(2,"0");
const shortcuts = document.createElement("div");
shortcuts.className = "channel-jumps";
shortcuts.innerHTML = '<a id="jumpGithub" href="#githubFeed">GitHub</a><a id="jumpX" href="#xFeed">X</a><a href="#githubLibrary">历史榜单 ↓</a>';
feed.before(shortcuts);
document.querySelector("#briefing").addEventListener("click", event => {
  const jump = event.target.closest("[data-latest]");
  if (!jump) return;
  const panel = jump.closest(".github-feed, .x-feed");
  activeWeek = jump.dataset.latest;
  renderWeekFilters();
  render();
  panel.scrollIntoView();
});
renderGithubLibrary();
const history = document.createElement("details");
history.className = "archive-fold";
history.innerHTML = '<summary>查看历史上榜项目和星数变化</summary>';
while (githubLibrary.firstChild) history.append(githubLibrary.firstChild);
githubLibrary.append(history);
xFeed.after(githubLibrary);
document.querySelector('a[href="#githubLibrary"]').addEventListener("click",()=>{history.open=true;});
renderAtlas();
renderWeekFilters();
renderPipelineStatus();
render();
if (["#xFeed","#githubFeed","#githubLibrary"].includes(location.hash)) {
  const target = document.querySelector(location.hash);
  if (target === githubLibrary) history.open = true;
  requestAnimationFrame(() => target.scrollIntoView({behavior:"instant"}));
}
});
