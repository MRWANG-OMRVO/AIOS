# 08_REVIEW_DATABASE

## 模块职责

本目录负责统一沉淀 Review 与分析结果，是 Review Intelligence 的核心数据资产区。

统一存放：

- Review
- Rating
- Date
- SKU
- ASIN
- Marketplace
- Language
- Source
- Reviewer
- Analysis Result
- VOC
- Issue
- Priority

## 输入

- Review Input
- Review Classification
- Sentiment Result
- VOC
- Issue
- Priority

## 输出

- Review Database 记录
- 可供 Insight Engine 使用的分析数据
- 可追踪的 Review 到 Issue 证据链

## 边界

本目录只定义数据库归档职责，不建立 Schema，不实现数据库 Runtime，不实现自动化写入。

Core V1.0 阶段只建立目录与说明，不存放真实 Review 数据。

## 未来扩展方向

- 定义 Review Database 字段字典
- 区分原始字段、分析字段和决策字段
- 建立按 ASIN、SKU、Marketplace、时间周期的归档规则
- 建立人工审核与版本记录方法
