import type { SpecialistService } from "@/data/services";

export const servicesZh: SpecialistService[] = [
  {
    id: "computational",
    number: "01",
    title: "定制化量子化学计算",
    eyebrow: "计算科学 / DFT 与原子尺度建模",
    summary: "围绕明确科学问题开展第一性原理与原子尺度计算支持。工作从研究体系、目标物理量、软件环境和模型依据开始，而不是先套用固定计算套餐。",
    scope: [
      "DFT 模型设计、电荷与自旋态评估",
      "结构、能量、吸附和电子结构计算流程",
      "收敛性诊断与有依据的方法对比",
      "AIMD、反应路径及相关原子尺度分析规划",
      "可复现输入、计算溯源与结果解释",
    ],
    deliverables: [
      "经确认的计算方案与模型假设",
      "输入文件、收敛记录与运行说明",
      "包含不确定性和局限说明的结果分析",
      "可复现脚本、图件与技术交接材料",
    ],
    ctaLabel: "咨询量化计算支持",
    ctaHref: "/zh/contact/?topic=computational-support",
    guideLabel: "阅读 SCF 不收敛排查指南",
    guideHref: "/zh/guides/scf-convergence-troubleshooting/",
  },
  {
    id: "manuscript",
    number: "02",
    title: "深度论文润色与审稿返修",
    eyebrow: "论文支持 / 深度编辑",
    summary: "针对科学论证、技术一致性和逐条审稿回复提供实质性稿件支持。科学主张仍由作者掌控，所有实质性修改均需作者审定。",
    scope: [
      "论证结构、摘要、结果与讨论的深度编辑",
      "逐条审稿回复规划与修改过程跟踪",
      "方法、图表、术语和数据一致性检查",
      "保留专业含义与作者表达的语言润色",
      "期刊要求及投稿文件包检查",
    ],
    deliverables: [
      "附带修改记录的编辑稿件",
      "审稿回复矩阵与回复信草稿",
      "全文一致性和投稿准备清单",
      "待作者确认的问题与核验记录",
    ],
    ctaLabel: "咨询论文润色与返修",
    ctaHref: "/zh/contact/?topic=manuscript-support",
    guideLabel: "阅读审稿返修与论文表达指南",
    guideHref: "/zh/guides/peer-review-revision-human-centred-editing/",
  },
];
