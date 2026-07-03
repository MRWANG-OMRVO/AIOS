# 09_INSIGHT_ENGINE

## 模块职责

本目录负责基于 VOC、Issue 和 Priority 生成 Business Insight，是 Review Intelligence 从数据分析走向运营决策的核心模块。

## 输入

- Review Database
- VOC
- Issue
- Priority
- Review Classification
- Sentiment Result

## 输出

- Business Insight
- Top Problems
- Top Strengths
- Emerging Trends
- Risk Alerts
- Upgrade Opportunities
- Packaging Suggestions
- Product Suggestions
- Listing Suggestions

## 边界

本目录只负责生成洞察与建议方向，不直接执行产品、包装或 Listing 修改。

Core V1.0 阶段不建立自动化 Insight Engine，不建立 Agent，不建立 Runtime。

## 未来扩展方向

- 建立 Business Insight 人工模板
- 建立 Top Problems 与 Top Strengths 的判断口径
- 建立 Emerging Trends 的时间窗口观察方法
- 建立 Risk Alerts 的升级规则
- 建立 Packaging/Product/Listing Suggestions 的交接边界
