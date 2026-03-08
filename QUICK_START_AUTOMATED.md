# AI SOUL 自动化快速开始

> 30 秒创建你的 AI SOUL，一键迁移到任何平台

## 🚀 三步开始

### 步骤 1: 创建 AI SOUL（10 秒）

```bash
node ~/ai-soul/tools/init-wizard.js
```

回答几个简单问题，AI 自动为你生成完整配置。

### 步骤 2: 导出记忆（10 秒）

```bash
node ~/ai-soul/tools/smart-export.js claude-code --ai
```

AI 智能提取你的对话和偏好。

### 步骤 3: 装载到新平台（10 秒）

```bash
node ~/ai-soul/tools/smart-import.js ~/.ai-soul openclaw
```

完成！你的 AI 身份和记忆已迁移。

---

## 💬 或者使用对话（更简单）

```
用户: 帮我创建 AI SOUL

AI: 好的！让我问几个问题...

[几秒钟后]

✅ AI SOUL 已创建！

用户: 导出我们的对话

AI: 好的！正在导出...

✅ 已导出到 ~/.ai-soul

用户: 同步到 OpenClaw

AI: 好的！正在同步...

✅ 已同步！
```

---

## 🎯 核心命令

| 操作 | 命令 |
|------|------|
| 创建 | `node ~/ai-soul/tools/init-wizard.js` |
| 导出 | `node ~/ai-soul/tools/smart-export.js [平台]` |
| 装载 | `node ~/ai-soul/tools/smart-import.js ~/.ai-soul [平台]` |
| 验证 | `node ~/ai-soul/tools/validate.js ~/.ai-soul` |

---

## 📖 详细文档

- [完整自动化指南](tools/AUTOMATION_GUIDE.md)
- [AI 对话集成](tools/AI_INTEGRATION.md)
- [主文档](README.md)

---

**开始时间**: 2026-03-08
**完成时间**: 30 秒 ⚡
