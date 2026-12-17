---
routeSlug: "multiwfn-charge-analysis-bader-cm5-hirshfeld-guide"
title: "Multiwfn 电荷与键级分析：Bader、Hirshfeld、CM5 与 IGMH"
description: "选择可辩护的 Multiwfn 电荷、键级与 IGMH 分析方法，并排查波函数、电子密度网格、文件格式和结果解释问题。"
category: "computational"
lang: "zh"
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
status: "published"
readingTime: "约 10 分钟"
tags:
  - "Multiwfn"
  - "Bader"
  - "Hirshfeld"
  - "CM5"
  - "IGMH"
  - "bond order"
keywords:
  - "Multiwfn Bader Hirshfeld CM5"
  - "Multiwfn IGMH 分析"
  - "Multiwfn 电荷分析报错"
  - "Multiwfn Mayer Wiberg 键级"
sources:
  - label: "Multiwfn 官方网站与手册下载"
    url: "https://sobereva.com/multiwfn/"
  - label: "Multiwfn Quick Start：电荷、键级与 IGMH 模块"
    url: "https://sobereva.com/multiwfn/misc/Multiwfn%20quick%20start.pdf"
  - label: "Henkelman Group：Bader 电荷分析"
    url: "https://theory.cm.utexas.edu/bader/"
related:
  - "computational-methods-reproducibility-checklist"
  - "vasp-dft-plus-u-hubbard-parameter-selection"
  - "orca-scf-convergence-open-shell"
faqs:
  - question: "Bader、Hirshfeld 和 CM5 电荷能否当作同一种原子可观测量比较？"
    answer: "不能。它们采用不同的电子密度划分或电荷修正定义。只有在方法、密度、几何和数值设置一致时，才适合比较趋势。"
  - question: "IGMH 输出的是原子电荷或键级吗？"
    answer: "不是。IGMH 基于 Hirshfeld 划分的分子密度进行相互作用区域分析，不能替代电荷或键级分析。"
  - question: "为什么更换波函数文件后 Multiwfn 结果会变化？"
    answer: "新文件可能对应不同几何、基组、电子密度、自旋态或理论水平。应检查收敛波函数、原子顺序和网格是否对应同一结构。"
---

## 先明确分析究竟要证明什么

原子电荷、键级和弱相互作用图回答的是不同问题。电荷方法将电子密度划分到原子，或把电子布居转换为原子中心数值；键级指标估算特定形式的轨道或密度共享；IGMH 则基于 Hirshfeld 划分的分子密度展示相互作用区域。这些输出不能互相替代，也不能统称为电荷转移或键强度的直接证据。

打开 Multiwfn 前，先定义目标观测量：原子净电荷、片段间电荷重新分布、键级趋势，还是分子间接触的空间位置。选择一种主要描述符；如果结论可能受方法影响，再增加一种独立交叉检验。

## 1. 理解不同电荷模型实际测量的量

Bader/QTAIM 分析根据电子密度梯度的零通量面划分空间，属于实空间划分方法，可以处理网格密度，但数值质量取决于密度网格，以及对芯电子和价电子密度的适当处理。

Hirshfeld 方法根据 promolecule 原子密度构造 stockholder 权重，通常较平滑且具有化学可解释性，但电荷绝对值可能相对较小。Hirshfeld-I 会迭代更新参考原子，是不同的变体。CM5 则是在 Hirshfeld 布居基础上进一步修正，以改善其对特定分子电荷基准的表现；它不是新的实空间盆划分方法。不能把 CM5 数值标注成 Bader 电荷。

## 2. 将电荷、键级和 IGMH 放在不同证据轨道

Mayer 和 Wiberg 键级依赖轨道基组及布居形式。Fuzzy bond order、基于拉普拉斯算符的指标也具有各自定义与敏感性。键级趋势应在一致的基组、轨道表示、几何和理论方法下比较。没有校准或其他证据支持时，不应把键级指标直接等同于真实键强度。

IGMH 是基于 Hirshfeld 划分的独立梯度模型分析，能够突出与相互作用相关的空间区域，通常结合 sign(lambda2)rho 和约化梯度进行可视化。它不负责分配原子电荷，也不能单独证明共价键或给出唯一相互作用能。若主张需要能量或成键证据，应结合几何、电子密度拓扑、光谱或能量分解分析。

## 3. 运行模块前先验证波函数与电子密度

应使用由待分析的准确收敛结构和电子态生成的波函数文件。Multiwfn 支持的格式取决于安装版本、计算软件和文件内容，需查阅对应手册。对于周期性 VASP 工作流，基于 CHGCAR 的 Bader 流程并不自动等同于分子波函数分析。

检查原子顺序、总电荷、多重度、基组和 ECP 信息、几何结构，以及电子密度是全电子还是仅价电子。Bader 积分可能对网格密度和全电子密度重构敏感。比较多个体系时，应尽量保证密度生成设置和数值质量具有可比性。

## 4. 通过可重复的文件检查启动 Multiwfn

下面的 shell 包装脚本用于确认目标波函数文件存在，并启动交互式程序。随后应按照实际安装版本的手册选择模块和菜单路径。不同发行版的菜单编号可能变化，因此这里刻意不硬编码。

~~~bash
#!/usr/bin/env bash
set -euo pipefail
test "$#" -eq 1 || { echo "Usage: ./run_multiwfn.sh calculation.fchk" >&2; exit 2; }
wfn="$1"
test -s "$wfn"
command -v Multiwfn >/dev/null 2>&1 || { echo "Multiwfn is not in PATH" >&2; exit 127; }
printf 'Input wavefunction: %s\n' "$wfn"
Multiwfn "$wfn"
~~~

应将交互记录、所选模块、输出文件及手册版本与结果一起保存。如果自动化菜单输入，应将脚本绑定到明确发行版本，并先用已知示例测试，再批量处理。

## 5. 将常见症状对应到正确的数值检查

| 症状 | 可能原因 | 建议检查 |
|---|---|---|
| 原子电荷总和不等于预期净电荷 | 电子数错误、积分不完整或密度不匹配 | 检查电荷、多重度和积分网格 |
| Bader 数值随网格密度改变 | 网格过粗或芯密度处理不一致 | 提高密度网格并记录重构方法 |
| Hirshfeld 电荷绝对值偏小 | 方法自身特征或参考态错误 | 比较定义，不只比较数值大小 |
| CM5 与 Hirshfeld 不同 | 预期的修正行为 | 明确标注方法，不混合不同结果 |
| IGMH 图出现弥散区域 | 等值面、网格、片段定义或密度问题 | 检查网格和可视化设置，并回看几何 |
| 更换基组后键级明显变化 | 键级的基组依赖性 | 采用一致基组并报告敏感性 |

不要把不同电荷划分方法的结果平均成一个所谓共识电荷。方法对比的价值在于物理趋势能否经受合理替代方法检验，而不是混合不同定义。

## 6. 将结果作为依赖模型的证据解释

报告方法名称、程序版本、波函数或密度来源、几何结构、总电荷与自旋态、基组或 PAW 信息、网格设置，以及原子或片段分组方式。对电荷转移主张，应在相同结构集合中比较相同原子或片段，并说明正负号约定。电荷差分图、轨道分析或态密度可以提供互补证据。

对于 IGMH，应给出片段划分、网格和等值面设置、颜色约定，以及实际讨论的物理接触。对于键级，必须写出具体指标和基组，并说明结果属于趋势判断、定性归属，还是经过校准的定量指标。

## 7. 正确引用软件并保留分析记录

Multiwfn 项目提供当前手册和快速入门文件。应核对安装版本显示的更新日期，并按该版本随附的引用说明引用软件。归档可执行程序版本、输入波函数、cube 或网格文件、脚本、菜单选择和原始输出。如果软件在正文核心分析中发挥了重要作用，而其引用说明要求在正文中引用，不要只把引用放在 Supporting Information。
