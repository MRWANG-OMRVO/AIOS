# Analysis Rules

## 定义

Analysis Rules 定义 Review Analysis Engine 在处理真实 Amazon Review 时必须遵守的分析规则。

## 必须遵守

### 引用 Knowledge

分析时必须参考 `11_KNOWLEDGE` 中已沉淀的术语、判断原则、常见问题和复盘经验。

### 引用 Cases

分析时必须参考 `10_CASES` 中已有的相关案例，避免重复误判或脱离历史经验。

### 引用 Decision Engine

形成 Decision 时必须引用 `13_DECISION_ENGINE` 中的 Decision Type、Priority、Routing 和 Output 口径。

### 不得虚构评论内容

不得添加 Review 中不存在的事实、情绪、问题、场景或用户意图。

### 不得修改评论

不得为了分析方便而改写、纠正或重组 Review 原文。

### 必须保留原文

每次分析必须保留 Original Review，确保结果可追溯。

## 分析原则

- 事实优先
- 证据优先
- 原文优先
- 不确定事项进入 Pending Items
- 判断与建议必须分开
- 单条 Review 不得过度推断整体趋势
- 多条 Review 才能形成趋势判断

## 边界

Analysis Rules 是人工分析约束，不是自动化规则引擎。

## 未来扩展方向

- 增加低星 Review 特殊处理规则
- 增加 Vine Review 标记规则
- 增加图片/视频 Review 证据规则
- 增加跨语言 Review 分析规则
