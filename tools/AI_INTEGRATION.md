# AI SOUL 对话集成指南

> 让 AI 助手直接在对话中操作 AI SOUL

## 🎯 核心理念

**"像和人类对话一样使用 AI SOUL"** - 通过自然语言完成所有操作，无需手动运行命令。

## 📋 支持的对话命令

### 1. 初始化 AI SOUL

```
用户: 帮我创建一个 AI SOUL

AI: 好的！我来帮你创建 AI SOUL。让我先了解一些信息...

[AI 开始询问一系列问题]
- 你的 AI 助手叫什么名字？
- 你希望它是什么样的性格？
- 你的主要技术栈是什么？
...

[AI 自动生成所有配置文件]

✅ AI SOUL 创建完成！
```

### 2. 导出当前记忆

```
用户: 把我们的对话导出到 AI SOUL

AI: 好的！我来帮你导出对话记忆到 AI SOUL...

[AI 分析对话历史]
[AI 提取关键信息]
[AI 生成标准化文件]

✅ 已导出到 ~/.ai-soul
- 保留了 15 个对话
- 提取了 8 个关键偏好
- 生成了今日总结
```

### 3. 装载 AI SOUL

```
用户: 装载我的 AI SOUL

AI: 好的！我来装载你的 AI SOUL...

[AI 读取 AI SOUL 配置]
[AI 更新身份和记忆]
[AI 验证装载结果]

✅ AI SOUL 已装载！
现在我知道：
- 你的名字是 Sean
- 你是全栈工程师
- 你喜欢简洁的回答
- 我们之前的 23 次对话
```

### 4. 同步到其他平台

```
用户: 把我的 AI SOUL 同步到 OpenClaw

AI: 好的！我来帮你同步到 OpenClaw...

[AI 准备数据]
[AI 转换格式]
[AI 装载到 OpenClaw]

✅ 已同步到 OpenClaw！
现在你在 OpenClaw 中也能看到完整的记忆了。
```

## 🔧 实现方式

### 方案 1: 技能集成 (推荐)

在 Claude Code 的技能系统中添加 AI SOUL 技能：

```javascript
// skills/ai-soul/skill.js
{
  name: 'ai-soul',
  trigger: ['创建 ai-soul', '导出记忆', '装载 ai-soul', '同步 ai-soul'],
  action: async (context) => {
    // 处理 AI SOUL 操作
  }
}
```

### 方案 2: 工具集成

在 Claude Code 中添加 AI SOUL 工具：

```javascript
// tools/ai-soul.js
{
  name: 'ai_soul_init',
  description: '初始化 AI SOUL 配置',
  parameters: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      personality: { type: 'string' }
    }
  }
}
```

### 方案 3: 提示词集成 (最简单)

在系统提示中添加 AI SOUL 操作指令：

```markdown
# AI SOUL 集成

当用户说以下命令时，执行相应操作：

1. "创建 AI SOUL" -> 运行 node tools/init-wizard.js
2. "导出记忆" -> 运行 node tools/smart-export.js claude-code --ai
3. "装载 AI SOUL" -> 运行 node tools/smart-import.js ~/.ai-soul claude-code
4. "同步到 [平台]" -> 运行相应的导出和导入命令

你可以使用 Bash 工具执行这些命令。
```

## 💬 对话示例

### 完整流程示例

```
用户: 我想创建一个 AI SOUL

AI: 好的！我来帮你创建 AI SOUL。这是一个可迁移的身份和记忆系统。
让我问几个问题来了解你的需求：

1. 你的 AI 助手叫什么名字？
用户: 贾维斯

AI: 好的，贾维斯！一个经典的选择。
2. 你希望它是什么样的性格？
   - 专业严谨
   - 友好热情
   - 技术极客
   - 老师
用户: 专业严谨，像钢铁侠里的贾维斯

AI: 明白了！专业、严谨、可靠的风格。
3. 你的主要技术栈是什么？
用户: TypeScript, React, Node.js

AI: 很好！全栈开发。
4. 你喜欢什么样的沟通方式？
   - 简洁直接
   - 详细解释
   - 适中
用户: 简洁直接，但不要太简略

AI: 完美！我现在为你创建 AI SOUL...

[运行命令，生成配置]

✅ AI SOUL 创建完成！

生成的配置：
- 📁 位置: ~/.ai-soul
- 🤖 名称: 贾维斯
- 💻 技术栈: TypeScript, React, Node.js
- 💬 风格: 专业严谨、简洁直接

你现在可以：
1. 查看生成的配置文件
2. 开始使用，我会记住我们的对话
3. 导出到其他平台

需要我现在导出我们的对话记忆吗？
```

## 🚀 快速开始

### 1. 添加提示词配置

在你的 CLAUDE.md 或系统提示中添加：

```markdown
## AI SOUL 集成

我可以帮你管理 AI SOUL（可迁移的身份和记忆系统）：

**初始化**:
- "创建 AI SOUL" - 通过对话创建配置
- "初始化 AI SOUL" - 使用向导创建

**记忆管理**:
- "导出记忆" - 导出我们的对话到 AI SOUL
- "装载 AI SOUL" - 装载已有的 AI SOUL

**平台同步**:
- "同步到 Claude Code" - 同步到 Claude Code
- "同步到 OpenClaw" - 同步到 OpenClaw
- "导出到 [平台]" - 导出到指定平台

我可以使用以下工具：
- node ~/ai-soul/tools/init-wizard.js
- node ~/ai-soul/tools/smart-export.js
- node ~/ai-soul/tools/smart-import.js
```

### 2. 测试对话

```
用户: 创建 AI SOUL

AI 应该开始初始化流程...
```

## 🎨 高级用法

### AI 驱动的智能处理

启用 `--ai` 标志让 AI 智能处理：

```
用户: 智能导出我们的对话

AI: 好的！我会使用 AI 来：
1. 分析对话历史，提取关键信息
2. 识别重要决策和偏好
3. 总结每日记忆
4. 自动组织长期记忆

[执行智能导出]

✅ 智能导出完成！
AI 分析结果：
- 识别出 12 个重要偏好
- 提取了 5 个技术决策
- 总结了 3 个项目知识
```

### 上下文感知

AI 可以根据对话上下文自动操作：

```
用户: [讨论技术偏好...]

AI: [注意到偏好变化] 我注意到你更喜欢 TypeScript 了。
要不要我把这个更新到你的 AI SOUL 中？

用户: 好的

AI: [自动更新配置]
✅ 已更新技术栈偏好到 AI SOUL
```

## 📊 实现状态

### ✅ 已实现

- [x] 初始化向导 (init-wizard.js)
- [x] 智能导出工具 (smart-export.js)
- [x] 智能导入工具 (smart-import.js)
- [x] 命令行接口

### 🚧 开发中

- [ ] Claude Code 技能集成
- [ ] OpenClaw 插件集成
- [ ] AI 驱动的智能处理
- [ ] 上下文感知更新

### 📋 计划中

- [ ] Web UI 界面
- [ ] 自动同步守护进程
- [ ] 云端备份集成
- [ ] 团队协作功能

## 🔗 相关链接

- [初始化向导](./init-wizard.js)
- [智能导出](./smart-export.js)
- [智能导入](./smart-import.js)
- [主文档](../README.md)

---

**最后更新**: 2026-03-08
**版本**: 1.0.0
