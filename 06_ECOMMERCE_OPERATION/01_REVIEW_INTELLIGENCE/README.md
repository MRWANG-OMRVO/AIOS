# Amazon Review Intelligence Repository

任务编号：AMAZON-TASK-0002  
任务名称：Amazon Review Intelligence Core V1.0  
所属域：06_ECOMMERCE_OPERATION  
模块定位：OMRVO Amazon Review Intelligence 的评论数据库、VOC 分析与商业洞察支持仓库

## 模块职责

本仓库负责建立 Amazon Review Intelligence 的核心分析闭环：

- 接收与整理 Review 输入
- 对 Review 进行分类、情绪理解和 VOC 分析
- 发现 Issue 并判断 Priority
- 将 Review 与分析结果沉淀进 Review Database
- 通过 Insight Engine 生成 Business Insight
- 输出升级建议、案例和知识沉淀

## 输入

- Review
- Rating
- Date
- SKU
- ASIN
- Marketplace
- Language
- Source
- Reviewer
- Review Classification
- Sentiment Result
- VOC
- Issue
- Priority

## 输出

- Review Database 归档结果
- Business Insight
- Top Problems
- Top Strengths
- Emerging Trends
- Risk Alerts
- Upgrade Opportunities
- Packaging Suggestions
- Product Suggestions
- Listing Suggestions
- Upgrade Recommendation
- Case 与 Knowledge 沉淀

## 完整数据流

```text
Review Input
↓
Classification
↓
Sentiment
↓
VOC
↓
Issue
↓
Priority
↓
Review Database
↓
Insight Engine
↓
Upgrade Recommendation
↓
Case
↓
Knowledge
```

## 边界

本仓库只负责分析与决策支持。

本阶段不负责：

- 建立 Agent
- 建立 Schema
- 建立 Runtime
- 实现自动化
- 修改产品
- 修改包装
- 修改 Listing

包装建议、产品建议和 Listing 建议只作为 Insight 输出，不代表直接执行修改。

## 未来扩展方向

- 建立 Review Database 的标准字段说明
- 建立 Insight Engine 的人工分析模板
- 建立 VOC 到 Issue 的证据链
- 建立 Priority 到 Business Insight 的判断规则
- 建立跨 ASIN、跨 Marketplace、跨时间周期的 Review Intelligence 对比机制
