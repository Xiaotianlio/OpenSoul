# AI SOUL 项目结构树

```
ai-soul/
├── .gitignore                      # Git 忽略规则
├── README.md                       # 项目主文档
├── CREATE_SUMMARY.md               # 创建总结
├── TREE.md                         # 本文件 - 项目结构树
├── soul.json                       # 核心元数据和版本信息
│
├── identity/                       # AI 身份定义模块
│   ├── profile.md                  # AI 人设描述（人类可读）
│   ├── personality.json            # 性格参数（机器可解析）
│   └── capabilities.json           # 能力清单和熟练度
│
├── user/                           # 用户画像模块
│   ├── profile.md                  # 用户描述（人类可读）
│   ├── preferences.json            # 用户偏好设置
│   └── communication-style.md      # 沟通风格指南（可选）
│
├── memory/                         # 记忆系统模块
│   ├── MEMORY.md                   # 长期记忆（精心整理的知识）
│   ├── auto-summary.md             # AI 自动生成的每日小结
│   ├── events.md                   # 重要事件时间线（可选）
│   ├── projects.md                 # 项目知识库（可选）
│   └── daily/                      # 每日记忆目录
│       └── .gitkeep                # 保持目录存在
│       ├── 2026-03-08.md          # 每日记忆文件示例
│       └── ...
│
├── relationship/                   # 关系历史模块
│   ├── history.md                  # 关系发展历史
│   ├── milestones.md               # 里程碑事件（可选）
│   └── achievements.md             # 共同完成的成就（可选）
│
├── sync/                           # 同步状态模块
│   └── state.json                  # 同步配置和状态追踪
│
├── adapters/                       # 平台适配器模块
│   ├── README.md                   # 适配器开发指南
│   ├── base/                       # 基础适配器类（计划中）
│   │   ├── adapter.js             # 适配器基类
│   │   └── utils.js               # 通用工具函数
│   │
│   ├── claude-code/               # Claude Code 适配器（计划中）
│   │   ├── import.js              # 导入功能
│   │   ├── export.js              # 导出功能
│   │   ├── sync.js                # 同步功能
│   │   └── README.md              # 使用说明
│   │
│   └── openclaw/                  # OpenClaw 适配器（计划中）
│       ├── import.js              # 导入功能
│       ├── export.js              # 导出功能
│       ├── sync.js                # 同步功能
│       └── README.md              # 使用说明
│
├── tools/                          # 工具脚本模块
│   ├── import.js                   # 导入工具（✅ 已实现）
│   ├── export.js                   # 导出工具（✅ 已实现）
│   ├── validate.js                 # 验证工具（✅ 已实现，已测试）
│   ├── sync.js                     # 同步工具（计划中）
│   └── build-index.js              # 向量索引工具（计划中）
│
└── examples/                       # 示例和模板
    ├── jarvis-example.md           # 贾维斯完整示例
    ├── quick-start.md              # 快速开始指南
    └── templates/                  # 更多模板（计划中）
        ├── minimal-profile.md      # 最小化配置
        ├── developer-focus.md      # 开发者专注配置
        └── creative-assistant.md   # 创意助手配置
```

## 文件说明

### 核心配置文件

| 文件 | 说明 | 格式 | 必需 |
|------|------|------|------|
| `soul.json` | 核心元数据 | JSON | ✅ |
| `identity/profile.md` | AI 人设描述 | Markdown | ✅ |
| `identity/personality.json` | 性格参数 | JSON | ✅ |
| `identity/capabilities.json` | 能力清单 | JSON | ✅ |
| `user/profile.md` | 用户描述 | Markdown | ✅ |
| `user/preferences.json` | 用户偏好 | JSON | ✅ |
| `memory/MEMORY.md` | 长期记忆 | Markdown | ✅ |
| `memory/auto-summary.md` | 每日小结 | Markdown | ✅ |
| `relationship/history.md` | 关系历史 | Markdown | ✅ |
| `sync/state.json` | 同步状态 | JSON | ✅ |

### 工具脚本

| 脚本 | 功能 | 状态 |
|------|------|------|
| `tools/import.js` | 导入 AI SOUL 到平台 | ✅ 完成 |
| `tools/export.js` | 从平台导出到 AI SOUL | ✅ 完成 |
| `tools/validate.js` | 验证 AI SOUL 格式 | ✅ 完成 |
| `tools/sync.js` | 同步多个平台 | 🚧 计划中 |
| `tools/build-index.js` | 构建向量索引 | 🚧 计划中 |

### 文档文件

| 文件 | 说明 |
|------|------|
| `README.md` | 完整项目文档 |
| `CREATE_SUMMARY.md` | 创建过程总结 |
| `TREE.md` | 本文件 - 结构树 |
| `adapters/README.md` | 适配器开发指南 |
| `examples/quick-start.md` | 快速开始指南 |
| `examples/jarvis-example.md` | 贾维斯完整示例 |

## 目录结构详解

### 1. identity/ - AI 身份定义

定义 AI 助手是谁、有什么样的性格和能力。

**关键文件**:
- `profile.md`: 人类可读的人设描述
- `personality.json`: 量化的性格参数
- `capabilities.json`: 能力清单和熟练度

**用途**:
- 建立一致的 AI 人设
- 在不同平台间保持身份一致性
- 支持个性化定制

### 2. user/ - 用户画像

记录用户的信息、偏好和沟通风格。

**关键文件**:
- `profile.md`: 用户的描述性信息
- `preferences.json`: 结构化的偏好设置
- `communication-style.md`: 沟通风格指南

**用途**:
- 让 AI 更好地理解用户
- 提供个性化的服务
- 改善沟通体验

### 3. memory/ - 记忆系统

双层记忆系统，参考 OpenClaw 设计。

**长期记忆** (`MEMORY.md`):
- 精心整理的知识
- 重要决策和偏好
- 项目知识
- 技术经验

**每日记忆** (`daily/YYYY-MM-DD.md`):
- 仅追加的对话记录
- 当天的学习内容
- 任务进度

**自动总结** (`auto-summary.md`):
- AI 自动生成每日小结
- 提取关键信息
- 追踪进度

### 4. relationship/ - 关系历史

记录 AI 和用户之间的关系发展。

**关键文件**:
- `history.md`: 关系发展历程
- `milestones.md`: 里程碑事件
- `achievements.md`: 共同完成的成就

**用途**:
- 追踪关系成长
- 记录重要时刻
- 建立情感连接

### 5. sync/ - 同步状态

管理多平台间的数据同步。

**关键文件**:
- `state.json`: 同步配置和状态

**功能**:
- 追踪同步状态
- 处理冲突解决
- 记录同步历史

### 6. adapters/ - 平台适配器

让 AI SOUL 能够在不同平台上运行。

**结构**:
- `base/`: 基础适配器类
- `claude-code/`: Claude Code 适配器
- `openclaw/`: OpenClaw 适配器
- `README.md`: 开发指南

**功能**:
- 导入/导出数据
- 格式转换
- 平台特定优化

### 7. tools/ - 工具脚本

提供实用工具来管理 AI SOUL。

**已实现**:
- `import.js`: 导入到平台
- `export.js`: 从平台导出
- `validate.js`: 验证格式

**计划中**:
- `sync.js`: 自动同步
- `build-index.js`: 向量索引
- `search.js`: 语义搜索

### 8. examples/ - 示例和模板

提供现成的配置示例和模板。

**可用示例**:
- `jarvis-example.md`: 贾维斯风格完整配置
- `quick-start.md`: 5分钟快速开始

**计划中**:
- 更多个性化模板
- 不同场景的配置
- 社区贡献的模板

## 使用流程

### 新用户开始

```bash
1. 复制模板
   cp -r ai-soul ~/my-ai-soul

2. 自定义配置
   vim ~/my-ai-soul/identity/profile.md
   vim ~/my-ai-soul/user/profile.md

3. 验证格式
   node ~/my-ai-soul/tools/validate.js ~/my-ai-soul

4. 导入平台
   node ~/my-ai-soul/tools/import.js ~/my-ai-soul claude-code
```

### 日常使用

```bash
1. AI 自动记录到 memory/daily/
2. 定期整理到 memory/MEMORY.md
3. 需要时同步到其他平台
4. 定期验证和备份
```

### 平台迁移

```bash
1. 从旧平台导出
   node ~/my-ai-soul/tools/export.js ~/my-ai-soul old-platform

2. 验证完整性
   node ~/my-ai-soul/tools/validate.js ~/my-ai-soul

3. 导入到新平台
   node ~/my-ai-soul/tools/import.js ~/my-ai-soul new-platform

4. 验证迁移结果
```

## 扩展指南

### 添加新的记忆类型

1. 在 `memory/` 创建新文件
2. 更新 `soul.json` 中的路径
3. 在适配器中处理新文件
4. 更新文档

### 添加新的平台适配器

1. 在 `adapters/` 创建新目录
2. 继承基础适配器类
3. 实现必需方法
4. 编写测试和文档

### 添加新的工具

1. 在 `tools/` 创建新脚本
2. 遵循现有工具的格式
3. 添加命令行接口
4. 更新文档

---

**最后更新**: 2026-03-08
**版本**: 1.0.0
**状态**: ✅ 基础架构完成
