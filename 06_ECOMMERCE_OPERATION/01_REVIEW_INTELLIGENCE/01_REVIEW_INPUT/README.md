# 01_REVIEW_INPUT

## 模块职责

本目录负责定义 Review 输入资料的接收口径，是整个 Review Intelligence 数据流的起点。

## 输入

- Amazon Review 原文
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

## 输出

- 待分类 Review 输入资料
- 待分析 Review 批次
- 输入来源说明

## 边界

本目录只负责输入接收与归档口径，不负责分类、情绪分析、VOC、Issue 或 Insight 输出。

## 未来扩展方向

- 定义 Review 输入命名规则
- 区分手动采集、后台导出、第三方工具导出等 Source
- 增加不同 Marketplace 的输入说明
- 增加输入质量检查清单
