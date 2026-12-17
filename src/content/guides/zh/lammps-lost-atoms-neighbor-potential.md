---
routeSlug: "lammps-lost-atoms-neighbor-potential"
title: "LAMMPS Lost atoms 报错排查：时间步长、邻居表与势函数"
description: "从原子异常运动、初始重叠、时间步长、邻居表重建、力场单位和通信截断范围定位 LAMMPS Lost atoms 根因。并附关键步骤、验证要点与适用边界。并说明常见误区。"
category: computational
categoryLabel: "分子动力学"
lang: zh
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
readingMinutes: 8
status: published
readingTime: "8 min"
summary: "区分真实原子逸出与数值不稳定，并排查势函数、单位、邻居表和 ghost atom 通信问题的实用流程。"
tags:
  - "LAMMPS Lost atoms 报错"
  - "LAMMPS 时间步长 Lost atoms"
  - "LAMMPS neighbor list"
  - "LAMMPS 势函数单位错误"
keywords:
  - "LAMMPS Lost atoms 报错"
  - "LAMMPS 时间步长 Lost atoms"
  - "LAMMPS neighbor list"
  - "LAMMPS 势函数单位错误"
sources:
  - label: "LAMMPS 文档：错误与警告"
    url: "https://docs.lammps.org/Errors_details.html"
  - label: "LAMMPS 文档：邻居表"
    url: "https://docs.lammps.org/Developer_par_neigh.html"
  - label: "LAMMPS 文档：Pair styles 与截断半径"
    url: "https://docs.lammps.org/pair_style.html"
related:
  - "mace-finetuning-data-sampling"
  - "cp2k-solid-liquid-interface-convergence"
  - "computational-methods-reproducibility-checklist"
faqs:
  - question: "意外 Lost atoms 能否用 thermo_modify lost ignore 解决？"
    answer: "通常不能。只有原子确实会按物理模型主动离开体系时才考虑这种设置，它不是数值稳定性修复方法。"
  - question: "出现 Lost atoms 是否应该总是增加 communication cutoff？"
    answer: "只有证据指向 ghost atom 通信范围不足时才有必要，例如合理的成键作用超过默认范围。它无法修复爆炸式动力学。"
---

<a id="what-it-means"></a>
## 1. Lost atoms 实际意味着什么

LAMMPS 会在运行过程中检查原子归属。Lost atoms 表示在检查时，全局原子数与各 MPI rank 所拥有的原子数之和不再一致。它是一个症状，不是根因诊断。在封闭的周期性体系中，意外丢失原子通常说明原子运动或通信设置已经超出当前模拟配置能够安全处理的范围。

不要第一时间添加 thermo_modify lost ignore。LAMMPS 文档把 warning 或 ignore 处理留给确实会主动移除原子的模拟，例如蒸发或溅射。若丢失是意外发生的，屏蔽报错只会把显式失败变成可能无法察觉的轨迹损坏。

<a id="unstable-dynamics"></a>
## 2. 优先检查原子重叠、力、时间步长和晶胞变化

检查最后一个有效轨迹帧和首次失败的时间步。重点寻找严重原子重叠、过短接触、爆炸式原子力、NaN/Inf、异常大的速度和快速晶胞形变。初始结构堆积不合理时，极大的加速度可能在恒温器发挥平衡作用之前就产生。

生产 MD 前应先进行结构最小化或温和松弛。对不稳定的初始阶段降低时间步长，并确认该设置能够解析体系中最快的振动。LAMMPS 记录了 fix nve/limit 和 fix dt/reset 等临时稳定化工具，可用于限制或自适应位移；它们应作为受控的启动手段，而不是替代可靠力场。

- 检查最小原子间距及周期镜像之间是否重叠。
- 检查报错前的最大力、最大速度、温度和压力。
- 在生产 MD 前测试保守时间步长和短程最小化。
- 检查 shrink-wrap 边界是否导致晶胞突然塌缩。

<a id="neighbor-communication"></a>
## 3. 区分邻居表问题与通信截断范围问题

邻居表截断半径等于力截断半径加 skin。如果邻居表重建前原子移动过远，就可能漏掉本应参与计算的相互作用。可临时使用保守的重建设置并检查邻居表统计；只有体系稳定后再考虑放宽。增加 skin 或每步重建可以用于诊断，但不应掩盖原子力异常。

成键相互作用还存在另一种问题：键合伙伴可能移动到 ghost atom 的通信范围之外。LAMMPS 可以使用 comm_modify cutoff 调整通信范围，但更大的范围会增加内存与通信开销。如果成键原子分离是由于动力学不稳定造成的，单纯增加通信距离只会延后报错。

<a id="potential-units"></a>
## 4. 核对势函数、pair_coeff 映射与单位体系

错误的 pair_style、pair_coeff 映射、原子类型顺序、势函数文件或 units 设置，可能产生数值有限但物理上离谱的力。核对势函数预期单位、元素顺序、截断半径与支持的原子类型。一部分 LAMMPS 势函数文件带有 UNITS 元数据；外部来源的文件可能没有，因此程序未必会自动发现单位不匹配。

确认所有必需的相互作用都已经定义，且没有把某种原子类型映射到错误元素。对于 hybrid 势函数，还要逐项检查 pair_coeff 是否覆盖了预期类型组合，以及长程静电设置是否与所选 pair style 相容。

<a id="reproduction"></a>
## 5. 先让失败可重复，再恢复并行规模

使用单核或较少 MPI rank 运行一个短任务，并提高 thermo 输出频率、缩短轨迹 dump 间隔，使其覆盖首次失败前后的过程。固定初始坐标、速度、随机种子、势函数文件和时间步长。如果只有改变 MPI 分解方式后报错才消失，应重点检查处理器子域尺寸、通信距离、邻居表重建时机和极端单原子位移。

修正根因后，再用目标 MPI 布局和生产设置重复运行。记录 LAMMPS 版本、加速包、units、势函数来源、时间步长、邻居表与通信设置、恒温/恒压器、随机种子和重启文件来源。程序不再报错并不代表模拟通过验证，还要检查能量、温度、结构和守恒行为是否合理。
