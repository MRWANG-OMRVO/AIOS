# 14_REVIEW_ANALYSIS_ENGINE

任务编号：AMAZON-TASK-0004  
任务名称：Review Analysis Engine V1.0  
所属模块：Amazon Review Intelligence  
定位：Review Intelligence 的执行层

## 模块职责

Review Analysis Engine 负责接收真实 Amazon Review，并按照统一流程输出可进入 Review Intelligence 闭环的分析结果。

核心输出包括：

- Review Classification
- Sentiment
- VOC
- Issue
- Priority
- Insight
- Decision

## 输入

- Single Review
- Multiple Reviews
- CSV
- Excel
- Markdown
- Manual Input

## 输出

- Review Summary
- Review Classification
- Sentiment
- VOC
- Issues
- Priority
- Insight
- Decision
- Pending Items

## 运行边界

本目录只建立 Review Analysis Engine 的说明文档。

本阶段不负责：

- 建立 Agent
- 建立 Schema
- 实现自动化
- 修改前序 Repository
- 分析真实 Review
- 修改 Review 原文

## 文档索引

- `analysis-workflow.md`：分析工作流
- `analysis-input.md`：输入类型
- `analysis-output.md`：统一输出
- `analysis-rules.md`：分析规则
- `analysis-quality-standard.md`：质量标准

## 未来扩展方向

- 建立人工分析模板
- 建立 Review 分析记录规范
- 建立 Analysis Result 到 Review Database 的交接方式
- 建立 Analysis Engine 与 Decision Engine 的协作方式
