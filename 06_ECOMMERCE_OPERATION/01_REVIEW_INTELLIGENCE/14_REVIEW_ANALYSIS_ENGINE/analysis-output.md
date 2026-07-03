# Analysis Output

## 定义

Analysis Output 定义 Review Analysis Engine 的统一输出内容，确保分析结果可进入 Review Database、Insight Engine 和 Decision Engine。

## 统一输出

| 输出项 | 说明 |
|---|---|
| Review Summary | 对 Review 内容的简要概括 |
| Review Classification | 评论主题、场景和业务归类 |
| Sentiment | 情绪方向和强度 |
| VOC | 用户声音、诉求、认可点和痛点 |
| Issues | 可识别的问题或风险 |
| Priority | 问题优先级 |
| Insight | 对业务有意义的洞察 |
| Decision | 按 Decision Engine 口径形成的决策建议 |
| Pending Items | 缺失信息、待确认事项和不可判断内容 |

## 输出要求

- 必须保留 Review 原文
- 必须区分事实、判断和建议
- 必须说明证据来源
- 必须列出无法判断的信息
- 必须可路由到后续模块

## 示例结构

```text
Review Summary:
Review Classification:
Sentiment:
VOC:
Issues:
Priority:
Insight:
Decision:
Pending Items:
Original Review:
```

## 边界

Analysis Output 是分析结果，不是业务执行命令。

## 未来扩展方向

- 建立人工输出模板
- 建立批量输出格式
- 建立与 Review Database 的字段映射
- 建立与 Decision Output 的衔接规范
