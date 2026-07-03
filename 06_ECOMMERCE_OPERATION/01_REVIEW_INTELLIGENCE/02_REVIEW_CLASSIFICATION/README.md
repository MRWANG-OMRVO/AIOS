# 02_REVIEW_CLASSIFICATION

## 模块职责

本目录负责定义 Review 分类方法，把评论按主题、场景和业务含义进行归类。

## 输入

- Review Input
- Review 原文
- Rating
- ASIN
- SKU
- Marketplace
- Reviewer 信息

## 输出

- Review Classification
- 主题分类
- 使用场景分类
- 产品体验分类
- 价格/包装/物流/Listing 相关分类

## 边界

本目录只负责分类，不负责情绪判断、VOC 总结、Issue 判断或 Insight 生成。

Bootstrap 与 Core V1.0 阶段不建立 Schema。

## 未来扩展方向

- 建立人工分类树
- 定义多标签分类规则
- 增加跨 ASIN 分类一致性说明
- 增加分类质量复核机制
