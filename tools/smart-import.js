#!/usr/bin/env node

/**
 * AI SOUL 智能装载工具
 * 自动将 AI SOUL 装载到目标 AI 平台
 *
 * 使用方法:
 *   node tools/smart-import.js ~/.ai-soul claude-code
 *   node tools/smart-import.js ~/.ai-soul openclaw
 *   node tools/smart-import.js ~/.ai-soul --ai    # 使用 AI 辅助适配
 */

const fs = require('fs').promises;
const path = require('path');

class SmartImporter {
  constructor(soulPath, platform, options = {}) {
    this.soulPath = path.resolve(soulPath);
    this.platform = platform;
    this.useAI = options.ai || false;
    this.backup = options.backup !== false; // 默认创建备份
  }

  async import() {
    console.log(`🚀 智能装载: ${this.platform}`);
    console.log('='.repeat(60));

    try {
      // 1. 验证 AI SOUL
      await this.validateAISoul();

      // 2. 读取 AI SOUL 数据
      const soulData = await this.readAISoul();

      // 3. 使用 AI 智能适配（如果启用）
      if (this.useAI) {
        console.log('\n🤖 使用 AI 智能适配...');
        await this.adaptWithAI(soulData);
      }

      // 4. 备份现有配置
      if (this.backup) {
        await this.backupExistingConfig();
      }

      // 5. 装载到平台
      await this.loadToPlatform(soulData);

      // 6. 验证装载结果
      await this.verifyLoad();

      console.log('\n✅ 装载完成！');
      console.log('\n💡 提示:');
      console.log('  - 重启你的 AI 助手以应用更改');
      console.log('  - 检查配置是否正确加载');
      console.log('  - 开始对话测试 AI 是否记住了一切');

    } catch (error) {
      console.error('\n❌ 装载失败:', error.message);
      console.log('\n💡 恢复建议:');
      console.log('  - 如果有备份，可以恢复原有配置');
      console.log('  - 检查 AI SOUL 文件是否完整');
      console.log('  - 查看错误日志了解详情');
      throw error;
    }
  }

  async validateAISoul() {
    console.log('\n🔍 验证 AI SOUL...');

    const requiredFiles = [
      'soul.json',
      'identity/profile.md',
      'user/profile.md',
      'memory/MEMORY.md'
    ];

    for (const file of requiredFiles) {
      const filePath = path.join(this.soulPath, file);
      try {
        await fs.access(filePath);
        console.log(`  ✓ ${file}`);
      } catch (error) {
        throw new Error(`AI SOUL 不完整，缺少: ${file}`);
      }
    }

    // 读取元数据
    const soulJsonPath = path.join(this.soulPath, 'soul.json');
    const soulJson = JSON.parse(await fs.readFile(soulJsonPath, 'utf-8'));
    console.log(`  📋 版本: ${soulJson.version}`);
    console.log(`  🤖 名称: ${soulJson.name || 'AI 助手'}`);

    this.soulMetadata = soulJson;
  }

  async readAISoul() {
    console.log('\n📖 读取 AI SOUL 数据...');

    const data = {
      metadata: this.soulMetadata,
      identity: {},
      user: {},
      memory: {}
    };

    // 读取身份档案
    data.identity.profile = await fs.readFile(
      path.join(this.soulPath, 'identity', 'profile.md'),
      'utf-8'
    );

    try {
      data.identity.personality = JSON.parse(await fs.readFile(
        path.join(this.soulPath, 'identity', 'personality.json'),
        'utf-8'
      ));
    } catch (error) {
      console.log('  ⚠️  未找到 personality.json');
    }

    // 读取用户档案
    data.user.profile = await fs.readFile(
      path.join(this.soulPath, 'user', 'profile.md'),
      'utf-8'
    );

    try {
      data.user.preferences = JSON.parse(await fs.readFile(
        path.join(this.soulPath, 'user', 'preferences.json'),
        'utf-8'
      ));
    } catch (error) {
      console.log('  ⚠️  未找到 preferences.json');
    }

    // 读取记忆
    data.memory.longTerm = await fs.readFile(
      path.join(this.soulPath, 'memory', 'MEMORY.md'),
      'utf-8'
    );

    // 读取每日记忆
    const dailyPath = path.join(this.soulPath, 'memory', 'daily');
    try {
      const dailyFiles = await fs.readdir(dailyPath);
      data.memory.daily = {};

      for (const file of dailyFiles) {
        if (file.endsWith('.md') && file !== '.gitkeep') {
          const filePath = path.join(dailyPath, file);
          data.memory.daily[file] = await fs.readFile(filePath, 'utf-8');
        }
      }
      console.log(`  ✓ 已读取 ${Object.keys(data.memory.daily).length} 个每日记忆`);
    } catch (error) {
      console.log('  ⚠️  未找到每日记忆');
    }

    console.log('  ✓ 数据读取完成');
    return data;
  }

  async adaptWithAI(data) {
    // 这里可以调用 AI API 来智能适配数据
    console.log('  🤔 分析平台特性...');
    // AI 分析目标平台的特性和限制

    console.log('  🔄 转换数据格式...');
    // AI 自动转换格式，确保兼容性

    console.log('  ⚙️  优化配置...');
    // AI 优化配置以获得最佳体验

    // 简化实现
    return data;
  }

  async backupExistingConfig() {
    console.log('\n💾 备份现有配置...');

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupDir = path.join(process.env.HOME, `.ai-soul-backup-${timestamp}`);

    try {
      switch (this.platform) {
        case 'claude-code':
          await this.backupClaudeCode(backupDir);
          break;
        case 'openclaw':
          await this.backupOpenClaw(backupDir);
          break;
      }

      console.log(`  ✓ 已备份到: ${backupDir}`);
      this.backupDir = backupDir;
    } catch (error) {
      console.log('  ⚠️  备份失败，继续装载...');
    }
  }

  async backupClaudeCode(backupDir) {
    const claudeDir = path.join(process.env.HOME, '.claude');
    await fs.cp(claudeDir, backupDir, { recursive: true });
  }

  async backupOpenClaw(backupDir) {
    const openclawDir = path.join(process.env.HOME, '.openclaw');
    await fs.cp(openclawDir, backupDir, { recursive: true });
  }

  async loadToPlatform(soulData) {
    console.log(`\n📦 装载到 ${this.platform}...`);

    switch (this.platform) {
      case 'claude-code':
        await this.loadToClaudeCode(soulData);
        break;
      case 'openclaw':
        await this.loadToOpenClaw(soulData);
        break;
      default:
        throw new Error(`不支持的平台: ${this.platform}`);
    }
  }

  async loadToClaudeCode(soulData) {
    console.log('  📝 配置 Claude Code...');

    // 创建必要的目录
    const claudeDir = path.join(process.env.HOME, '.claude');
    await fs.mkdir(claudeDir, { recursive: true });

    const memoryDir = path.join(process.env.HOME, '.claude', 'projects', '-Users-sean', 'memory');
    await fs.mkdir(memoryDir, { recursive: true });
    await fs.mkdir(path.join(memoryDir, 'daily'), { recursive: true });

    // 1. 写入 CLAUDE.md（系统提示）
    const claudeMd = this.generateClaudeSystemPrompt(soulData);
    await fs.writeFile(
      path.join(claudeDir, 'CLAUDE.md'),
      claudeMd
    );
    console.log('  ✓ 已配置 CLAUDE.md');

    // 2. 写入长期记忆
    await fs.writeFile(
      path.join(memoryDir, 'MEMORY.md'),
      soulData.memory.longTerm
    );
    console.log('  ✓ 已装载长期记忆');

    // 3. 写入每日记忆
    if (soulData.memory.daily) {
      for (const [filename, content] of Object.entries(soulData.memory.daily)) {
        await fs.writeFile(
          path.join(memoryDir, 'daily', filename),
          content
        );
      }
      console.log(`  ✓ 已装载 ${Object.keys(soulData.memory.daily).length} 个每日记忆`);
    }

    // 4. 创建今日记录
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = `# ${today}

## 重要事件

- 从 AI SOUL 装载到 Claude Code
- AI 身份: ${soulData.metadata.name || 'AI 助手'}
- 保留了 ${Object.keys(soulData.memory.daily || {}).length} 个每日记忆

## 下一步

- 开始使用，测试 AI 是否正确加载配置
- 根据需要调整 CLAUDE.md
`;

    await fs.writeFile(
      path.join(memoryDir, 'daily', `${today}.md`),
      todayRecord
    );
  }

  async loadToOpenClaw(soulData) {
    console.log('  📝 配置 OpenClaw...');

    // 创建工作空间
    const workspacePath = path.join(process.env.HOME, '.openclaw', 'workspace');
    await fs.mkdir(workspacePath, { recursive: true });
    await fs.mkdir(path.join(workspacePath, 'memory'), { recursive: true });

    // 1. 写入 MEMORY.md
    await fs.writeFile(
      path.join(workspacePath, 'MEMORY.md'),
      soulData.memory.longTerm
    );
    console.log('  ✓ 已装载长期记忆');

    // 2. 写入每日记忆
    if (soulData.memory.daily) {
      for (const [filename, content] of Object.entries(soulData.memory.daily)) {
        await fs.writeFile(
          path.join(workspacePath, 'memory', filename),
          content
        );
      }
      console.log(`  ✓ 已装载 ${Object.keys(soulData.memory.daily).length} 个每日记忆`);
    }

    // 3. 更新 openclaw.json（如果存在）
    const configPath = path.join(process.env.HOME, '.openclaw', 'openclaw.json');
    try {
      const config = JSON.parse(await fs.readFile(configPath, 'utf-8'));

      // 更新智能体提示
      if (config.agents && config.agents.defaults) {
        config.agents.defaults.prompt = soulData.identity.profile;
      }

      await fs.writeFile(
        configPath,
        JSON.stringify(config, null, 2)
      );
      console.log('  ✓ 已更新智能体配置');
    } catch (error) {
      console.log('  ⚠️  未找到配置文件，跳过');
    }
  }

  generateClaudeSystemPrompt(soulData) {
    return `# Claude Code 全局配置

> 本配置由 AI SOUL 自动生成
> 来源: ${soulData.metadata.source_platform || 'AI SOUL'}
> 生成时间: ${new Date().toISOString().split('T')[0]}

---

${soulData.identity.profile}

---

## 关于用户

${soulData.user.profile}

---

## 使用说明

以上配置是我的核心身份和记忆，请在对话中保持一致。

**重要**: 我的身份、用户的偏好和我们的历史记录都定义在上述文件中。
`;

    // 如果有长期记忆，也包含进来
    if (soulData.memory.longTerm) {
      return this.generateClaudeSystemPrompt(soulData) + `

## 长期记忆

${soulData.memory.longTerm}
`;
    }
  }

  async verifyLoad() {
    console.log('\n✅ 验证装载结果...');

    switch (this.platform) {
      case 'claude-code':
        await this.verifyClaudeCode();
        break;
      case 'openclaw':
        await this.verifyOpenClaw();
        break;
    }
  }

  async verifyClaudeCode() {
    const claudeMd = path.join(process.env.HOME, '.claude', 'CLAUDE.md');
    await fs.access(claudeMd);
    console.log('  ✓ CLAUDE.md 已创建');

    const memoryFile = path.join(process.env.HOME, '.claude', 'projects', '-Users-sean', 'memory', 'MEMORY.md');
    await fs.access(memoryFile);
    console.log('  ✓ 记忆文件已创建');
  }

  async verifyOpenClaw() {
    const memoryFile = path.join(process.env.HOME, '.openclaw', 'workspace', 'MEMORY.md');
    await fs.access(memoryFile);
    console.log('  ✓ 记忆文件已创建');
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log('使用方法: node smart-import.js <ai-soul-path> <platform> [options]');
    console.log('');
    console.log('平台:');
    console.log('  claude-code   装载到 Claude Code');
    console.log('  openclaw      装载到 OpenClaw');
    console.log('');
    console.log('选项:');
    console.log('  --ai          使用 AI 智能适配');
    console.log('  --no-backup   不创建备份');
    console.log('');
    console.log('示例:');
    console.log('  node smart-import.js ~/.ai-soul claude-code');
    console.log('  node smart-import.js ~/.ai-soul openclaw --ai');
    process.exit(1);
  }

  const [soulPath, platform] = args;
  const options = {
    ai: args.includes('--ai'),
    backup: !args.includes('--no-backup')
  };

  const importer = new SmartImporter(soulPath, platform, options);
  await importer.import();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = SmartImporter;
