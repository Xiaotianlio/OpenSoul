# OpenSoul - 可迁移的 AI 助手身份与记忆标准

> **"无论 AI Agent 的外壳怎么换，这个灵魂都可以不动"**

OpenSoul 是一套标准化的 AI 助手身份、记忆和能力系统，支持在不同 AI 平台之间自由迁移。

---

## 🎯 核心理念

解决 AI 工具快速迭代带来的问题：

- ✅ **身份持久化**：人设、性格、能力定义可迁移
- ✅ **记忆可携带**：长期记忆、每日记录、关系历史
- ✅ **标准化格式**：JSON + Markdown 混合格式
- ✅ **平台无关**：支持任意 AI 平台
- ✅ **自动同步**：保持多平台数据一致

---

## 🚀 快速开始

### 自动化方式（推荐）

```bash
# 1. 创建 OpenSoul（30 秒）
node ~/OpenSoul/tools/init-wizard.js

# 2. 导出当前记忆
node ~/OpenSoul/tools/smart-export.js claude-code --ai

# 3. 装载到新平台
node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul openclaw
```

### 或使用 AI 对话

```
用户: 帮我创建一个 OpenSoul
用户: 导出我们的对话
用户: 同步到 OpenClaw
```

详见：[快速开始指南](../../QUICK_START_AUTOMATED.md) | [完整自动化指南](../../tools/AUTOMATION_GUIDE.md)

---

## 📁 文件结构

```
opensoul/
├── soul.json                    # 核心元数据
├── identity/                    # AI 身份定义
│   ├── profile.md              # 人设描述
│   ├── personality.json        # 性格参数
│   └── capabilities.json       # 能力清单
├── user/                        # 用户画像
│   ├── profile.md              # 用户描述
│   └── preferences.json        # 偏好设置
├── memory/                      # 记忆系统
│   ├── MEMORY.md               # 长期记忆
│   ├── daily/                  # 每日记录
│   └── auto-summary.md         # 自动总结
├── relationship/                # 关系历史
│   └── history.md              # 发展历史
├── sync/                        # 同步状态
│   └── state.json              # 同步配置
└── tools/                       # 自动化工具
    ├── init-wizard.js          # 交互式向导
    ├── smart-export.js        # 智能导出
    ├── smart-import.js        # 智能导入
    ├── validate.js            # 格式验证
    └── test-automation.js     # 测试套件
```

---

## 🛠️ 核心工具

| 工具 | 功能 | 状态 |
|------|------|------|
| [init-wizard.js](../../tools/init-wizard.js) | 交互式创建向导 | ✅ |
| [smart-export.js](../../tools/smart-export.js) | 智能记忆导出 | ✅ |
| [smart-import.js](../../tools/smart-import.js) | 智能配置导入 | ✅ |
| [validate.js](../../tools/validate.js) | 格式验证器 | ✅ |
| [test-automation.js](../../tools/test-automation.js) | 自动化测试 | ✅ |

---

## 🎯 核心特性

### 1. 身份持久化

AI 助手的人设在所有平台保持一致：
- 名字、性格、沟通风格
- 能力和专长
- 价值观和行为准则

### 2. 记忆可携带

所有平台共享记忆：
- 长期知识（项目、技术决策）
- 每日对话记录
- 重要事件和里程碑

### 3. 用户画像

AI 在所有平台都了解你：
- 技术背景
- 沟通偏好
- 工作习惯

---

## 🔄 平台迁移

### Claude Code → OpenClaw

```bash
# 1. 从 Claude Code 导出
node ~/OpenSoul/tools/smart-export.js claude-code --output ~/.OpenSoul

# 2. 装载到 OpenClaw
node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul openclaw

# 完成！完整记忆已迁移
```

### OpenClaw → Claude Code

```bash
# 1. 从 OpenClaw 导出
node ~/OpenSoul/tools/smart-export.js openclaw --output ~/.OpenSoul

# 2. 装载到 Claude Code
node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul claude-code
```

---

## 💡 使用示例

### 首次使用

```bash
$ node ~/OpenSoul/tools/init-wizard.js

🤖 OpenSoul 初始化向导
============================================================

📝 步骤 1/4: 基本信息
------------------------------------------------------------
你的名字 [默认: 用户]: Sean
你的职业 [默认: 软件工程师]: 全栈开发者
AI 助手名字 [默认: 助手]: 贾维斯
AI 角色 [默认: 开发助手]:

🤖 步骤 2/4: AI 人设
------------------------------------------------------------
选择预设人设：
  1. 贾维斯 - 专业、幽默、主动
  2. 小智 - 友好、平易近人、耐心
  3. 极客 - 技术控、直接、高效
  4. 老师 - 教学型、详细、鼓励性
  5. 自定义

选择人设 [默认: 1]: 1

[更多问题...]

✅ OpenSoul 创建完成！
📍 位置: /Users/sean/.OpenSoul
```

### 导出和导入

```bash
# 从当前平台导出
$ node ~/OpenSoul/tools/smart-export.js claude-code --ai

🚀 智能导出: claude-code
============================================================

📥 从 claude-code 提取数据...
  ✓ 已读取用户配置
  ✓ 已读取 15 个记忆文件

🤖 AI 智能处理...
  🤔 分析用户偏好...
  📊 总结长期记忆...
  🗂️  组织每日记录...

✅ 导出完成！
📍 位置: /Users/sean/.OpenSoul

# 导入到新平台
$ node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul openclaw

🚀 智能导入: openclaw
============================================================

✅ 导入完成！

💡 提示:
  - 重启 AI 助手以应用更改
  - 检查配置是否正确加载
```

---

## 📚 文档

- [快速开始指南](../../QUICK_START_AUTOMATED.md)
- [自动化指南](../../tools/AUTOMATION_GUIDE.md)
- [AI 集成指南](../../tools/AI_INTEGRATION.md)
- [English Documentation](../en/README.md)

---

## 🏗️ 技术架构

### 设计原则

1. **标准化**：统一的数据格式和接口
2. **模块化**：清晰的模块边界和职责
3. **可扩展**：易于添加新功能和新平台
4. **向后兼容**：保持版本间的兼容性
5. **用户控制**：完全由用户掌控数据

### 核心设计

#### 双层记忆系统（参考 OpenClaw）

```
MEMORY.md (长期记忆)
├── 精心整理的知识
├── 重要决策和偏好
└── 项目知识

memory/YYYY-MM-DD.md (每日记录)
├── 对话记录
├── 学习内容
└── 任务进度
```

#### 适配器模式

```
OpenSoul (标准格式)
    ↓
Adapter (平台特定)
    ↓
Platform (具体 AI 平台)
```

---

## 🧪 测试

运行自动化测试：

```bash
node ~/OpenSoul/tools/test-automation.js
```

测试结果：
```
🧪 OpenSoul 自动化测试
============================================================
✅ 通过: 5
❌ 失败: 0
📈 成功率: 100.0%
🎉 所有测试通过！
```

---

## 📈 发展路线

### v1.0 (当前) ✅
- ✅ 完整的自动化系统
- ✅ 交互式向导
- ✅ 智能导出/导入
- ✅ AI 对话集成
- ✅ 完整文档

### v1.1 (进行中) 🚧
- [ ] Claude Code 适配器完善
- [ ] OpenClaw 适配器完善
- [ ] AI 驱动的智能处理
- [ ] 向量搜索集成

### v1.2 (计划中) 📋
- [ ] Web UI 管理界面
- [ ] 更多平台适配器
- [ ] 云同步支持
- [ ] 加密存储

### v2.0 (未来) 🔮
- [ ] AI 驱动的自动优化
- [ ] 社区模板市场
- [ ] 团队协作功能
- [ ] 插件系统

---

## 🤝 贡献

欢迎贡献！

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 贡献方向

- **新平台适配器**：支持更多 AI 平台
- **功能增强**：添加新功能或改进现有功能
- **Bug 修复**：修复发现的问题
- **文档改进**：完善文档和示例
- **测试用例**：添加测试覆盖

---

## 📄 许可证

MIT License - 自由使用、修改和分发

---

## 🙏 致谢

### 灵感来源
- [OpenClaw](https://docs.openclaw.ai) - 优秀的记忆系统设计
- [Claude Code](https://code.anthropic.com) - 强大的 AI 工具

### 特别感谢
- 开源社区的贡献者
- 提供反馈和建议的用户
- AI 助手领域的先驱者

---

## 📞 联系方式

- **问题反馈**: GitHub Issues
- **功能建议**: GitHub Discussions
- **合作联系**: [待添加]

---

**创建日期**: 2026-03-08
**版本**: 1.0.0
**状态**: ✅ 完全实现并测试通过

> "OpenSoul 不是要取代任何 AI 平台，而是要让你的 AI 伴侣能够跨越平台，永远陪伴你。"
