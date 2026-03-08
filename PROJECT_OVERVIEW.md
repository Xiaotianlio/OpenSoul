# AI SOUL 项目概览

> **AI SOUL** - 可迁移的 AI 助手身份与记忆标准
> "无论 AI Agent 的外壳怎么换，这个灵魂都可以不动"

---

## 🎯 项目愿景

解决 AI 工具快速迭代带来的问题：
- ✅ 身份持久化：人设、性格、能力可迁移
- ✅ 记忆可携带：长期记忆、每日记录、关系历史
- ✅ 标准化格式：跨平台统一的格式标准
- ✅ 平台无关：支持任意 AI 平台
- ✅ 自动同步：保持多平台数据一致

---

## 📊 项目状态

### ✅ 已完成 (v1.0.0 - 2026-03-08)

#### 核心架构
- [x] 完整的文件结构设计
- [x] JSON + Markdown 混合格式
- [x] 模块化架构设计
- [x] 版本控制机制

#### 核心系统
- [x] **身份系统** (identity/)
  - profile.md: 人设描述
  - personality.json: 性格参数
  - capabilities.json: 能力清单
  
- [x] **用户系统** (user/)
  - profile.md: 用户描述
  - preferences.json: 偏好设置
  
- [x] **记忆系统** (memory/)
  - MEMORY.md: 长期记忆
  - daily/: 每日记忆
  - auto-summary.md: 自动总结
  
- [x] **关系系统** (relationship/)
  - history.md: 发展历史
  
- [x] **同步系统** (sync/)
  - state.json: 同步状态

#### 工具和文档
- [x] 导入/导出工具 (tools/)
- [x] 验证工具 (已测试通过 ✅)
- [x] 完整的 README.md
- [x] 适配器开发指南
- [x] 快速开始指南
- [x] 贾维斯完整示例

### 🚧 进行中

#### 适配器实现
- [ ] Claude Code 适配器
- [ ] OpenClaw 适配器
- [ ] 适配器测试

#### 高级功能
- [ ] 自动同步机制
- [ ] 向量搜索集成
- [ ] 自动刷新机制

### 📋 计划中 (v1.1+)

#### 平台支持
- [ ] 更多 AI 平台适配器
- [ ] Web UI 管理界面
- [ ] 浏览器扩展

#### 功能增强
- [ ] 加密存储支持
- [ ] 云同步功能
- [ ] 团队协作功能
- [ ] AI 驱动的自动优化

#### 社区
- [ ] 模板市场
- [ ] 插件系统
- [ ] 社区贡献指南

---

## 🏗️ 技术架构

### 设计原则

1. **标准化**: 统一的数据格式和接口
2. **模块化**: 清晰的模块边界和职责
3. **可扩展**: 易于添加新功能和新平台
4. **向后兼容**: 保持版本间的兼容性
5. **用户控制**: 数据完全由用户掌控

### 核心设计

#### 双层记忆系统 (参考 OpenClaw)

```
MEMORY.md (长期记忆)
├── 精心整理的知识
├── 重要决策和偏好
└── 项目知识

memory/YYYY-MM-DD.md (每日记忆)
├── 对话记录
├── 学习内容
└── 任务进度
```

#### 适配器模式

```
AI SOUL (标准格式)
    ↓
Adapter (适配器)
    ↓
Platform (具体平台)
```

#### 自动刷新机制

当会话接近 token 限制时：
1. 触发静默的 AI 回合
2. 提醒写入持久记忆
3. 不打断用户体验

---

## 📚 文档结构

### 用户文档
- [README.md](README.md) - 完整的项目文档
- [examples/quick-start.md](examples/quick-start.md) - 5分钟快速开始
- [examples/jarvis-example.md](examples/jarvis-example.md) - 贾维斯完整示例

### 开发文档
- [adapters/README.md](adapters/README.md) - 适配器开发指南
- [TREE.md](TREE.md) - 项目结构树
- [CREATE_SUMMARY.md](CREATE_SUMMARY.md) - 创建过程总结

### 工具文档
- [tools/import.js](tools/import.js) - 导入工具
- [tools/export.js](tools/export.js) - 导出工具
- [tools/validate.js](tools/validate.js) - 验证工具

---

## 🚀 快速开始

### 1. 创建你的 AI SOUL

```bash
cp -r ai-soul ~/my-ai-soul
cd ~/my-ai-soul
```

### 2. 自定义配置

```bash
# 编辑 AI 身份
vim identity/profile.md

# 编辑用户画像
vim user/profile.md
vim user/preferences.json
```

### 3. 验证格式

```bash
node tools/validate.js ~/my-ai-soul
```

### 4. 导入到平台

```bash
# Claude Code
node tools/import.js ~/my-ai-soul claude-code

# OpenClaw
node tools/import.js ~/my-ai-soul openclaw
```

---

## 🎓 学习资源

### 概念理解

**AI SOUL 是什么？**
- 一套标准化的 AI 助手身份和记忆系统
- 支持在不同 AI 平台间自由迁移
- 保持 AI 的"灵魂"不变，只更换"外壳"

**为什么需要 AI SOUL？**
- AI 工具更新迭代太快
- 不想每次都重新建立关系
- 希望保持记忆和身份一致性
- 需要跨平台工作的能力

**核心设计理念？**
- 身份和记忆与平台解耦
- 标准化的数据格式
- 通过适配器支持多平台
- 用户完全控制自己的数据

### 最佳实践

1. **定期更新记忆**
   - 每天结束时整理
   - 重要信息立即记录
   - 定期清理和归档

2. **保持一致性**
   - 在不同平台使用相同配置
   - 定期同步数据
   - 验证数据完整性

3. **版本控制**
   - 使用 Git 管理变更
   - 重要更新创建标签
   - 保留历史版本

4. **隐私保护**
   - 不记录敏感信息
   - 使用模糊描述
   - 定期审查内容

---

## 🤝 贡献指南

### 如何贡献

1. **报告问题**: 在 GitHub Issues 中报告 bug
2. **建议功能**: 在 GitHub Discussions 中讨论新功能
3. **提交代码**: Fork 项目，创建 PR
4. **改进文档**: 完善文档和示例
5. **分享经验**: 分享你的使用经验

### 贡献方向

- **新平台适配器**: 为更多 AI 平台创建适配器
- **功能增强**: 添加新功能或改进现有功能
- **Bug 修复**: 修复发现的问题
- **文档改进**: 完善文档和示例
- **测试用例**: 添加测试覆盖

### 开发流程

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📈 路线图

### v1.0 (当前) - 基础架构 ✅
- [x] 核心架构设计
- [x] 基础工具实现
- [x] 文档和示例

### v1.1 (计划中) - 平台支持 🚧
- [ ] Claude Code 适配器
- [ ] OpenClaw 适配器
- [ ] 更多平台支持

### v1.2 (计划中) - 高级功能 📋
- [ ] 自动同步
- [ ] 向量搜索
- [ ] Web UI

### v2.0 (未来) - 生态系统 🔮
- [ ] 云同步
- [ ] 团队协作
- [ ] 插件系统
- [ ] 模板市场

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

## 📄 许可证

MIT License - 自由使用、修改和分发

---

**创建日期**: 2026-03-08
**版本**: 1.0.0
**状态**: ✅ 基础架构完成，开始功能实现

---

> "AI SOUL 不是要取代任何 AI 平台，而是要让你的 AI 伴侣能够跨越平台，永远陪伴你。"
