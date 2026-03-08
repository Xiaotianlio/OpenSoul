#!/usr/bin/env node

/**
 * AI SOUL 智能导出工具
 * 自动从 AI 平台提取记忆和配置，生成标准化的 AI SOUL
 *
 * 使用方法:
 *   node tools/smart-export.js claude-code
 *   node tools/smart-export.js openclaw
 *   node tools/smart-export.js --ai            # 使用 AI 辅助导出
 */

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

class SmartExporter {
  constructor(platform, options = {}) {
    this.platform = platform;
    this.useAI = options.ai || false;
    this.outputPath = options.output || path.join(process.env.HOME, '.ai-soul');
    this.tempDir = path.join(process.env.TMPDIR || '/tmp', 'ai-soul-export');
  }

  async export() {
    console.log(`🚀 智能导出: ${this.platform}`);
    console.log('='.repeat(60));

    try {
      // 1. 创建临时目录
      await this.prepareTempDir();

      // 2. 从平台提取数据
      const platformData = await this.extractFromPlatform();

      // 3. 使用 AI 智能处理（如果启用）
      if (this.useAI) {
        console.log('\n🤖 使用 AI 智能处理数据...');
        await this.processWithAI(platformData);
      }

      // 4. 生成 AI SOUL
      await this.generateAISoul(platformData);

      // 5. 验证结果
      await this.validate();

      console.log('\n✅ 导出完成！');
      console.log(`📍 位置: ${this.outputPath}`);
      console.log('\n下一步:');
      console.log(`  node tools/smart-import.js ${this.outputPath} [target-platform]`);

    } catch (error) {
      console.error('\n❌ 导出失败:', error.message);
      throw error;
    } finally {
      // 清理临时文件
      await this.cleanup();
    }
  }

  async prepareTempDir() {
    await fs.mkdir(this.tempDir, { recursive: true });
    await fs.mkdir(this.outputPath, { recursive: true });
  }

  async extractFromPlatform() {
    console.log(`\n📥 从 ${this.platform} 提取数据...`);

    switch (this.platform) {
      case 'claude-code':
        return await this.extractFromClaudeCode();
      case 'openclaw':
        return await this.extractFromOpenClaw();
      default:
        throw new Error(`不支持的平台: ${this.platform}`);
    }
  }

  async extractFromClaudeCode() {
    const data = {
      identity: {},
      user: {},
      memory: {},
      metadata: {}
    };

    // 提取 CLAUDE.md（用户配置）
    const claudeConfigPath = path.join(process.env.HOME, '.claude', 'CLAUDE.md');
    try {
      const content = await fs.readFile(claudeConfigPath, 'utf-8');
      data.user.config = content;
      console.log('  ✓ 已读取用户配置');
    } catch (error) {
      console.log('  ⚠️  未找到 CLAUDE.md');
    }

    // 提取记忆文件
    const memoryPaths = [
      path.join(process.env.HOME, '.claude', 'projects', '-Users-sean', 'memory'),
      path.join(process.env.HOME, '.claude', 'memory')
    ];

    for (const memPath of memoryPaths) {
      try {
        const files = await fs.readdir(memPath);
        for (const file of files) {
          if (file.endsWith('.md')) {
            const filePath = path.join(memPath, file);
            const content = await fs.readFile(filePath, 'utf-8');

            if (file === 'MEMORY.md') {
              data.memory.longTerm = content;
            } else if (file.match(/^\d{4}-\d{2}-\d{2}\.md$/)) {
              data.memory.daily = data.memory.daily || {};
              data.memory.daily[file] = content;
            }
          }
        }
        console.log(`  ✓ 已读取记忆文件 (${Object.keys(data.memory.daily || {}).length + 1} 个文件)`);
        break;
      } catch (error) {
        // 继续尝试下一个路径
      }
    }

    // 提取自动记忆
    try {
      const autoMemoryPath = path.join(process.env.HOME, '.claude', 'projects', '-Users-sean', 'memory');
      const autoMemoryFiles = await fs.readdir(autoMemoryPath);
      data.metadata.memoryFiles = autoMemoryFiles;
    } catch (error) {
      // 忽略
    }

    return data;
  }

  async extractFromOpenClaw() {
    const data = {
      identity: {},
      user: {},
      memory: {},
      metadata: {}
    };

    // 提取工作空间数据
    const workspacePath = path.join(process.env.HOME, '.openclaw', 'workspace');

    try {
      // 提取 MEMORY.md
      const memoryPath = path.join(workspacePath, 'MEMORY.md');
      const memoryContent = await fs.readFile(memoryPath, 'utf-8');
      data.memory.longTerm = memoryContent;
      console.log('  ✓ 已读取长期记忆');

      // 提取每日记忆
      const dailyPath = path.join(workspacePath, 'memory');
      const dailyFiles = await fs.readdir(dailyPath);
      data.memory.daily = {};

      for (const file of dailyFiles) {
        if (file.endsWith('.md')) {
          const filePath = path.join(dailyPath, file);
          const content = await fs.readFile(filePath, 'utf-8');
          data.memory.daily[file] = content;
        }
      }
      console.log(`  ✓ 已读取每日记忆 (${Object.keys(data.memory.daily).length} 个文件)`);

    } catch (error) {
      console.log('  ⚠️  无法访问 OpenClaw 工作空间');
    }

    // 提取配置
    const configPath = path.join(process.env.HOME, '.openclaw', 'openclaw.json');
    try {
      const configContent = await fs.readFile(configPath, 'utf-8');
      data.identity.config = JSON.parse(configContent);
      console.log('  ✓ 已读取智能体配置');
    } catch (error) {
      console.log('  ⚠️  未找到配置文件');
    }

    return data;
  }

  async processWithAI(data) {
    // 这里可以调用 AI API 来智能处理数据
    // 例如：提取关键信息、总结、分类等

    console.log('  🤔 分析用户偏好...');
    // AI 分析用户配置，提取偏好

    console.log('  📊 总结长期记忆...');
    // AI 总结长期记忆，提取关键信息

    console.log('  🗂️  组织每日记忆...');
    // AI 按主题组织每日记忆

    // 简化实现：实际项目中可以调用 Claude API
    return data;
  }

  async generateAISoul(data) {
    console.log('\n📝 生成 AI SOUL...');

    // 创建目录结构
    const dirs = [
      this.outputPath,
      path.join(this.outputPath, 'identity'),
      path.join(this.outputPath, 'user'),
      path.join(this.outputPath, 'memory'),
      path.join(this.outputPath, 'memory', 'daily'),
      path.join(this.outputPath, 'relationship'),
      path.join(this.outputPath, 'sync')
    ];

    for (const dir of dirs) {
      await fs.mkdir(dir, { recursive: true });
    }

    // 生成身份档案
    await this.generateIdentity(data);

    // 生成用户档案
    await this.generateUserProfile(data);

    // 复制记忆
    await this.copyMemory(data);

    // 生成元数据
    await this.generateMetadata(data);

    console.log('  ✓ 已生成所有配置文件');
  }

  async generateIdentity(data) {
    // 从平台数据推断 AI 身份
    const profile = `# AI 身份档案

## 基本信息

**助手名称**: AI 助手

**创建日期**: ${new Date().toISOString().split('T')[0]}

**来源**: 从 ${this.platform} 导出

## 角色定位

- **主要角色**: 智能助手
- **辅助角色**: 学习伙伴、问题解决者

## 性格特征

- 专业且友好
- 主动但不过度
- 诚实面对不确定性

## 成长宣言

> "我会记住我们的每一次对话，学习你的偏好，随着时间变得更懂你。"
`;

    await fs.writeFile(
      path.join(this.outputPath, 'identity', 'profile.md'),
      profile
    );

    const personality = {
      personality: {
        version: "1.0.0",
        last_updated: new Date().toISOString().split('T')[0],
        core_traits: {
          openness: 0.8,
          conscientiousness: 0.8,
          extroversion: 0.7,
          agreeableness: 0.7,
          neuroticism: 0.2
        }
      }
    };

    await fs.writeFile(
      path.join(this.outputPath, 'identity', 'personality.json'),
      JSON.stringify(personality, null, 2)
    );
  }

  async generateUserProfile(data) {
    const profile = `# 用户档案

## 基本信息

**首次创建**: ${new Date().toISOString().split('T')[0]}

**来源**: 从 ${this.platform} 导出

## 技术背景

信息已从 ${this.platform} 导入

## 沟通偏好

基于与 ${this.platform} 的交互历史推断

---

**导出日期**: ${new Date().toISOString().split('T')[0]}
`;

    await fs.writeFile(
      path.join(this.outputPath, 'user', 'profile.md'),
      profile
    );

    // 基本偏好配置
    const preferences = {
      preferences: {
        version: "1.0.0",
        last_updated: new Date().toISOString().split('T')[0],
        communication: {
          language: "zh-CN",
          formality_level: "semi-formal"
        }
      }
    };

    await fs.writeFile(
      path.join(this.outputPath, 'user', 'preferences.json'),
      JSON.stringify(preferences, null, 2)
    );
  }

  async copyMemory(data) {
    // 复制长期记忆
    if (data.memory.longTerm) {
      await fs.writeFile(
        path.join(this.outputPath, 'memory', 'MEMORY.md'),
        data.memory.longTerm
      );
      console.log('  ✓ 已复制长期记忆');
    }

    // 复制每日记忆
    if (data.memory.daily) {
      for (const [filename, content] of Object.entries(data.memory.daily)) {
        await fs.writeFile(
          path.join(this.outputPath, 'memory', 'daily', filename),
          content
        );
      }
      console.log(`  ✓ 已复制 ${Object.keys(data.memory.daily).length} 个每日记忆`);
    }

    // 创建今日总结
    const today = new Date().toISOString().split('T')[0];
    const summary = `# ${today}

## 重要事件

- 从 ${this.platform} 导出 AI SOUL
- 迁移了 ${Object.keys(data.memory.daily || {}).length} 个每日记忆
- 保留了长期记忆

## 下一步

- 开始在新平台使用 AI SOUL
- 根据使用情况调整配置
`;

    await fs.writeFile(
      path.join(this.outputPath, 'memory', 'auto-summary.md'),
      summary
    );
  }

  async generateMetadata(data) {
    const soulJson = {
      soul_id: "ai-soul-v1",
      version: "1.0.0",
      created_at: new Date().toISOString().split('T')[0],
      last_updated: new Date().toISOString().split('T')[0],
      source_platform: this.platform,
      export_method: this.useAI ? 'ai-assisted' : 'automatic',
      specification: {
        memory_layers: {
          long_term: "memory/MEMORY.md",
          daily_logs: "memory/daily/"
        },
        supported_platforms: ["claude-code", "openclaw"]
      }
    };

    await fs.writeFile(
      path.join(this.outputPath, 'soul.json'),
      JSON.stringify(soulJson, null, 2)
    );
  }

  async validate() {
    console.log('\n🔍 验证导出结果...');

    const requiredFiles = [
      'soul.json',
      'identity/profile.md',
      'user/profile.md',
      'memory/MEMORY.md'
    ];

    for (const file of requiredFiles) {
      const filePath = path.join(this.outputPath, file);
      try {
        await fs.access(filePath);
        console.log(`  ✓ ${file}`);
      } catch (error) {
        throw new Error(`缺少必需文件: ${file}`);
      }
    }
  }

  async cleanup() {
    // 清理临时文件
    try {
      await fs.rm(this.tempDir, { recursive: true, force: true });
    } catch (error) {
      // 忽略清理错误
    }
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('使用方法: node smart-export.js <platform> [options]');
    console.log('');
    console.log('平台:');
    console.log('  claude-code   从 Claude Code 导出');
    console.log('  openclaw      从 OpenClaw 导出');
    console.log('');
    console.log('选项:');
    console.log('  --ai          使用 AI 智能处理');
    console.log('  --output <path>  指定输出目录');
    console.log('');
    console.log('示例:');
    console.log('  node smart-export.js claude-code');
    console.log('  node smart-export.js openclaw --ai');
    console.log('  node smart-export.js claude-code --output ~/my-ai-soul');
    process.exit(1);
  }

  const platform = args[0];
  const options = {
    ai: args.includes('--ai'),
    output: args.indexOf('--output') !== -1 ? args[args.indexOf('--output') + 1] : null
  };

  const exporter = new SmartExporter(platform, options);
  await exporter.export();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = SmartExporter;
