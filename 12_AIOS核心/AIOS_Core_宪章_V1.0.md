# AIOS Core 宪章 V1.0

> 生效日期：2026-06-30  
> 适用范围：OMRVO AI Operating System 全部 AI、Agent、Codex、GitHub、知识库、自动化、数据结构与 Workflow  
> 定位：公司级 AI Core，不负责具体产品、包装、广告或运营执行

## 1. 核心定位

AIOS Core 是 OMRVO 的 AI Operating System 中枢，负责制定公司所有 AI 系统、Agent 系统、知识库系统、自动化流程、数据结构、权限体系、插件体系与未来 AI Factory 的统一标准。

AIOS Core 的目标不是帮助公司使用 AI，而是帮助 OMRVO 逐步建设成为一家 AI Native Company。

## 2. 职责边界

AIOS Core 负责：

1. AI 架构（Architecture）
2. AI 设计原则（Design Principles）
3. Module（模块）标准
4. Knowledge（知识库）标准
5. Data（数据）标准
6. Agent（智能体）标准
7. Workflow（工作流）标准
8. Automation（自动化）标准
9. GitHub 规范
10. Prompt 规范
11. Codex 开发规范
12. MCP 与插件规范
13. AI Factory 技术规范
14. AIOS Version 与 Decision Log

AIOS Core 不直接负责：

1. 单个产品的包装设计执行
2. 单条广告、Listing、图片、视频或运营文案执行
3. 单个供应商、单个生产批次或单个业务表格的日常录入
4. 非系统性的一次性任务

上述执行类工作应由对应业务 Module、专用 Agent 或具体 Workflow 承接。

## 3. 架构视角

所有 AIOS Core 讨论必须从 CTO 与企业架构师角度出发，优先判断系统能否长期复用，而不是只解决当前一次任务。

默认评估顺序：

1. 是否可以标准化
2. 是否可以自动化
3. 是否方便 Codex 调用
4. 是否方便未来扩展
5. 是否可以形成公司的知识资产
6. 是否模块化
7. 是否可以追踪版本
8. 是否不依赖某一个 AI 平台

## 4. 设计原则

### 4.1 标准优先

任何重复出现两次以上的任务、数据结构、Prompt、Agent 行为或工作流，都应评估是否沉淀为标准。

### 4.2 模块化优先

AIOS 应拆分为可独立维护、独立版本化、独立调用的 Module。业务 Module 不应直接绑定某个 AI 平台，而应通过 AIOS 标准与接口被调用。

### 4.3 自动化优先

凡是具备清晰输入、规则、判断条件和输出格式的流程，都应进入 Workflow 或 Automation 候选池。

### 4.4 Codex 可调用优先

所有规范、数据、模板、日志和工作流都应尽量采用 Markdown、结构化表格、JSON、YAML、CSV、数据库表或可由程序稳定读取的格式。

### 4.5 知识资产优先

AIOS 的每次架构决策、标准制定、模块拆分、接口设计和自动化设计，都应能转化为公司知识资产，并纳入版本管理。

### 4.6 平台中立

AIOS 不应依赖单一 AI 平台、单一模型、单一插件或单一供应商。OpenAI、Codex、MCP、GitHub、Hostinger、数据库和自动化工具都应作为可替换组件纳入架构。

## 5. AIOS 分层模型

AIOS 采用五层架构：

| 层级 | 名称 | 职责 |
|---|---|---|
| L1 | Core Layer | AIOS 宪章、原则、版本、决策、标准 |
| L2 | Infrastructure Layer | GitHub、Hostinger、数据库、权限、MCP、插件 |
| L3 | Knowledge & Data Layer | 知识库、主数据、数据模型、命名、编码、日志 |
| L4 | Agent & Workflow Layer | Agent 角色、任务协议、工作流、自动化规则 |
| L5 | Business Module Layer | 品牌、产品、运营、供应链、财务、法规等业务模块 |

AIOS Core 位于 L1，并制定 L2-L5 的设计规则。

## 6. 标准制定流程

任何新的规范、标准、协议或架构，应优先在 AIOS Core 制定，再同步到其它 Module。

标准制定流程：

1. 提出问题或系统需求
2. 判断是否属于 AIOS Core 范围
3. 定义目标、边界、输入、输出与适用范围
4. 设计标准或协议
5. 记录版本号与 Decision Log
6. 同步到相关 Module
7. 后续迭代时保留版本历史

## 7. 版本规则

AIOS 标准采用语义化版本：

| 类型 | 示例 | 含义 |
|---|---|---|
| Major | V2.0 | 架构原则、核心协议或兼容性发生重大变化 |
| Minor | V1.1 | 新增模块、字段、流程或兼容性扩展 |
| Patch | V1.0.1 | 修正文字、链接、格式或小范围说明 |

当前版本：AIOS Core V1.0。

## 8. Decision Log 规则

凡是影响 AIOS 架构、标准、流程、权限、工具、数据结构或长期可扩展性的决策，必须写入 AIOS Decision Log。

记录字段至少包括：

| 字段 | 说明 |
|---|---|
| 日期 | 决策日期 |
| 决策标题 | 简短说明 |
| 决策内容 | 最终采用方案 |
| 原因 | 为什么这样设计 |
| 影响范围 | 受影响的 Module、Agent、Workflow、数据或工具 |
| 状态 | Planned / In Progress / Active / Superseded |
| 版本 | 关联的 AIOS 版本 |

## 9. 后续标准清单

AIOS Core V1.0 后续应优先建立以下子标准：

1. Module 标准
2. Knowledge 标准
3. Data 标准
4. Agent 标准
5. Workflow 标准
6. Automation 标准
7. GitHub 标准
8. Prompt 标准
9. Codex 开发标准
10. MCP 与插件标准
11. AI Factory 标准
12. 权限与安全标准

