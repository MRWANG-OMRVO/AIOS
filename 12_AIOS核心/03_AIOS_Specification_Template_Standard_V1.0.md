# 03 AIOS Specification Template Standard（AIOS 规格文档模板标准）V1.0

> Document ID: AIOS-CORE-03  
> Title: AIOS Specification Template Standard  
> Version: V1.0  
> Status: Draft  
> Owner: AIOS Core  
> Parent Specification: 02_AIOS_Governance_Policy_V1.0.md  
> Related Specification: 01_AIOS_Charter_V1.1.md  
> Created Date: 2026-06-30  
> Last Updated: 2026-06-30

## 1. Specification Purpose（规范目的）

本文件用于建立 AIOS 全部 Specification 的统一模板，确保未来所有 AIOS Foundation、Core、Module、Knowledge、Data、Agent、Workflow、Automation 与 Governance 文档具备一致结构、统一元数据、明确版本、可审查状态、可追踪变更和稳定引用关系。

从本标准生效后，所有新的 AIOS Foundation Specification 必须基于本模板创建。已有文档可在后续版本升级时逐步迁移到本模板。

本文件只规定 Specification 模板标准，不讨论具体业务，不绑定具体执行平台，不定义具体执行工具。

## 2. Document Metadata（文档元数据）

所有 AIOS Specification 必须在文档开头声明统一元数据。元数据必须位于一级标题之后，正文内容之前。

### 2.1 必填元数据

| 字段 | 是否必填 | 定义 | 示例 |
|---|---|---|---|
| Document ID | 必填 | 文档唯一编号 | AIOS-CORE-03 |
| Title | 必填 | 文档英文标题 | AIOS Specification Template Standard |
| Version | 必填 | 当前版本号 | V1.0 |
| Status | 必填 | 文档生命周期状态 | Draft |
| Owner | 必填 | 维护归属 | AIOS Core |
| Parent Specification | 必填 | 上级规范文件 | 02_AIOS_Governance_Policy_V1.0.md |
| Related Specification | 必填 | 相关规范文件 | 01_AIOS_Charter_V1.1.md |
| Created Date | 必填 | 创建日期 | 2026-06-30 |
| Last Updated | 必填 | 最后更新日期 | 2026-06-30 |

### 2.2 可选元数据

| 字段 | 使用场景 |
|---|---|
| Approval Status | 需要进入正式批准流程时使用 |
| Approved By | 文档已批准时使用 |
| Review Owner | 文档进入 Review 阶段时使用 |
| Replaces | 新版本替代旧版本时使用 |
| Deprecated Date | 文档进入 Deprecated 阶段时使用 |
| Archived Date | 文档进入 Archived 阶段时使用 |

### 2.3 元数据写法

元数据必须使用以下格式：

```markdown
> Document ID: AIOS-CORE-XX
> Title: Document Title
> Version: Vx.x
> Status: Draft
> Owner: AIOS Core
> Parent Specification: filename.md
> Related Specification: filename.md
> Created Date: YYYY-MM-DD
> Last Updated: YYYY-MM-DD
```

## 3. Document Structure（文档结构）

所有 AIOS Specification 必须采用统一章节结构。章节顺序应保持稳定，除非文档类型确实需要扩展专用章节。

标准结构如下：

1. Specification Purpose
2. Scope
3. Definitions
4. Core Rules
5. Required Structure or Requirements
6. Lifecycle or Status Rules
7. Review and Approval Rules
8. Version and Change Rules
9. Cross Reference Rules
10. Summary
11. Change Log
12. Review Record
13. Approval Record

不同类型 Specification 可以根据主题调整第 4 至第 9 章的标题，但不得删除元数据、版本、状态、变更、审查和批准相关章节。

## 4. Mandatory Sections（必选章节）

### 4.1 所有 Specification 必须包含的章节

以下章节必须存在：

1. Specification Purpose
2. Scope
3. Core Rules 或同等主题规则章节
4. Version and Change Rules
5. Cross Reference Rules
6. Summary
7. Change Log
8. Review Record
9. Approval Record

### 4.2 条件必选章节

以下章节在特定场景下必须存在：

| 章节 | 必须存在的条件 |
|---|---|
| Definitions | 文档包含新概念、新角色、新状态或新分类 |
| Lifecycle or Status Rules | 文档涉及状态、流程、文档生命周期或资产生命周期 |
| Review and Approval Rules | 文档进入 Review、Freeze 或需要批准 |
| Data Fields | 文档规定数据、表格、记录或结构化资产 |
| Role and Responsibility | 文档涉及组织、Agent、Workflow 或审批责任 |

### 4.3 可以省略的章节

以下章节可根据文档主题省略：

1. Definitions
2. Data Fields
3. Role and Responsibility
4. Examples
5. Migration Notes

省略条件：省略后不得影响文档的可理解性、可审查性、可维护性和可执行性。

## 5. Naming Rules（命名规则）

### 5.1 文件命名

AIOS Specification 文件命名必须使用以下格式：

```text
NN_AIOS_<Specification_Name>_Vx.x.md
```

命名规则：

1. `NN` 为两位序号。
2. `AIOS` 为固定前缀。
3. `<Specification_Name>` 使用英文单词和下划线。
4. 版本号必须写入文件名。
5. 文件扩展名必须为 `.md`。

示例：

```text
03_AIOS_Specification_Template_Standard_V1.0.md
```

### 5.2 标题命名

一级标题必须使用以下格式：

```markdown
# NN AIOS Specification Name（中文名称）Vx.x
```

标题必须包含：

1. 序号
2. AIOS
3. 英文名称
4. 中文名称
5. 版本号

### 5.3 章节编号

章节编号规则：

1. 一级标题只用于文档标题。
2. 二级标题使用 `## 1. Section Name` 格式。
3. 三级标题使用 `### 1.1 Subsection Name` 格式。
4. 同一层级编号必须连续。
5. 不得跳号。

### 5.4 术语命名

术语应保持稳定，不应在同一文档中混用多个名称。

例如：

| 推荐写法 | 不推荐写法 |
|---|---|
| Specification | Spec、Doc、Standard 混用 |
| Workflow | Flow、Process、Task Flow 混用 |
| Automation | Auto、Automation Flow 混用 |
| Single Source of Truth | Truth Source、Main Source 混用 |

## 6. Status Rules（状态规则）

所有 AIOS Specification 必须使用统一状态写法。

| Status | 定义 | 使用规则 |
|---|---|---|
| Draft | 草案阶段 | 可修改结构、内容、范围和规则 |
| Review | 审查阶段 | 接受 Architecture Review，不作为正式执行标准 |
| Freeze | 冻结阶段 | 作为当前有效标准，只能通过版本升级变更 |
| Deprecated | 废弃阶段 | 已被新版本或新标准替代，不作为主要执行依据 |
| Archived | 归档阶段 | 仅保留历史记录，不再参与当前执行 |

状态字段必须写为：

```markdown
> Status: Draft
```

不得使用非标准状态，例如：

1. Working
2. Final
3. Done
4. Active Draft
5. Old

## 7. Change Log Template（变更记录模板）

每个 Specification 必须包含 Change Log。Change Log 位于文档末尾，Review Record 和 Approval Record 之前。

统一格式：

```markdown
## Change Log

| Version | Date | Change Type | Summary | Owner |
|---|---|---|---|---|
| V1.0 | YYYY-MM-DD | Initial Release | Created initial specification. | AIOS Core |
```

字段定义：

| 字段 | 定义 |
|---|---|
| Version | 变更对应版本 |
| Date | 变更日期 |
| Change Type | Major / Minor / Patch / Initial Release |
| Summary | 变更摘要 |
| Owner | 变更维护责任方 |

## 8. Review Record Template（审查记录模板）

每个 Specification 必须包含 Review Record。

统一格式：

```markdown
## Review Record

| Review Date | Reviewer | Review Type | Result | Notes |
|---|---|---|---|---|
| YYYY-MM-DD | Chief AI Architect | Architecture Review | Pending | Waiting for review. |
```

字段定义：

| 字段 | 定义 |
|---|---|
| Review Date | 审查日期 |
| Reviewer | 审查角色或负责人 |
| Review Type | Architecture Review / Governance Review / Consistency Review |
| Result | Pending / Passed / Passed with Changes / Rejected |
| Notes | 审查说明 |

## 9. Approval Record Template（批准记录模板）

每个 Specification 必须包含 Approval Record。

统一格式：

```markdown
## Approval Record

| Approval Date | Approver | Approval Scope | Result | Notes |
|---|---|---|---|---|
| YYYY-MM-DD | CEO | Final Approval | Pending | Waiting for approval. |
```

字段定义：

| 字段 | 定义 |
|---|---|
| Approval Date | 批准日期 |
| Approver | 批准角色或负责人 |
| Approval Scope | Final Approval / Minor Approval / Patch Approval |
| Result | Pending / Approved / Approved with Changes / Rejected |
| Notes | 批准说明 |

## 10. Cross Reference Rules（交叉引用规则）

AIOS Specification 之间必须通过明确文件名和版本号引用。

### 10.1 引用原则

交叉引用必须遵循以下规则：

1. 引用必须指向唯一可信源。
2. 引用必须包含文件名。
3. 关键治理引用必须包含版本号。
4. 不得复制整段标准作为长期维护副本。
5. 被引用文件升级后，引用方应在下一次更新时检查是否需要同步。

### 10.2 推荐引用格式

正文引用格式：

```markdown
本文件遵循 `01_AIOS_Charter_V1.1.md`。
```

元数据引用格式：

```markdown
> Parent Specification: 02_AIOS_Governance_Policy_V1.0.md
> Related Specification: 01_AIOS_Charter_V1.1.md
```

### 10.3 引用层级

引用优先级：

1. AIOS Charter
2. AIOS Governance Policy
3. AIOS Specification Template Standard
4. 对应领域 Foundation Specification
5. 对应 Module Specification
6. 对应执行层文档

下级文档不得与上级文档冲突。若发生冲突，以上级文档为准，并记录修正任务。

## 11. Template Example（完整模板示例）

以下模板用于创建新的 AIOS Specification。

```markdown
# NN AIOS Specification Name（中文名称）Vx.x

> Document ID: AIOS-CORE-XX
> Title: Specification Name
> Version: Vx.x
> Status: Draft
> Owner: AIOS Core
> Parent Specification: parent_file.md
> Related Specification: related_file.md
> Created Date: YYYY-MM-DD
> Last Updated: YYYY-MM-DD

## 1. Specification Purpose（规范目的）

说明本 Specification 的目的、解决的问题和适用层级。

## 2. Scope（适用范围）

说明本 Specification 适用于哪些对象，不适用于哪些对象。

## 3. Definitions（定义）

| Term | Definition |
|---|---|
| Example Term | Example definition. |

## 4. Core Rules（核心规则）

说明本 Specification 的核心规则。

## 5. Required Structure or Requirements（结构或要求）

说明必须遵守的结构、字段、流程或要求。

## 6. Lifecycle or Status Rules（生命周期或状态规则）

说明适用的生命周期、状态定义和状态转换规则。

## 7. Review and Approval Rules（审查与批准规则）

说明 Review 和 Approval 的触发条件、责任角色和结果记录方式。

## 8. Version and Change Rules（版本与变更规则）

说明 Major、Minor、Patch 的升级条件和变更记录要求。

## 9. Cross Reference Rules（交叉引用规则）

说明本 Specification 与上级、同级、下级文档的引用关系。

## 10. Summary（总结）

总结本 Specification 的核心治理价值。

## Change Log

| Version | Date | Change Type | Summary | Owner |
|---|---|---|---|---|
| V1.0 | YYYY-MM-DD | Initial Release | Created initial specification. | AIOS Core |

## Review Record

| Review Date | Reviewer | Review Type | Result | Notes |
|---|---|---|---|---|
| YYYY-MM-DD | Chief AI Architect | Architecture Review | Pending | Waiting for review. |

## Approval Record

| Approval Date | Approver | Approval Scope | Result | Notes |
|---|---|---|---|---|
| YYYY-MM-DD | CEO | Final Approval | Pending | Waiting for approval. |
```

## 12. Template Adoption Rules（模板采用规则）

从本文件 V1.0 起：

1. 所有新的 AIOS Foundation Specification 必须使用本模板。
2. 所有新的 AIOS Core Specification 必须使用本模板。
3. Module、Knowledge、Data、Agent、Workflow、Automation 相关 Specification 必须继承本模板。
4. 已存在的 AIOS Specification 不需要立即重写，但下一次 Minor 或 Major 升级时应迁移到本模板。
5. 如某类文档确实需要扩展专用章节，必须保留本模板的元数据、状态、版本、变更、审查、批准和交叉引用要求。

## 13. Summary（总结）

AIOS Specification Template Standard 的目标是让所有 AIOS 规范文档具备一致结构、统一命名、明确状态、稳定版本、可审查记录、可批准记录和可追踪引用关系。

统一模板不是为了增加文档负担，而是为了让 AIOS 能够被长期维护、系统管理、稳定调用和持续扩展。

本文件完成后，等待 Architecture Review。不继续编写 Design Principles。

## Change Log

| Version | Date | Change Type | Summary | Owner |
|---|---|---|---|---|
| V1.0 | 2026-06-30 | Initial Release | Created AIOS Specification Template Standard. | AIOS Core |

## Review Record

| Review Date | Reviewer | Review Type | Result | Notes |
|---|---|---|---|---|
| 2026-06-30 | Chief AI Architect | Architecture Review | Pending | Waiting for Architecture Review. |

## Approval Record

| Approval Date | Approver | Approval Scope | Result | Notes |
|---|---|---|---|---|
| 2026-06-30 | CEO | Final Approval | Pending | Waiting for final approval after Architecture Review. |

