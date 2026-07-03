# Analysis Input

## 定义

Analysis Input 定义 Review Analysis Engine 支持的输入类型和输入边界。

## 支持输入

### Single Review

单条 Amazon Review，适用于快速判断、低星复盘或典型用户声音分析。

### Multiple Reviews

多条 Amazon Review，适用于同一 ASIN、同一 Marketplace 或同一时间周期的批量分析。

### CSV

CSV 文件，适用于后台导出或第三方工具导出的结构化 Review 数据。

### Excel

Excel 文件，适用于人工整理、运营报表或多 Sheet Review 汇总。

### Markdown

Markdown 文件，适用于人工整理后的 Review 片段、复盘材料或分析备注。

### Manual Input

人工直接输入的 Review 原文、截图转录内容、运营观察或客服反馈。

## 建议输入信息

- Review 原文
- Rating
- Date
- SKU
- ASIN
- Marketplace
- Language
- Source
- Reviewer
- 是否 Vine
- 是否带图或视频
- 变体信息

## 边界

不得为了适配分析而修改 Review 原文。

如果输入缺少字段，应在 Pending Items 中说明，不得虚构。

## 未来扩展方向

- 建立输入字段检查清单
- 建立手动输入模板
- 建立文件命名规则
- 建立多来源输入的去重原则
