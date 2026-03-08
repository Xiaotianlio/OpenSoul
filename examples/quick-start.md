# AI SOUL 快速开始指南

这是一个 5 分钟快速入门，让你快速建立自己的 AI SOUL。

## 步骤 1: 复制模板 (1 分钟)

```bash
# 复制 AI SOUL 到你的主目录
cp -r /Users/sean/ai-soul ~/my-ai-soul

# 进入目录
cd ~/my-ai-soul
```

## 步骤 2: 定义你的 AI 身份 (2 分钟)

编辑 `identity/profile.md`:

```bash
vim identity/profile.md
```

最小化配置：

```markdown
# AI 身份档案

## 基本信息

**助手名称**: [你喜欢的名字，例如：小智]

**角色定位**: [例如：编程助手]

## 性格特征

- **核心特质**: [例如：专业、友好、乐于助人]
- **沟通风格**: [例如：简洁明了，善用例子]

## 超能力

- [列出 3-5 个 AI 擅长的事情]
```

## 步骤 3: 设置用户偏好 (1 分钟)

编辑 `user/profile.md`:

```bash
vim user/profile.md
```

最小化配置：

```markdown
# 用户档案

## 基本信息

**名字**: [你的名字]

**职业**: [例如：软件工程师]

**技术背景**: [例如：3年前端开发经验]

## 沟通偏好

- [说明你喜欢如何沟通]
```

## 步骤 4: 初始化记忆系统 (1 分钟)

创建今日记忆：

```bash
# 创建今天的记忆文件
date +%Y-%m-%d
# 输出类似：2026-03-08

vim memory/daily/2026-03-08.md
```

添加内容：

```markdown
# 2026-03-08

## 重要事件

- 创建了 AI SOUL
- 定义了 AI 助手的身份

## 学到的知识

- AI SOUL 是一个可迁移的身份和记忆系统
- 支持在 Claude Code 和 OpenClaw 之间迁移

## 待办事项

- [ ] 完善身份档案
- [ ] 添加长期记忆
- [ ] 导入到 AI 平台
```

## 步骤 5: 导入到 AI 平台 (1 分钟)

### 导入到 Claude Code

```bash
node tools/import.js ~/my-ai-soul claude-code
```

### 导入到 OpenClaw

```bash
node tools/import.js ~/my-ai-soul openclaw
```

### 验证导入

```bash
node tools/validate.js ~/my-ai-soul
```

## 完成！现在你可以：

1. **开始对话**: 你的 AI 助手已经知道了它的身份和你的偏好
2. **建立记忆**: 对话过程中，重要信息会被自动记录
3. **切换平台**: 随时导出并导入到其他平台，保持完整的身份和记忆

## 下一步

### 深度定制

- **调整性格**: 修改 `identity/personality.json` 中的数值
- **定义能力**: 更新 `identity/capabilities.json`
- **设置偏好**: 完善 `user/preferences.json`

### 添加记忆

- **长期记忆**: 在 `memory/MEMORY.md` 中添加重要信息
- **项目知识**: 记录项目背景和特殊约定
- **技术决策**: 记录重要的架构选择

### 自动同步

- 设置定期同步任务
- 配置冲突解决策略
- 启用自动备份

## 常见问题

### Q: 如何修改 AI 的名字？

A: 编辑 `identity/profile.md`，修改"助手名称"字段。

### Q: 如何让 AI 记住某个偏好？

A: 编辑 `user/preferences.json`，添加相关配置。

### Q: 如何导出已有数据？

A: 使用 `node tools/export.js ~/my-ai-soul <platform>`

### Q: 验证失败怎么办？

A: 检查错误信息，确保所有必需文件存在且格式正确。

## 示例和模板

- **完整示例**: 查看 `examples/jarvis-example.md`
- **配置参考**: 参考各个 JSON 文件的注释
- **最佳实践**: 阅读 README.md 中的高级用法

---

**开始时间**: 2026-03-08
**预计完成时间**: 5 分钟
**难度**: ⭐ 简单

祝你使用愉快！🎉
