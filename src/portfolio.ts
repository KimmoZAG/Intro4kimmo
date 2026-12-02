export type Link = {
  label: string
  href: string
}

export type Project = {
  group: "llm" | "storage" | "vision"
  name: string
  subtitle: string
  period: string
  context: string
  summary: string
  details: string[]
  links?: Link[]
}

export const profile = {
  name: "张睿诚",
  englishName: "Kimmo Zhang",
  email: "kimmozrc@qq.com",
  github: "https://github.com/KimmoZAG",
  repository: "https://github.com/KimmoZAG/Intro4kimmo",
  photo: `${import.meta.env.BASE_URL}profile-photo.webp`,
}

const neuroMemPaper = { label: "论文", href: "https://proceedings.mlr.press/v306/zhang26cw.html" }
const sagePaper = { label: "论文", href: "https://proceedings.mlr.press/v306/liu26co.html" }
const candorCode = { label: "评测代码", href: "https://github.com/CGCL-codes/CANDOR-Bench" }

export const internship = {
  name: "数据流转与缓存优化",
  period: "2026.05 — 2026.10",
  summary: "参与数据基础设施研发，优化批量同步、跨地域分发和计算作业的数据准备。",
  metrics: [
    { value: "约 91%", label: "TB 级同步中单批耗时的降幅" },
    { value: "约 9%", label: "基于 PB 级样本估算的重复流量降幅" },
    { value: "约 12%", label: "缓存预热带来的端到端提速" },
  ],
  details: [
    "合并小文件同步任务，降低调度开销。",
    "优化数据分发，减少跨地域重复传输。",
    "提前准备作业所需数据，缓存命中率提升约 16%。",
  ],
}

export const projects: Project[] = [
  {
    group: "llm",
    name: "NeuroMem",
    subtitle: "流式大模型记忆评测基准",
    context: "华为合作 · ICML 2026 第一作者",
    period: "2025.06 — 2026.01",
    summary: "将记忆写入和检索交错执行，评估新信息持续流入时，外部记忆组件及其组合的准确度与效率。",
    details: [
      "改造 LoCoMo、LongMemEval 等数据集，构建插入与评测交替的流式负载。",
      "定义记忆生命周期，解耦 MemoryOS、Mem0 等记忆组件，提供可组合的记忆编排 API。",
      "搭建并对比多层级记忆体，评估智能体交互场景下不同组合的执行效率和准确度。",
    ],
    links: [neuroMemPaper, { label: "评测代码", href: "https://github.com/RIDE-Lab/neuromem-bench" }],
  },
  {
    group: "llm",
    name: "SAGE",
    subtitle: "大模型推理编排系统",
    context: "国自然基金 B 类项目 · ICML 2026 共同作者",
    period: "2024.10 — 2025.12",
    summary: "为多智能体科研工作流设计 DataStream 编排 API。组装 RAG、Self-LOOP 等负载时，相较 LangGraph 平均减少约 60% 的代码量。",
    details: [
      "解析提交的 DAG 并编译执行算子，按负载弹性扩缩算子以应对高负载。",
      "把 Agent 算子和 DAG 封装为可注册、可复用的服务，让多个科研工作流共享组件，由服务内部并行处理请求。",
      "用 pre-commit hook 建立分层架构约束，引入 Ruff 和 mypy 规范十人级团队的代码提交流程。",
    ],
    links: [sagePaper, { label: "项目仓库", href: "https://github.com/RIDE-Lab/SAGE" }],
  },
  {
    group: "llm",
    name: "vLLM-HUST",
    subtitle: "面向国产芯片的大模型推理引擎",
    context: "国家科技重大专项子课题",
    period: "2025.04 — 2026.03",
    summary: "面向 AI4SCI 和昇腾芯片优化跨副本路由及 KV 缓存回收。在指定 ShareGPT 负载下，P95 首 Token 延迟从 6.77 秒降至 0.63 秒。",
    details: [
      "订阅并追踪各副本的 KV 缓存事件，支持缺失事件回放和快照重建，通过独立连接池及有界队列隔离流式请求。相较随机路由，最长前缀路由将缓存命中率从 24.44% 提升至 47.88%。",
      "按可回收容量、解码进度和历史抢占次数选择暂停对象。在使用 Llama-3.1-8B-Instruct 和泊松到达的 ShareGPT 请求负载时，相较原生 vLLM 调度，P95 首 Token 延迟从 6.77 秒降至 0.63 秒，300 ms SLO 达标率从 68.4% 提升至 83.2%。",
    ],
    links: [
      { label: "项目主页", href: "https://vllm-hust.sage.org.ai/" },
      { label: "项目仓库", href: "https://github.com/vLLM-HUST/vllm-hust" },
    ],
  },
  {
    group: "storage",
    name: "HDFS 主动预热",
    subtitle: "Hadoop-HDFS HDD–SSD 预热系统",
    context: "校企合作 · Java 开发",
    period: "2024.09 — 2024.11",
    summary: "为 HDFS 设计分区级主动预热，追踪缓存元数据和进度，并在 block 迁移或分区变化时重试。",
    details: [
      "在指定流量下进行分区级预热，通过多粒度缓存重试机制保证目标分区的缓存完整度。",
      "设计客户端跟踪日志和数据面板，支撑开发与调试。",
    ],
  },
  {
    group: "vision",
    name: "重黎号火星车",
    subtitle: "机器人视觉系统开发",
    context: "国家重点研发计划",
    period: "2023.09 — 2024.05",
    summary: "在模拟场地开发火星车视觉系统，融合图像、点云和坐标变换数据。",
    details: [
      "基于 ROS2 搭建多节点采集框架，统一传感器时间戳到系统时钟。",
      "完成双目相机标定、场景采集和多模态原始数据整理。",
    ],
    links: [{ label: "项目报道", href: "https://news.cqnews.net/1/detail/1078102377734504448/web/content_1078102377734504448.html" }],
  },
  {
    group: "vision",
    name: "多模态点云处理系统",
    subtitle: "基于三维卷积和扩散模型",
    context: "本科毕业设计",
    period: "2022.12 — 2023.10",
    summary: "集成 PointNet++ 和 Point-E，通过 PyQt5 桌面端完成点云识别、分割和生成。",
    details: ["支持点云可视化，系统用于本科视觉课程教学。"],
    links: [{ label: "项目仓库", href: "https://github.com/KimmoZAG/ZRCGraduationProject" }],
  },
]

export const education = [
  {
    school: "华中科技大学",
    degree: "硕士 · 计算机科学与技术学院 · 计算机 07 班",
    lab: "服务计算技术与系统教育部重点实验室 · 金海-廖小飞系统组",
    period: "2024.09 — 2027.06",
    gpa: "3.72 / 4.0",
  },
  {
    school: "重庆邮电大学",
    degree: "本科 · 计算机科学与技术学院 · 卓越工程师班",
    lab: "图像认知重庆市重点实验室 · 高新波三维视觉组",
    period: "2020.09 — 2024.06",
    gpa: "3.45 / 4.0",
  },
]

type Publication = {
  venue: string
  title: string
  credit: string
  href?: string
  extra?: Link
}

export const publications: Publication[] = [
  {
    venue: "ICML 2026",
    title: "Neuromem: A Granular Decomposition of the Streaming Lifecycle in External Memory for LLMs",
    credit: "第一作者 · CCF A",
    href: neuroMemPaper.href,
  },
  {
    venue: "ICML 2026",
    title: "SAGE: A Dataflow-Native Framework for Modular, Controllable, and Transparent LLM-Augmented Reasoning",
    credit: "共同作者 · CCF A",
    href: sagePaper.href,
  },
  {
    venue: "SIGMOD 2026",
    title: "CANDOR-Bench: Benchmarking In-Memory Continuous ANNS under Dynamic Open-World Streams",
    credit: "第三作者 · CCF A",
    href: "https://doi.org/10.1145/3786630",
    extra: candorCode,
  },
  {
    venue: "ChinaStorage 2025",
    title: "解构大模型记忆",
    credit: "会议报告 · 第一作者",
  },
  {
    venue: "Signal Processing · 2024",
    title: "Cf3d: Category Fused 3d Point Cloud Retrieval",
    credit: "第一学生作者",
    href: "https://www.sciencedirect.com/science/article/pii/S0165168424004250",
  },
  {
    venue: "软件著作权 · 2023",
    title: "多模态点云处理系统",
    credit: "第一作者",
  },
  {
    venue: "专利 · 2023",
    title: "基于显著锚点几何嵌入的点云配准方法",
    credit: "第三作者",
    href: "https://patents.google.com/patent/CN117095033B/zh",
  },
]

export const honors = [
  { year: "2025", name: "华中科技大学校级学业一等奖学金" },
  { year: "2025", name: "CGCL 实验室一等奖学金" },
  { year: "2025", name: "NDBC 最佳系统演示奖" },
  { year: "2024", name: "华中科技大学校级学业二等奖学金" },
  { year: "2022", name: "MathorCup 数学建模挑战赛国家二等奖" },
  { year: "2022", name: "重庆邮电大学三好学生、科研先进个人" },
  { year: "2021", name: "第七届中国国际“互联网+”大学生创新创业大赛省级金奖" },
]

export const skills = [
  { area: "开发与工程", tools: "Python、C++、Java、Ruff、mypy、CI/CD" },
  { area: "智能体与推理", tools: "Agent Memory、RAG、DataStream、vLLM、Ascend" },
  { area: "数据与存储", tools: "Hadoop HDFS、Alluxio、数据分发、缓存预热" },
]
