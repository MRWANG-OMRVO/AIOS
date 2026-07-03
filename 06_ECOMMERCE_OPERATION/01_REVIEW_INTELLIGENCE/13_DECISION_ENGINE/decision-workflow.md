# Decision Workflow

## 定义

Decision Engine 是 Review Intelligence 的最终输出层，负责把 Insight 转换为可被企业业务模块承接的决策。

## 工作流

```text
Review Database
↓
Insight Engine
↓
Decision Engine
↓
Routing
↓
Business Module
```

## 流程说明

1. Review Database 提供 Review、Rating、ASIN、SKU、Marketplace、VOC、Issue、Priority 等沉淀数据。
2. Insight Engine 基于 VOC、Issue 和 Priority 生成 Business Insight。
3. Decision Engine 判断 Insight 是否需要形成业务决策。
4. Routing 将 Decision 发送到对应业务模块。
5. Business Module 接收决策并评估是否执行。

## 边界

Decision Engine 不替代业务模块做最终执行。

它只负责输出决策建议与路由，不负责修改产品、包装、Listing、广告或客服策略。

## 未来扩展方向

- 增加决策会议流程
- 增加决策状态回传机制
- 增加决策执行后的 Review 复盘流程
