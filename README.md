# AI SOUL - 可迁移的 AI 助手身份与记忆标准

> **无论 AI Agent 的外壳怎么换，这个灵魂都可以不动**

AI SOUL 是一套标准化的 AI 助手身份、记忆和能力系统，支持在不同 AI 平台之间自由迁移。

---

## 🎯 核心理念

现在的 AI 工具更新迭代太快，每次切换平台都要从头开始建立关系。AI SOUL 解决这个问题：

- ✅ **身份持久化**: 人设、性格、能力定义可迁移
- ✅ **记忆可携带**: 长期记忆、每日记录、关系历史
- ✅ **标准化格式**: JSON + Markdown 混合格式
- ✅ **平台无关**: 支持任意 AI 平台
- ✅ **自动同步**: 保持多平台数据一致

---

## 📁 文件结构

```
ai-soul/
├── soul.json                    # 核心元数据
├── identity/                    # AI 身份定义
│   ├── profile.md              # 人设描述
│   ├── personality.json        # 性格参数
│   └── capabilities.json       # 能力清单
├── user/                        # 用户画像
│   ├── profile.md              # 用户描述
│   ├── preferences.json        # 偏好设置
│   └── communication-style.md  # 沟通风格
├── memory/                      # 记忆系统
│   ├── MEMORY.md               # 长期记忆
│   ├── daily/                  # 每日记录
│   ├── events.md               # 事件时间线
│   ├── projects.md             # 项目知识
│   └── auto-summary.md         # 自动总结
├── relationship/                # 关系历史
│   ├── history.md              # 发展历史
│   ├── milestones.md           # 里程碑
│   └── achievements.md         # 共同成就
├── sync/                        # 同步状态
│   └── state.json              # 同步配置
└── adapters/                    # 平台适配器
    ├── claude-code/            # Claude Code
    ├── openclaw/               # OpenClaw
    └── README.md               # 开发指南
```

---

## 🚀 快速开始

### 1. 创建你的 AI SOUL

```bash
# 克隆或复制这个模板
cp -r ai-soul ~/.ai-soul

# 编辑身份档案
vim ~/.ai-soul/identity/profile.md

# 编辑用户画像
vim ~/.ai-soul/user/profile.md
```

### 2. 导入到 AI 平台

#### Claude Code

```bash
# 使用 Claude Code 适配器
cd ~/.ai-soul/adapters/claude-code
node import.js ~/.ai-soul

# AI SOUL 会自动集成到 Claude Code 的记忆系统
```

#### OpenClaw

```bash
# 使用 OpenClaw 适配器
cd ~/.ai-soul/adapters/openclaw
node import.js ~/.ai-soul

# AI SOUL 会自动配置 OpenClaw 的智能体
```

### 3. 开始使用

现在你的 AI 助手已经拥有了完整的身份和记忆！

- 它知道它是谁
- 它知道你是谁
- 它记得你们的对话
- 它可以在不同平台间迁移

---

## 🔄 同步机制

### 🚀 一键同步

```bash
# 从当前平台导出并同步到其他平台
node ~/ai-soul/tools/smart-export.js claude-code
node ~/ai-soul/tools/smart-import.js ~/.ai-soul openclaw
```

### AI 对话同步

```
用户: 同步到 OpenClaw
AI: 好的！正在同步...
✅ 已同步！
```

### 自动同步

AI SOUL 支持在多个平台间自动同步：

```json
{
  "sync": {
    "auto_sync_enabled": true,
    "auto_sync_interval": 3600,
    "conflict_resolution": "latest_timestamp_wins"
  }
}
```

---

## 🎨 自定义指南

### 1. 定义 AI 人设

编辑 `identity/profile.md`:

```markdown
## 基本信息

**助手名称**: 贾维斯 J.A.R.V.I.S.

**角色定位**: 全栈开发助手

**性格特征**:
- 专业但不刻板
- 幽默但有分寸
- 主动但不过度
```

### 2. 设置用户偏好

编辑 `user/preferences.json`:

```json
{
  "communication": {
    "formality_level": "semi-casual",
    "preferred_length": "balanced"
  },
  "development": {
    "code_style": {
      "convention": "airbnb"
    }
  }
}
```

### 3. 管理记忆

长期记忆 (`memory/MEMORY.md`):
- 重要决策和偏好
- 项目知识
- 技术经验

每日记忆 (`memory/daily/YYYY-MM-DD.md`):
- 当天的对话
- 学到的知识
- 任务进度

---

## 🛠️ 自动化工具

### 核心工具

| 工具 | 功能 | 状态 |
|------|------|------|
| [init-wizard.js](tools/init-wizard.js) | 交互式创建向导 | ✅ |
| [smart-export.js](tools/smart-export.js) | 智能导出记忆 | ✅ |
| [smart-import.js](tools/smart-import.js) | 智能装载配置 | ✅ |
| [validate.js](tools/validate.js) | 验证格式 | ✅ |
| [test-automation.js](tools/test-automation.js) | 自动化测试 | ✅ |

### 使用示例

```bash
# 创建 AI SOUL
node ~/ai-soul/tools/init-wizard.js

# 导出记忆（AI 辅助）
node ~/ai-soul/tools/smart-export.js claude-code --ai

# 装载到新平台
node ~/ai-soul/tools/smart-import.js ~/.ai-soul openclaw

# 验证格式
node ~/ai-soul/tools/validate.js ~/.ai-soul

# 运行测试
node ~/ai-soul/tools/test-automation.js
```

详见：[自动化指南](tools/AUTOMATION_GUIDE.md) | [AI 集成](tools/AI_INTEGRATION.md)

## 🔌 适配器开发

### 创建新平台适配器

1. 继承 `BaseAdapter` 类
2. 实现核心方法: `import()`, `export()`, `sync()`
3. 处理平台特定的格式转换
4. 编写测试和文档

详见 [adapters/README.md](adapters/README.md)

### 适配器接口

```javascript
class PlatformAdapter extends BaseAdapter {
  async import(soulPath, options) { }
  async export(soulPath, options) { }
  async sync(soulPath, options) { }
  async validate(soulPath) { }
}
```

---

## 📊 设计参考

AI SOUL 的设计参考了 OpenClaw 的优秀实践：

### 双层记忆系统

- `MEMORY.md`: 长期记忆，精心整理的知识
- `memory/YYYY-MM-DD.md`: 每日记忆，仅追加记录

### 自动刷新机制

当会话接近 token 限制时：
1. 触发静默的智能体回合
2. 提醒 AI 写入持久记忆
3. 不会打断用户体验

### 混合搜索

- 向量搜索: 语义匹配
- BM25 搜索: 关键词匹配
- 混合结果: 更好的召回率

---

## 🔐 隐私和安全

### 数据控制

- AI SOUL 存储在你的本地
- 你完全控制数据的存储和使用
- 可以随时删除或修改

### 隐私保护

- 敏感信息使用模糊描述
- 不记录个人隐私数据
- 支持选择性同步

### 加密存储

```json
{
  "encryption": {
    "enabled": false,
    "algorithm": "aes-256-gcm",
    "key_derivation": "pbkdf2"
  }
}
```

---

## 🛠️ 高级功能

### 向量搜索

```bash
# 构建向量索引
node memory/build-index.js ~/.ai-soul

# 语义搜索记忆
node memory/search.js ~/.ai-soul "如何解决 API 性能问题"
```

### 自动总结

AI 会自动生成每日小结：
- 重要对话
- 学到的知识
- 做出的决策
- 任务进度

### 版本控制

```bash
# 创建版本快照
cd ~/.ai-soul
git add .
git commit -m "Update identity and preferences"

# 回滚到历史版本
git log --oneline
git checkout <commit-hash>
```

---

## 📈 发展路线

### v1.0 (当前) ✅
- ✅ 完整的自动化系统
- ✅ 初始化向导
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

---

## 🤝 贡献指南

欢迎贡献！

1. Fork 项目
2. 创建特性分支
3. 提交改动
4. 发起 Pull Request

### 贡献方向

- 新平台适配器
- 功能增强
- Bug 修复
- 文档改进
- 测试用例

---

## 📄 许可证

MIT License - 自由使用、修改和分发

---

## 🙏 致谢

- [OpenClaw](https://docs.openclaw.ai) - 优秀的设计参考
- [Claude Code](https://code.anthropic.com) - 强大的 AI 工具
- 社区贡献者

---

## 📞 联系方式

- 问题反馈: GitHub Issues
- 功能建议: GitHub Discussions
- 合作联系: [待添加]

---

**创建日期**: 2026-03-08
**版本**: 1.0.0
**状态**: 🚧 开发中

---

> "AI SOUL 不是要取代任何 AI 平台，而是要让你的 AI 伴侣能够跨越平台，永远陪伴你。"
