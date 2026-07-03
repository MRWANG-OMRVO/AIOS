# Analysis Workflow

## 定义

Analysis Workflow 定义 Review Analysis Engine 从输入 Review 到输出 Decision 的标准分析路径。

## 工作流

```text
Review Input
↓
Classification
↓
Sentiment
↓
VOC
↓
Issue Detection
↓
Priority
↓
Insight
↓
Decision
```

## 流程说明

1. Review Input：接收并保留 Review 原文和基础元数据。
2. Classification：识别 Review 涉及的主题、场景和业务归属。
3. Sentiment：判断 Review 的正向、负向、中性或混合情绪。
4. VOC：提炼用户声音、诉求、认可点和痛点。
5. Issue Detection：识别可能影响产品、包装、Listing、广告或服务的问题。
6. Priority：判断 Issue 的业务优先级。
7. Insight：形成可供业务判断的洞察。
8. Decision：调用 Decision Engine 的类型、优先级、路由和输出口径形成决策建议。

## 边界

Analysis Workflow 是人工分析流程定义，不是自动化执行流程。

## 未来扩展方向

- 增加批量 Review 分析流程
- 增加跨 ASIN 分析流程
- 增加分析结果复核流程
- 增加分析结果进入 Review Database 的交接流程
