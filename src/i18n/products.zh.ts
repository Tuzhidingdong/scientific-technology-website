import type { Product } from "@/data/products";

export type ProductLocaleCopy = Pick<
  Product,
  | "name"
  | "category"
  | "summary"
  | "description"
  | "capabilities"
  | "inputs"
  | "outputs"
  | "workflow"
  | "boundary"
  | "audience"
  | "availability"
  | "repositoryLabel"
>;

export const productsZh: Record<string, ProductLocaleCopy> = {
  "research-literature-pipeline": {
    name: "科研文献处理工作流",
    category: "文献智能处理",
    summary: "可重复的科研文献入口：筛选研究文献、获取用户有权访问的全文与补充信息，并构建可追溯的正文/SI 配对源文件包。",
    description: "Chem-Literature 将明确的研究主题转化为经过筛选、可在本地追溯的文献语料。它整合学术文献发现、出版类型筛选、出版商适配的文件获取、实体文件校验、正文/SI 配对和确定性预处理。生成的配对 CSV 是后续科研数据工作流的正式输入边界。",
    capabilities: [
      "通过 OpenAlex 按研究主题发现文献并筛选元数据",
      "从原创研究语料中排除综述、观点、社论和会议摘要等出版类型",
      "针对支持的出版商下载路线处理全文与补充文件",
      "在正文/SI 配对前进行文件签名和本地文件完整性检查",
      "对 PDF 及支持的补充材料进行确定性预处理，生成证据索引和质量报告",
      "记录逐篇处理状态并支持续跑",
    ],
    inputs: [
      "研究主题、关键词和年份范围",
      "必要时由用户提供的机构 WebVPN 会话 Cookie",
      "工作流配置与本地输出位置",
    ],
    outputs: [
      "包含文献发现元数据的 literature_candidates.csv",
      "作为正文/SI 配对语料边界的 research_corpus_paired.csv",
      "下载到本地的全文 PDF 与 SI 文件",
      "逐篇预处理包，包含提取文本、表格、图像资源、证据索引和质量报告",
    ],
    workflow: [
      { title: "定义检索范围", detail: "设置研究主题、关键词与发表年份范围，确定候选文献发现任务。" },
      { title: "发现并筛选文献", detail: "收集学术元数据，并从原创研究语料中排除不符合范围的出版类型。" },
      { title: "获取有权限访问的文件", detail: "使用支持的出版商路线和用户授权的机构访问方式获取全文与 SI。" },
      { title: "校验并配对", detail: "检查本地文件及文件签名，只将正文和 SI 均验证存在的记录保留在配对语料中。" },
      { title: "预处理并报告", detail: "提取可检索文本、表格和图像资源；生成证据索引、逐篇质量报告，并将预处理状态写回 CSV。" },
    ],
    boundary: "机构访问凭据及出版商许可必须由用户自行提供并确保授权。工作流不会提供订阅权限，也不会绕过出版商条款。确定性预处理不执行 OCR；遇到扫描页时会如实标记，而不是将其伪装成已提取文本。",
    audience: "需要建立可重复、可审计文献获取和源文件预处理流程的化学与材料研究人员。",
    availability: "预览工作流。使用者需要准备本地 Python 环境；必要时还需提供自己有权使用的机构访问权限。",
    repositoryLabel: "在 GitHub 查看公开项目",
  },
  "scientific-result-extraction": {
    name: "科研结果特征提取",
    category: "科研数据智能",
    summary: "以证据为中心的结果提取工作流，将已经解析的文献包转化为包含条件上下文的结果记录和去重后的特征字典。",
    description: "Feature_create 是 Chem-Literature 之后的结构化结果处理环节。它读取上游生成的 research_corpus_paired.csv 及已有预处理包，本身不重新解析源 PDF，也不重新解压 SI。通过相互独立的发现流程和确定性 Python 校验，尽量保留报告数值、源证据、样品身份及实验上下文，不把不确定或不可比较的结果强行合并。",
    capabilities: [
      "来源导向的结果发现与数值提取",
      "独立的特征导向发现与遗漏审查",
      "保留页码、段落、表格行及关联图像证据的任务分块",
      "稳定记录 ID、证据校验、结果核对与冲突追踪",
      "显式覆盖度统计与可恢复的任务处理",
      "确定性导出正式结果记录与特征字典",
    ],
    inputs: [
      "上游 chem-literature 生成的 research_corpus_paired.csv",
      "逐篇预处理包，包括 main_analysis.md、si_analysis.md、提取表格、图像资源和 evidence_index.json",
      "研究范围及可选的特征 Schema",
    ],
    outputs: [
      "result_feature_records.txt：每个报告结果值对应一条带证据的记录",
      "result_feature_list.txt：去重后的特征字典，包含定义、别名、单位、方法及可比性说明",
      "辅助 Registry、审计、核对和运行记录",
    ],
    workflow: [
      { title: "读取上游语料", detail: "以 CSV 和已有预处理包为数据边界；原始 PDF 仅作为来源凭据，不发送给提取 Worker。" },
      { title: "构建有边界的证据任务", detail: "将已解析文本、表格和关联图像资源组织为可追溯任务块，不静默截断超限证据。" },
      { title: "执行独立发现流程", detail: "分开进行来源导向提取与特征导向发现/遗漏审查；Worker 模型必须通过配置的免费价格检查。" },
      { title: "校验并核对", detail: "通过确定性检查将数值绑定到源证据，保留上下文、记录冲突并保留未解决项目。" },
      { title: "导出正式成果", detail: "生成带来源追溯和可比性说明的结果记录与去重特征列表。" },
    ],
    boundary: "该项目依赖 Chem-Literature 已解析的输出，并不是 PDF/SI 解析器。当前 README 将其定位为架构与接口基线，尚未宣称端到端实现完成或达到生产就绪状态。模型是否可用及其免费价格必须在运行时核验，不能回退到付费模型。",
    audience: "希望从化学与材料文献构建结构化、证据可追溯数据集的研究团队。",
    availability: "早期开发预览版。架构与输出接口已经定义，完整端到端验证和产品封装仍在推进。",
    repositoryLabel: "在 GitHub 查看公开项目",
  },
  "scientific-computing-toolkit": {
    name: "科学计算工具箱",
    category: "科研软件",
    summary: "模块化 Python 工具包，覆盖科研数据分析、光谱、电池电化学、模拟输入与结果解析，以及论文级科研绘图。",
    description: "chem-scitoolkit 将可复用的化学与材料科学工具整合为 Python 软件包和命令行接口。模块覆盖动力学、电化学、光谱分析、部分量子化学与分子模拟辅助工具、结构和轨迹分析，以及科研图件制作。轻量级自然语言接口可通过本地 Ollama 服务或确定性的离线规则路由任务。",
    capabilities: [
      "动力学拟合、热力学计算与部分反应模型",
      "电池电化学工具：循环曲线、dQ/dV、CV 与 EIS 可视化",
      "XRD、FTIR、Raman、XPS 和 EPR 分析及绘图辅助",
      "部分 CP2K、VASP、ORCA、Multiwfn 和 LAMMPS 输入构建与输出解析",
      "结构转换、晶体学参数与分子动力学轨迹分析",
      "面向 Nature/JACS 图件的样式、尺寸、导出与多面板拼图",
      "Python API、命令行工具及可选本地 Agent 路由",
    ],
    inputs: [
      "数值测量数据与光谱数据",
      "结构文件及支持的模拟输入/输出文件",
      "Python 分析脚本或命令行指令",
    ],
    outputs: [
      "解析后的数值结果与分析表格",
      "电化学、光谱、动力学和轨迹分析图件",
      "部分计算输入文件与调度脚本",
      "面向论文发表的图件及拼图",
    ],
    workflow: [
      { title: "选择功能模块", detail: "根据任务选择动力学、电化学、光谱、模拟、结构、轨迹或可视化工具。" },
      { title: "提供数据或结构", detail: "通过 Python API 或 CLI 输入数值文件、结构文件或支持的计算输出。" },
      { title: "执行明确的操作", detail: "调用有文档说明的分析、解析、输入构建、格式转换或绘图函数；也可选择本地自然语言路由。" },
      { title: "检查并导出", detail: "在使用者自己的科研环境中检查数值结果，并导出输入文件、数据表或图件。" },
    ],
    boundary: "该工具箱是科研软件辅助层，不是托管计算服务，也不替代 CP2K、VASP、ORCA、LAMMPS 等外部计算引擎。实际计算需要用户自行配置相应软件、许可证和计算资源。仓库采用 MIT License；不能将开源代码宣传为 Aequo 独占交付物。",
    audience: "希望在自己的 Python 环境中使用可复用科研工具，建立一致分析与绘图流程的研究人员。",
    availability: "公开 MIT 开源项目。安装方式和可选依赖见 GitHub；外部科研计算引擎仍需单独配置。",
    repositoryLabel: "探索 MIT 开源代码",
  },
  "manuscript-project-workflow": {
    name: "科研论文项目工作流",
    category: "科研自动化",
    summary: "项目优先的论文开发框架，支持迭代写作、受控数据接收、证据关联修改、依赖追踪与期刊规范检查。",
    description: "Scientific Manuscript Automation Framework（SMAF）将论文视为持续推进的科研项目，而不是一次性生成的文档。它旨在让作者批准的任务范围、源文件、分析成果、论点、图件、修改和审查记录在多轮工作中保持关联。",
    capabilities: [
      "通过范围明确的 Change Request 和元数据快照维护长期项目",
      "写作任务启动前提出并等待作者批准论文蓝图",
      "不可变登记原始接收文件，并以追加方式记录数据决策",
      "显式依赖图与下游过期影响追踪",
      "分离分析/写作、批判性审查及期刊规范职责",
      "带角色权限与来源校验的结构化任务/结果交接",
    ],
    inputs: [
      "作者提供的科研文件、既有分析结果和论文成果",
      "作者定义的任务范围与批准的论文蓝图",
      "新数据集、替换文件或定向修改请求",
    ],
    outputs: [
      "可追溯的论文草稿及范围明确的修改成果",
      "关联项目证据的图件与表格文件",
      "科学审查意见与期刊投稿准备报告",
      "项目快照、数据来源和变更历史",
    ],
    workflow: [
      { title: "登记项目", detail: "盘点作者提供的文件、保护原始文件、记录哈希并建立持续项目状态。" },
      { title: "批准论文计划", detail: "将现有证据映射至论点、方法和拟议图件，形成必须经作者批准的论文蓝图。" },
      { title: "执行范围明确的任务", detail: "只分析或撰写本轮要求的部分；通过依赖关系标记受数据变化影响的图件、论点和正文。" },
      { title: "审查与准备", detail: "分别执行科学审查和期刊规范检查，并将结果交由作者决定。" },
    ],
    boundary: "SMAF 是私有开发框架，不是公开的自助式产品。README 标注版本 0.6，并明确列出尚未完成的能力；它尚未被定位为生产验证过的自主论文系统，也不会代替作者提交论文。",
    audience: "需要依据不断变化的实验与计算结果持续推进论文的科研团队。",
    availability: "私有开发阶段。暂不提供公开下载或生产就绪的自助服务；可通过 Aequo 联系讨论。",
    repositoryLabel: "查看项目",
  },
};

export function productCopy(product: Product, locale: "en" | "zh") {
  if (locale === "en") return product;
  const translated = productsZh[product.slug];
  return translated ? { ...product, ...translated } : product;
}

export function statusLabel(status: Product["status"], locale: "en" | "zh") {
  if (locale === "en") return status;
  return status === "Open-source" ? "开源项目" : status === "Preview" ? "预览版" : "开发中";
}
