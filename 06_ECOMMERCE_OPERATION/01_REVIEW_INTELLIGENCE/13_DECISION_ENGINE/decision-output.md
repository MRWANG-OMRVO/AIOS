# Decision Output

## 定义

Decision Output 是 Decision Engine 的统一输出格式，用于把 Insight 转化为可流转、可讨论、可追踪的企业决策。

## 统一输出字段

| 字段 | 说明 |
|---|---|
| Decision ID | 决策编号 |
| Decision Type | 决策类型 |
| Priority | 决策优先级 |
| Reason | 形成决策的原因 |
| Evidence | 支撑决策的证据 |
| Recommended Action | 建议动作 |
| Target Module | 目标承接模块 |
| Status | 当前状态 |

## Status 建议值

| Status | 说明 |
|---|---|
| Draft | 草案 |
| Review Needed | 需要评审 |
| Routed | 已路由 |
| Accepted | 已接收 |
| Rejected | 已拒绝 |
| Done | 已完成 |
| Archived | 已归档 |

## 输出示例

```text
Decision ID: RID-DE-0001
Decision Type: Listing Decision
Priority: P2
Reason: 多条 Review 提到需要更清楚的使用方式说明
Evidence: VOC 显示用户提到可直接喂、可掰碎、可复水、可拌饭
Recommended Action: 在 Listing 图片和 A+ 中补充使用场景教育
Target Module: Operation
Status: Draft
```

## 边界

Decision Output 是决策支持记录，不是自动执行指令。

## 未来扩展方向

- 建立 Decision ID 命名规则
- 建立决策复盘字段
- 建立 Target Module 接收确认机制
- 建立决策效果回看字段
