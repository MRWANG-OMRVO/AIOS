# 13_DECISION_ENGINE

任务编号：AMAZON-TASK-0003  
任务名称：Review Decision Engine V1.0  
所属模块：Amazon Review Intelligence  
定位：Review Intelligence 的最终输出层

## 模块职责

Decision Engine 负责把 Insight Engine 生成的 Business Insight 转换为企业可执行的决策。

它不直接执行修改，而是明确：

- 应不应该行动
- 行动属于什么类型
- 优先级是什么
- 为什么需要行动
- 证据是什么
- 应交给哪个业务模块
- 当前状态是什么

## 输入

- Review Database
- Business Insight
- Top Problems
- Top Strengths
- Emerging Trends
- Risk Alerts
- Upgrade Opportunities
- Packaging Suggestions
- Product Suggestions
- Listing Suggestions

## 输出

- Decision ID
- Decision Type
- Priority
- Reason
- Evidence
- Recommended Action
- Target Module
- Status

## 边界

本目录只建立 Decision Engine 的说明文档。

本阶段不负责：

- 建立 Agent
- 建立 Schema
- 实现自动化
- 修改前序 Repository 结构
- 执行业务修改

## 文档索引

- `decision-workflow.md`：决策工作流
- `decision-priority.md`：决策优先级
- `decision-types.md`：决策类型
- `decision-routing.md`：决策路由
- `decision-output.md`：统一输出格式

## 未来扩展方向

- 建立人工决策记录模板
- 建立决策状态跟踪规范
- 建立 Review Insight 到业务模块的会议流转机制
- 建立决策结果复盘机制
