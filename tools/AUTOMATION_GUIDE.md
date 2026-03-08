# AI SOUL 自动化完整指南

## 🎯 一键操作流程

### 方案 A: 完全自动化（推荐）

```bash
# 1. 创建 AI SOUL（交互式向导）
node ~/ai-soul/tools/init-wizard.js

# 2. 导出当前平台记忆
node ~/ai-soul/tools/smart-export.js claude-code

# 3. 装载到新平台
node ~/ai-soul/tools/smart-import.js ~/.ai-soul openclaw
```

### 方案 B: AI 对话集成

```
# 在 AI 对话中直接操作

用户: 帮我创建 AI SOUL
用户: 导出我们的对话
用户: 装载到 OpenClaw
```

---

## 📖 详细使用指南

### 1️⃣ 初始化 AI SOUL

#### 交互式向导

```bash
node ~/ai-soul/tools/init-wizard.js
```

**向导会问：**
- 你的名字
- AI 助手的名字
- AI 的性格类型
- 沟通偏好
- 技术栈

**自动生成：**
- 完整的文件结构
- 身份档案
- 用户画像
- 基础记忆

#### 指定输出目录

```bash
node ~/ai-soul/tools/init-wizard.js --output ~/my-ai-soul
```

### 2️⃣ 智能导出

#### 从 Claude Code 导出

```bash
node ~/ai-soul/tools/smart-export.js claude-code
```

**自动完成：**
- 读取 CLAUDE.md 配置
- 提取所有记忆文件
- 生成标准化 AI SOUL
- 验证导出结果

#### 从 OpenClaw 导出

```bash
node ~/ai-soul/tools/smart-export.js openclaw
```

#### AI 辅助导出

```bash
node ~/ai-soul/tools/smart-export.js claude-code --ai
```

**AI 会：**
- 智能分析对话内容
- 提取关键信息和偏好
- 总结重要决策
- 组织长期记忆

### 3️⃣ 智能装载

#### 装载到 Claude Code

```bash
node ~/ai-soul/tools/smart-import.js ~/.ai-soul claude-code
```

**自动完成：**
- 验证 AI SOUL 完整性
- 备份现有配置
- 装载身份和记忆
- 验证装载结果

#### 装载到 OpenClaw

```bash
node ~/ai-soul/tools/smart-import.js ~/.ai-soul openclaw
```

#### AI 辅助装载

```bash
node ~/ai-soul/tools/smart-import.js ~/.ai-soul claude-code --ai
```

**AI 会：**
- 分析目标平台特性
- 智能转换格式
- 优化配置
- 确保兼容性

#### 不创建备份

```bash
node ~/ai-soul/tools/smart-import.js ~/.ai-soul claude-code --no-backup
```

---

## 🔄 平台迁移流程

### Claude Code → OpenClaw

```bash
# 1. 从 Claude Code 导出
node ~/ai-soul/tools/smart-export.js claude-code --output ~/my-ai-soul

# 2. 装载到 OpenClaw
node ~/ai-soul/tools/smart-import.js ~/my-ai-soul openclaw

# 完成！现在在 OpenClaw 中也能看到完整的记忆
```

### OpenClaw → Claude Code

```bash
# 1. 从 OpenClaw 导出
node ~/ai-soul/tools/smart-export.js openclaw --output ~/my-ai-soul

# 2. 装载到 Claude Code
node ~/ai-soul/tools/smart-import.js ~/my-ai-soul claude-code
```

### 跨平台同步

```bash
# 1. 导出当前平台
node ~/ai-soul/tools/smart-export.js [current-platform] --output ~/.ai-soul

# 2. 同步到多个平台
node ~/ai-soul/tools/smart-import.js ~/.ai-soul claude-code
node ~/ai-soul/tools/smart-import.js ~/.ai-soul openclaw
```

---

## 🎨 高级用法

### 自定义输出位置

```bash
# 导出到自定义位置
node ~/ai-soul/tools/smart-export.js claude-code --output ~/backup/ai-soul-$(date +%Y%m%d)

# 从自定义位置装载
node ~/ai-soul/tools/smart-import.js ~/backup/ai-soul-20260308 claude-code
```

### 批量处理

```bash
# 批量导出到多个平台
for platform in claude-code openclaw; do
  node ~/ai-soul/tools/smart-export.js $platform --output ~/ai-soul-$platform
done

# 批量装载
for platform in claude-code openclaw; do
  node ~/ai-soul/tools/smart-import.js ~/.ai-soul $platform
done
```

### 自动化脚本

创建 `~/scripts/sync-ai-soul.sh`:

```bash
#!/bin/bash

# AI SOUL 自动同步脚本

SOURCE_PLATFORM="claude-code"
TARGET_PLATFORMS=("openclaw")
SOUL_PATH="$HOME/.ai-soul"

echo "🔄 同步 AI SOUL..."

# 导出
echo "📥 从 $SOURCE_PLATFORM 导出..."
node ~/ai-soul/tools/smart-export.js $SOURCE_PLATFORM --output $SOUL_PATH

# 装载到目标平台
for platform in "${TARGET_PLATFORMS[@]}"; do
  echo "📤 装载到 $platform..."
  node ~/ai-soul/tools/smart-import.js $SOUL_PATH $platform
done

echo "✅ 同步完成！"
```

使用：

```bash
chmod +x ~/scripts/sync-ai-soul.sh
~/scripts/sync-ai-soul.sh
```

---

## 🤖 AI 对话集成

### 在 Claude Code 中使用

添加到 `~/.claude/CLAUDE.md`:

```markdown
## AI SOUL 操作

我可以帮你管理 AI SOUL：

**创建**:
- "创建 AI SOUL" - 启动初始化向导
- "初始化 AI SOUL" - 同上

**导出**:
- "导出记忆" - 导出当前平台记忆
- "导出到 AI SOUL" - 同上

**装载**:
- "装载 AI SOUL" - 装载 AI SOUL 配置
- "导入 AI SOUL" - 同上

**同步**:
- "同步到 [平台]" - 同步到指定平台

我使用的工具：
- `node ~/ai-soul/tools/init-wizard.js`
- `node ~/ai-soul/tools/smart-export.js claude-code --ai`
- `node ~/ai-soul/tools/smart-import.js ~/.ai-soul claude-code`
```

### 对话示例

```
用户: 帮我创建一个 AI SOUL

AI: 好的！我来帮你创建 AI SOUL...
[运行 init-wizard.js]
[询问一系列问题]
[生成配置文件]

✅ AI SOUL 创建完成！

用户: 现在导出我们的对话

AI: 好的！我来导出我们的对话到 AI SOUL...
[运行 smart-export.js --ai]
[AI 智能分析对话]
[提取关键信息]

✅ 已导出！
- 保留了 15 段重要对话
- 提取了 8 个偏好
- 生成了今日总结

用户: 同步到 OpenClaw

AI: 好的！我来同步到 OpenClaw...
[运行 smart-import.js]
[转换格式]
[装载配置]

✅ 已同步到 OpenClaw！
现在你在 OpenClaw 中也能看到完整的记忆了。
```

---

## 🔧 故障排除

### 导出失败

**问题**: 找不到配置文件

**解决**:
```bash
# 检查平台配置是否存在
ls ~/.claude/CLAUDE.md
ls ~/.openclaw/openclaw.json

# 如果不存在，先使用平台创建一些配置
```

### 装载失败

**问题**: AI SOUL 不完整

**解决**:
```bash
# 验证 AI SOUL
node ~/ai-soul/tools/validate.js ~/.ai-soul

# 查看详细错误信息
```

### 权限问题

**问题**: 无法写入配置目录

**解决**:
```bash
# 检查权限
ls -la ~/.claude
ls -la ~/.openclaw

# 修改权限（如果需要）
chmod -R 755 ~/.claude
chmod -R 755 ~/.openclaw
```

---

## 📚 最佳实践

### 1. 定期备份

```bash
# 定期备份 AI SOUL
cp -r ~/.ai-soul ~/.ai-soul-backup-$(date +%Y%m%d)
```

### 2. 版本控制

```bash
# 使用 Git 管理变更
cd ~/.ai-soul
git init
git add .
git commit -m "Initial AI SOUL"

# 定期提交重要更新
git commit -am "Update preferences"
```

### 3. 自动同步

```bash
# 设置定时任务（crontab）
# 每天晚上 10 点自动同步
0 22 * * * ~/scripts/sync-ai-soul.sh
```

### 4. 验证完整性

```bash
# 每次操作后验证
node ~/ai-soul/tools/validate.js ~/.ai-soul
```

---

## 🎓 学习资源

- [初始化向导](./init-wizard.js) - 创建 AI SOUL
- [智能导出](./smart-export.js) - 导出记忆
- [智能导入](./smart-import.js) - 装载配置
- [AI 集成](./AI_INTEGRATION.md) - 对话集成
- [主文档](../README.md) - 完整文档

---

**最后更新**: 2026-03-08
**版本**: 1.0.0
