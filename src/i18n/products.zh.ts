import type { Product } from "@/data/products";

export type ProductLocaleCopy = Pick<
  Product,
  "name" | "category" | "summary" | "description" | "capabilities" | "inputs" | "outputs" | "audience" | "availability" | "repositoryLabel"
>;

export const productsZh: Record<string, ProductLocaleCopy> = {
  "research-literature-pipeline": {
    name: "科研文献处理工作流",
    category: "文献智能处理",
    summary: "面向化学与材料研究的文献工作流：检索研究、获取有权限访问的全文与 SI 文件，并构建配对、可追溯的文献语料。",
    description: "为化学与材料研究建立结构化文献入口，将主题发现、候选筛选、机构授权访问、文件完整性检查、正文与补充信息配对，以及确定性预处理整合为可复用的科研输入流程。",
    capabilities: [
      "文献候选发现与筛选",
      "面向不同出版商的全文及补充文件处理",
      "正文与 SI 完整性检查及配对语料生成",
      "文本、表格和图像资源的确定性预处理",
      "证据索引与预处理质量报告",
    ],
    inputs: ["研究主题与年份范围", "必要时由用户提供的机构授权访问权限", "文献语料配置"],
    outputs: ["候选文献元数据表", "正文/SI 配对语料 CSV", "预处理源文件包", "证据索引与质量报告"],
    audience: "需要建立可重复文献获取与源文件预处理流程的科研团队。",
    availability: "预览阶段；机构访问权限及出版商使用条款仍由使用者负责。",
    repositoryLabel: "在 GitHub 查看项目",
  },
  "scientific-result-extraction": {
    name: "科研结果特征提取",
    category: "科研数据智能",
    summary: "以原文证据为基础的 Agent 工作流，从论文及补充信息中发现、提取、核对并记录定量研究结果。",
    description: "该工作流面向已经完成解析的科研文献，生成结构化结果记录。它将报告数值与样品身份、实验条件、实验流程及可比性说明分开保存，同时保留可追溯的源证据。",
    capabilities: [
      "来源导向与特征导向的独立发现流程",
      "带实验条件上下文的报告数值提取",
      "证据关联记录与遗漏审查",
      "独立结果核对、冲突追踪与复核",
      "带单位、别名和定义的结构化特征字典",
    ],
    inputs: ["已整理的文献语料", "解析后的正文/SI 文本与表格", "研究范围或特征 Schema"],
    outputs: ["结果特征记录", "去重后的特征字典", "证据与核对记录"],
    audience: "希望从化学、材料文献构建结构化研究数据集的科研人员。",
    availability: "开发预览版；完整产品封装和端到端验证仍在推进。",
    repositoryLabel: "查看 GitHub 项目",
  },
  "scientific-computing-toolkit": {
    name: "科学计算工具箱",
    category: "科研软件",
    summary: "模块化 Python 工具包，覆盖化学、电化学、光谱分析、分子模拟辅助工具与论文级科研可视化。",
    description: "将常用科研分析、计算输入构建、结果解析和绘图工具整合为统一的 Python 工具箱。该仓库采用 MIT License 开源；可进一步提供有价值的专业工作流、培训、集成和技术支持，而不是宣称对开源代码拥有独占权。",
    capabilities: [
      "科研绘图与论文图件样式",
      "电化学及光谱分析工具",
      "CP2K、VASP、ORCA、Multiwfn 和 LAMMPS 辅助工具",
      "结构处理与分子动力学分析工具",
      "命令行与 Python API 接口",
    ],
    inputs: ["科研数据文件", "部分计算模拟输出文件", "Python 分析工作流"],
    outputs: ["解析后的数值结果", "分析数据表", "科研图件与计算输入文件"],
    audience: "希望使用可复用科研工具和一致分析流程的研究人员。",
    availability: "公开开源项目。当前许可证及实现状态以仓库说明为准。",
    repositoryLabel: "探索开源工具包",
  },
  "manuscript-project-workflow": {
    name: "科研论文项目工作流",
    category: "科研自动化",
    summary: "面向长期科研项目的受控式迭代工作流，支持证据关联论文开发、定向修改、数据溯源与期刊规范检查。",
    description: "面向多轮数据接收、分析、写作、修改和审查的项目式工作流。系统强调如实报告已经完成的研究、保护原始数据，并让作者对关键科研决策保持明确控制。",
    capabilities: [
      "持续性论文项目与范围明确的变更请求",
      "关联源证据的论文蓝图",
      "不可变原始数据登记与决策历史",
      "基于依赖关系更新图表、论点与正文",
      "独立的科学审查和期刊规范检查流程",
    ],
    inputs: ["科研项目文件", "作者批准的任务范围与论文蓝图", "新数据及修改请求"],
    outputs: ["可追溯论文成果文件", "图件与表格", "审查报告", "投稿准备检查结果"],
    audience: "需要依据不断更新的实验和计算结果持续开发论文的科研团队。",
    availability: "私有开发预览版；随着产品封装推进，将逐步公开更多产品信息。",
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
