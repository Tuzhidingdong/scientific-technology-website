---
routeSlug: "plumed-metadynamics-cv-convergence-diagnostics"
title: "PLUMED 元动力学：CV 选择、山丘高度与收敛诊断"
description: "系统选择 PLUMED 集体变量并校准高斯山丘参数，结合时间分块、独立重复和重加权观测量，判断自由能面是否真正收敛。"
category: "computational"
lang: "zh"
publishedAt: "2026-12-18"
updatedAt: "2026-12-18"
status: "published"
readingTime: "约 10 分钟"
tags:
  - "PLUMED"
  - "元动力学"
  - "集体变量"
  - "自由能"
keywords:
  - "PLUMED metadynamics CV 选择"
  - "PLUMED METAD HEIGHT SIGMA PACE"
  - "PLUMED 自由能收敛判断"
  - "PLUMED HILLS 分块分析"
  - "well-tempered metadynamics 诊断"
sources:
  - label: "PLUMED 2.10 手册：METAD"
    url: "https://www.plumed.org/doc-v2.10/user-doc/html/_m_e_t_a_d.html"
  - label: "PLUMED 2.10 手册：COORDINATION"
    url: "https://www.plumed.org/doc-v2.10/user-doc/html/_c_o_o_r_d_i_n_a_t_i_o_n.html"
  - label: "PLUMED 教程：元动力学、自由能误差与收敛"
    url: "https://www.plumed.org/doc-v2.9/user-doc/html/advanced-methods.html"
related:
  - "cp2k-aimd-energy-drift-thermostat-troubleshooting"
  - "computational-methods-reproducibility-checklist"
  - "lammps-lost-atoms-neighbor-potential"
faqs:
  - question: "自由能面看起来噪声很大时，是否应该直接增加集体变量？"
    answer: "不应直接增加。先检查已有变量能否区分目标亚稳态，以及是否存在遗漏的慢坐标造成滞后或不同重复之间转变路径不一致。"
  - question: "高斯山丘高度越小是否越安全？"
    answer: "较小高度可能减弱偏置的激进程度，但也可能降低探索效率，而且无法修复错误 CV 或不合适的沉积间隔。应结合温度、CV 波动、SIGMA、PACE 和偏置方案共同选择。"
  - question: "HILLS 重建的自由能面看起来稳定，是否证明已经收敛？"
    answer: "不能。还要比较独立时间区块或重复轨迹、状态占比、转变是否反复发生、重加权观测量及其不确定度。光滑的自由能面仍可能来自不充分采样。"
---

## 在调整 METAD 参数前，先诊断采样设计

元动力学通过沿选定集体变量（CV）间歇沉积具有历史依赖性的高斯偏置，加速体系探索。该方法只有在 CV 能够代表关键慢过程时，才能有效解决相应自由能问题。若遗漏重要的正交慢坐标，即使得到光滑的自由能面，体系仍可能被困在未采样的状态中。因此，收敛取决于物理过程是否被充分采样及分析是否可靠，而不是单个 PLUMED 输出文件。

首先写清楚模拟要区分哪些状态、哪些转变，以及最终要解释哪些观测量。对每个候选 CV，说明它代表的物理运动、单位和周期性，以及为何能区分亚稳态。检查选定 CV 是否只是与方便观察的结构描述符相关，却遗漏真正控制速率的重排过程。

## 1. 选择能够解析机理的 CV

有用的 CV 应能区分与科学问题相关的状态，并在转变过程中平滑变化。对于成键或配位变化，连续配位数或平滑接触函数通常比硬距离截断更稳健。对于构象转变，可考虑二面角、路径变量或经过合理对齐的 RMSD 描述符。对于溶剂介导过程，单一溶质间距往往不能反映缓慢的溶剂重排。

利用结构检查和短时间无偏轨迹识别候选慢坐标。将 CV 与其他独立观测量作图，例如配位数、氢键、溶剂占据、局部结构或反应进度。如果两个物理上不同的能谷映射到相同 CV 值附近，说明当前 CV 集合可能不完整。

不要把所有容易计算的描述符都加入偏置。高维偏置会增加自由能估计的收敛难度，也会削弱结果的可解释性。只有在证明存在隐藏过程时才增加变量；若 CV 选择尚不确定，可在控制条件下比较不同方案的短程试算。

## 2. 根据波动选择 SIGMA，而不是照搬模板

METAD 中的 SIGMA 表示沿各个 CV 沉积的高斯山丘宽度。它应反映体系自然涨落尺度以及区分相邻能谷所需的分辨率。宽度过窄会产生起伏剧烈的偏置并需要大量山丘；宽度过宽则会抹平不同状态，使势垒位置变得模糊。

可先从平衡无偏轨迹或短程约束试算估算局域波动尺度。应检查各个亚稳态内部的分布，而不只是整个轨迹的数值范围。对于周期变量，要正确处理周期边界，不能把角度当作普通无界标量。对于接触或配位数变量，需使用有物理意义的切换函数，并确保单位与 MD 引擎一致。

## 3. 联合选择 HEIGHT、PACE 与温度因子

HEIGHT 设置名义山丘高度，PACE 设置沉积间隔。这两个参数必须与 MD 时间步长、温度、CV 扩散速度、SIGMA 以及是否采用 well-tempered metadynamics 一起考虑。若相对于 CV 去相关时间过于频繁地沉积山丘，偏置变化可能快于坐标弛豫。过高山丘可能强行推动体系越过势垒，并造成重加权时重叠不足。

在 well-tempered metadynamics 中，BIASFACTOR 和 TEMP 决定偏置的 tempering 程度。不要直接复制其他分子或相态的某个高度或 bias factor。应通过短程试算检查沉积间隔期间 CV 的变化、偏置增长、状态转变频率和轨迹稳定性，并记录参数选择依据。

## 4. 联合监控 COLVAR 和 HILLS

COLVAR 记录所选 CV 随时间的变化及相关偏置量；HILLS 保存沉积的高斯信息，可用于重启和自由能重建。需要监控相关能谷是否都被访问、正反方向的转变是否反复出现，以及轨迹是否持续发现新的区域。HILLS 文件不断增长本身并不能说明采样有价值。

检查偏置随时间的变化，并比较不同时间窗口重建的自由能面。确保重启文件和 walker 标识一致。对于 multiple-walker 计算，应确认每个 walker 读取和写入的是预期共享 hill 文件，避免不同参数化的轨迹被无意混合。

## 5. 通过时间分块、独立重复与观测量检验收敛

不能从一张光滑的等高线图宣告收敛。应从相互独立的轨迹时间区块重建自由能面，并保持网格和分析设置一致。比较能谷自由能差、势垒位置和不确定度。可靠估计应在后续区块中持续稳定，并在统计误差范围内一致，而不是只在相邻帧之间相似。

使用 block analysis 估计误差；对于异质体系，还应比较独立重复或不同初始构型。检查转变是否反复发生、状态占比、自相关，以及未被直接施加偏置的重加权观测量。如果隐藏变量出现滞后，或不同重复停留在不同能谷，应增加采样或重新审视 CV 设计。

对于 well-tempered metadynamics，应使用所选 PLUMED 版本文档规定的重建和重加权流程。sum_hills 可由 HILLS 重建自由能，但输出仍是依赖充分采样程度的估计量。应保存分析命令、版本、网格、时间范围和修正选项。

## 6. 输入与论文报告要点

最小输入结构应先定义具有物理依据的 CV，再设置 METAD 的 ARG、SIGMA、HEIGHT、PACE、温度和 tempering 参数。示例数值仅作占位；变量名、单位、宽度、高度、沉积间隔、温度和偏置因子都必须依据试算确定。

论文中应报告 CV 定义和选择理由、单位、SIGMA、HEIGHT、PACE、BIASFACTOR、温度、时间步长、总采样长度、重启方案及收敛检验。归档 PLUMED 输入、MD 引擎输入、COLVAR、HILLS、重启数据、分析命令和自由能面。透明报告不确定度，比仅凭图形外观声称已经收敛更有说服力。
