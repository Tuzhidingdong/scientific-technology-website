---
routeSlug: "computational-methods-reproducibility-checklist"
title: "计算材料论文 Methods 怎么写：DFT、MD 与 MLIP 可重复性检查清单"
description: "完整报告 DFT、分子动力学和机器学习原子势所需的软件版本、物理模型、数值参数、数据来源与验证方式。并附关键步骤、验证要点与适用边界。并说明常见误区。"
category: manuscript
categoryLabel: "科研写作"
lang: zh
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 10
status: published
readingTime: "10 min"
summary: "按电子结构计算、经典 MD 和 MLIP 三类工作流逐项整理 Methods 应报告的信息，强调可重复性，而不是简单罗列软件名称。"
tags:
  - "DFT 计算细节 论文"
  - "分子动力学 Methods 清单"
  - "MLIP 论文 可重复性"
  - "计算材料方法部分写法"
keywords:
  - "DFT 计算细节 论文"
  - "分子动力学 Methods 清单"
  - "MLIP 论文 可重复性"
  - "计算材料方法部分写法"
sources:
  - label: "CP2K 手册：SCF 收敛与数值设置"
    url: "https://manual.cp2k.org/cp2k-2026_2-branch/methods/dft/convergence.html"
  - label: "VASP Wiki：电子收敛排查"
    url: "https://vasp.at/wiki/Troubleshooting_electronic_convergence"
  - label: "MACE 文档：微调"
    url: "https://mace-docs.readthedocs.io/en/latest/guide/finetuning.html"
related:
  - "mace-finetuning-data-sampling"
  - "600-dpi-multipanel-figure-checklist"
  - "reviewer-mechanistic-calculations-minimal-dft"
faqs:
  - question: "只写软件名称和版本是否足够？"
    answer: "不够。还需要物理模型、数值设置、数据来源，以及计算结果与论文所报告性质之间的对应关系。"
  - question: "是否必须公开每个原始文件？"
    answer: "应遵守期刊规定和数据协议。合法可分享的输入、输出、脚本与参考数据应尽量提供；存在限制时要透明说明。"
---

<a id="software-and-model"></a>
## 1. 说明真正执行计算的软件和物理模型

应写出实际生成结果的软件及其版本，而不仅仅是方法类别。区分结构生成、电子结构计算、分子动力学、后处理和绘图分别使用了什么程序。如果整个工作流调用了多个计算引擎，要说明每个引擎的输出如何进入最终结果。

物理模型也必须足够完整，使其他研究者能够重建：组分、原子数、几何结构来源、边界条件、电荷、自旋、表面终止、溶剂表示、约束，以及外加电场或其他外部条件。仅给出软件名称不能替代模型描述。

<a id="dft"></a>
## 2. DFT 与电子结构计算细节

报告交换关联泛函、色散修正、基组或平面波截断能、赝势或 PAW 数据集、相对论处理、k 点网格、展宽方法和电子收敛阈值。分子计算还应写明电荷、多重度、溶剂模型、积分网格以及使用的有效芯势。周期体系应说明晶胞参数、真空层、slab 厚度，以及实际使用的偶极或静电修正。

说明几何优化判据，并区分单点能、弛豫能量和经过修正的物理量。如果比较自旋态或吸附构型，要交代参考态，并确保设置一致。若某个关键词与软件版本有关，应同时给出程序版本，避免使用含义不明确的缩写。

<a id="md"></a>
## 3. 分子动力学和力场细节

经典 MD 应说明力场或势函数名称、参数文件来源与版本、原子类型映射、单位体系、pair 与成键截断、长程静电、边界条件、时间步长、积分器、恒温器/恒压器、系综、目标温度或压力和随机种子。还要将结构最小化、平衡阶段与正式生产轨迹分开描述。

报告原子数、模拟总时长、坐标与热力学信息保存频率，以及哪些轨迹帧进入了最终分析。对于反应力场或机器学习势，还要说明支持的化学体系，以及如何确认模拟构型没有超出模型的有效适用域。

<a id="mlip"></a>
## 4. 机器学习原子势细节

说明模型架构与 checkpoint、训练代码及版本、参考计算方法、数据集版本、成分和构型覆盖、训练/验证/测试集划分、随机种子、损失项及权重、优化器、学习率计划、batch size、训练轮数和必要的硬件信息。还要说明模型是从头训练、微调，还是采用 replay 或多头结构进行适配。

分别报告能量、力和应力验证指标，并说明测试集与训练集的差异。必要时提供子组误差、分布外测试和物理稳定性检验。随机划分得到的低 RMSE，并不能证明模型可以迁移到新的成分、物相、表面或缺陷。

<a id="data-and-artifacts"></a>
## 5. 让每项结果都能追溯到具体文件

归档输入文件、输出日志、结构文件、势函数或 checkpoint 标识、数据清单、分析脚本和绘图源文件。如果数据不能公开，应说明原因，并在数据协议允许的范围内提供最大程度的可复现信息。不要发布机构登录凭据、受许可限制的文件、私有输入文件或保密源记录。

尽可能使用有稳定版本号的代码仓库发布或带 DOI 的记录。保存精确 commit/release、软件构建选项和运行环境。Methods 应使读者能够判断究竟是哪些文件和版本生成了论文中的图或表。
