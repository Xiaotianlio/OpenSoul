# AI SOUL 适配器开发指南

> 适配器让 AI SOUL 能够在不同的 AI 平台上运行

## 适配器架构

适配器是连接 AI SOUL 标准和具体 AI 平台的桥梁，负责：

1. **导入**: 将 AI SOUL 的数据导入到 AI 平台
2. **导出**: 从 AI 平台提取数据到 AI SOUL
3. **同步**: 保持双向数据同步
4. **转换**: 处理平台特定的格式差异

---

## 文件结构

```
adapters/
├── README.md              # 本文件
├── base/                  # 基础适配器类
│   ├── adapter.js        # 适配器基类
│   └── utils.js          # 通用工具函数
├── claude-code/          # Claude Code 适配器
│   ├── import.js        # 导入功能
│   ├── export.js        # 导出功能
│   ├── sync.js          # 同步功能
│   └── README.md        # 使用说明
├── openclaw/             # OpenClaw 适配器
│   ├── import.js
│   ├── export.js
│   ├── sync.js
│   └── README.md
└── [future-platforms]/   # 未来平台的适配器
```

---

## 适配器接口规范

所有适配器必须实现以下接口：

### 核心方法

```javascript
class BaseAdapter {
  // 导入 AI SOUL 到平台
  async import(soulPath, options) {
    // 1. 读取 AI SOUL 文件
    // 2. 转换为平台格式
    // 3. 写入平台配置
  }

  // 从平台导出到 AI SOUL
  async export(soulPath, options) {
    // 1. 读取平台数据
    // 2. 转换为 AI SOUL 格式
    // 3. 写入 AI SOUL 文件
  }

  // 双向同步
  async sync(soulPath, options) {
    // 1. 比较差异
    // 2. 合并冲突
    // 3. 双向更新
  }

  // 验证兼容性
  async validate(soulPath) {
    // 1. 检查版本兼容性
    // 2. 验证文件完整性
    // 3. 返回兼容性报告
  }
}
```

### 辅助方法

```javascript
class BaseAdapter {
  // 读取 AI SOUL 文件
  readSoulFile(path) { }

  // 写入 AI SOUL 文件
  writeSoulFile(path, data) { }

  // 转换格式
  transformFormat(data, from, to) { }

  // 处理冲突
  resolveConflict(local, remote, strategy) { }

  // 记录日志
  log(message, level) { }
}
```

---

## 平台特定实现

### Claude Code 适配器

#### 特殊考虑

1. **记忆系统**:
   - 利用 Claude Code 的 auto memory
   - 将 `MEMORY.md` 导入到 `/memory/`
   - 每日记忆自动同步

2. **用户配置**:
   - 读取 `CLAUDE.md` 全局配置
   - 整合到 `user/preferences.json`
   - 支持工作区级配置

3. **工具集成**:
   - 映射 AI SOUL 能力到 Claude Code 工具
   - 自定义系统提示
   - 配置技能系统

#### 实现示例

```javascript
// claude-code/import.js
class ClaudeCodeAdapter extends BaseAdapter {
  async import(soulPath) {
    // 1. 读取身份档案
    const profile = this.readSoulFile(`${soulPath}/identity/profile.md`);

    // 2. 生成系统提示
    const systemPrompt = this.generateSystemPrompt(profile);

    // 3. 写入 CLAUDE.md
    this.writeFile(`${process.env.HOME}/.claude/CLAUDE.md`, systemPrompt);

    // 4. 导入记忆
    await this.importMemory(soulPath);

    // 5. 导入用户偏好
    await this.importPreferences(soulPath);
  }

  generateSystemPrompt(profile) {
    // 从 profile.md 生成系统提示
    // ...
  }
}
```

### OpenClaw 适配器

#### 特殊考虑

1. **记忆系统**:
   - 利用 OpenClaw 的双层记忆（MEMORY.md + memory/YYYY-MM-DD.md）
   - 保持向量搜索兼容性
   - 保留自动刷新机制

2. **智能体配置**:
   - 读取 `openclaw.json`
   - 设置智能体人格
   - 配置记忆搜索

3. **插件集成**:
   - 开发 memory-core 插件适配
   - 支持 extraPaths 配置
   - 保持混合搜索能力

#### 实现示例

```javascript
// openclaw/import.js
class OpenClawAdapter extends BaseAdapter {
  async import(soulPath) {
    // 1. 读取身份配置
    const personality = this.readSoulFile(`${soulPath}/identity/personality.json`);

    // 2. 生成智能体配置
    const agentConfig = this.generateAgentConfig(personality);

    // 3. 写入 openclaw.json
    this.writeFile(`${process.env.HOME}/.openclaw/openclaw.json`, agentConfig);

    // 4. 设置记忆路径
    await this.setupMemory(soulPath);

    // 5. 配置向量搜索
    await this.setupVectorSearch(soulPath);
  }

  generateAgentConfig(personality) {
    // 从 personality.json 生成智能体配置
    // ...
  }
}
```

---

## 数据映射

### 身份档案映射

| AI SOUL 字段 | Claude Code | OpenClaw |
|-------------|-------------|----------|
| profile.md | CLAUDE.md | agent.prompt |
| personality.json | 系统提示 | agent.persona |
| capabilities.json | 技能系统 | agent.capabilities |

### 记忆系统映射

| AI SOUL 字段 | Claude Code | OpenClaw |
|-------------|-------------|----------|
| MEMORY.md | /memory/MEMORY.md | workspace/MEMORY.md |
| daily/ | /memory/daily/ | workspace/memory/ |
| auto-summary.md | 自动生成 | 自动刷新触发 |

### 用户画像映射

| AI SOUL 字段 | Claude Code | OpenClaw |
|-------------|-------------|----------|
| preferences.json | 用户设置 | user.config |
| profile.md | 用户上下文 | agent.userContext |

---

## 同步策略

### 冲突解决

1. **时间戳优先**: 使用最新的修改时间
2. **手动解决**: 标记冲突，由用户选择
3. **智能合并**: 尝试自动合并非冲突部分
4. **平台优先**: 某些字段平台版本优先

### 同步频率

1. **实时同步**: 关键数据实时同步
2. **定时同步**: 每小时/每天同步一次
3. **手动同步**: 用户触发同步
4. **事件驱动**: 特定事件触发同步

### 同步范围

1. **全量同步**: 同步所有数据
2. **增量同步**: 只同步变更
3. **选择性同步**: 选择特定模块同步

---

## 测试指南

### 单元测试

```javascript
describe('ClaudeCodeAdapter', () => {
  it('should import identity profile', async () => {
    const adapter = new ClaudeCodeAdapter();
    await adapter.import('/path/to/soul');
    // 验证结果
  });

  it('should export memory correctly', async () => {
    const adapter = new ClaudeCodeAdapter();
    await adapter.export('/path/to/soul');
    // 验证结果
  });
});
```

### 集成测试

1. **完整流程测试**: 导入 -> 修改 -> 导出
2. **跨平台测试**: A 平台导出 -> B 平台导入
3. **同步测试**: 修改两边 -> 同步 -> 验证

### 兼容性测试

1. **版本兼容**: 不同版本的 AI SOUL
2. **平台版本**: 不同版本的平台
3. **数据完整性**: 确保数据不丢失

---

## 最佳实践

### 1. 错误处理

```javascript
try {
  await adapter.import(soulPath);
} catch (error) {
  if (error.code === 'INCOMPATIBLE_VERSION') {
    // 提供升级路径
  } else if (error.code === 'MISSING_FILE') {
    // 提供友好提示
  } else {
    // 记录详细日志
    adapter.log(error.message, 'error');
  }
}
```

### 2. 日志记录

```javascript
adapter.log('开始导入 AI SOUL', 'info');
adapter.log('导入身份档案', 'debug');
adapter.log('导入记忆系统', 'debug');
adapter.log('导入完成', 'info');
```

### 3. 进度反馈

```javascript
adapter.on('progress', (progress) => {
  console.log(`进度: ${progress.percent}%`);
  console.log(`当前: ${progress.current}`);
});
```

### 4. 备份机制

```javascript
// 在修改前创建备份
await adapter.createBackup();
try {
  await adapter.import(soulPath);
} catch (error) {
  // 出错时恢复备份
  await adapter.restoreBackup();
}
```

---

## 扩展指南

### 添加新平台适配器

1. **创建适配器目录**:
   ```bash
   mkdir adapters/new-platform
   ```

2. **实现适配器类**:
   ```javascript
   class NewPlatformAdapter extends BaseAdapter {
     // 实现核心方法
   }
   ```

3. **编写测试**:
   ```javascript
   describe('NewPlatformAdapter', () => {
     // 测试用例
   });
   ```

4. **添加文档**:
   ```markdown
   # New Platform 适配器
   ## 使用说明
   ## 配置选项
   ## 注意事项
   ```

5. **更新主文档**:
   - 在 `soul.json` 中添加平台支持
   - 更新兼容性列表

---

## 常见问题

### Q: 如何处理平台特有功能？

A: 在适配器中添加平台特定的配置字段，保持核心兼容。

### Q: 如何保证数据完整性？

A: 使用校验和验证、备份机制、事务处理。

### Q: 如何处理版本升级？

A: 提供迁移脚本、版本转换工具、向后兼容。

### Q: 如何优化性能？

A: 使用增量同步、异步处理、缓存机制。

---

## 贡献指南

1. **Fork 项目**
2. **创建适配器分支**
3. **实现适配器**
4. **编写测试**
5. **提交 PR**

---

## 资源链接

- [AI SOUL 标准](../soul.json)
- [Claude Code 文档](https://code.anthropic.com/docs)
- [OpenClaw 文档](https://docs.openclaw.ai)
- [适配器示例](./claude-code/)

---

**最后更新**: 2026-03-08
**版本**: 1.0.0
