# Decision Routing

## 定义

Decision Routing 用于把不同类型的 Decision 发送给对应业务模块。

## 路由规则

| Decision Type | Target Module |
|---|---|
| Packaging Decision | Packaging |
| Product Decision | Product |
| Listing Decision | Operation |
| Advertising Decision | Advertising |
| Customer Service Decision | Operation |
| Brand Decision | Brand |
| No Action | Knowledge |

## 模块说明

### Packaging

承接包装结构、标签、开封体验、密封体验、运输保护等相关决策。

### Product

承接产品形态、配方、口味、质地、使用体验等相关决策。

### Brand

承接品牌信任、品牌表达、品牌原则和用户心智相关决策。

### Operation

承接 Listing、页面教育、客服策略、Review 运营和销售转化相关决策。

### Advertising

承接广告投放、关键词、搜索词、预算与广告承接相关决策。

### Knowledge

承接无需行动但值得记录的经验、案例、正向反馈和观察结论。

## 边界

Routing 只负责交给哪个模块，不负责决定该模块如何执行。

## 未来扩展方向

- 增加多模块协同路由
- 增加主责模块与协作模块
- 增加决策状态回传路径
