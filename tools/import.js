#!/usr/bin/env node

/**
 * AI SOUL 导入工具
 * 将 AI SOUL 数据导入到 AI 平台
 */

const fs = require('fs').promises;
const path = require('path');

class SoulImporter {
  constructor(soulPath, platform) {
    this.soulPath = soulPath;
    this.platform = platform;
  }

  async import() {
    console.log(`📥 开始导入 AI SOUL 到 ${this.platform}...`);

    try {
      // 验证 AI SOUL 目录
      await this.validateSoulPath();

      // 根据平台调用不同的导入逻辑
      switch (this.platform) {
        case 'claude-code':
          await this.importToClaudeCode();
          break;
        case 'openclaw':
          await this.importToOpenClaw();
          break;
        default:
          throw new Error(`不支持的平台: ${this.platform}`);
      }

      console.log('✅ 导入完成！');
      console.log('');
      console.log('💡 提示: 重启你的 AI 助手以应用更改');
    } catch (error) {
      console.error('❌ 导入失败:', error.message);
      throw error;
    }
  }

  async validateSoulPath() {
    try {
      const stats = await fs.stat(this.soulPath);
      if (!stats.isDirectory()) {
        throw new Error('AI SOUL 路径不是目录');
      }

      // 检查必需的文件
      const soulJson = path.join(this.soulPath, 'soul.json');
      await fs.access(soulJson);
    } catch (error) {
      throw new Error(`无效的 AI SOUL 路径: ${error.message}`);
    }
  }

  async importToClaudeCode() {
    console.log('📝 导入到 Claude Code...');

    // 创建 Claude Code 配置目录
    const claudeDir = path.join(process.env.HOME, '.claude');
    await fs.mkdir(claudeDir, { recursive: true });

    // 导入身份档案到 CLAUDE.md
    const profilePath = path.join(this.soulPath, 'identity', 'profile.md');
    const claudeMd = path.join(claudeDir, 'CLAUDE.md');

    try {
      const profile = await fs.readFile(profilePath, 'utf-8');
      const systemPrompt = this.generateSystemPrompt(profile);
      await fs.writeFile(claudeMd, systemPrompt);
      console.log('  ✓ 导入身份档案到 CLAUDE.md');
    } catch (error) {
      console.log(`  ⚠️  无法读取身份档案: ${error.message}`);
    }

    // 导入记忆
    const memoryPath = path.join(this.soulPath, 'memory');
    const claudeMemoryPath = path.join(process.env.HOME, '.claude', 'projects', '-Users-sean', 'memory');

    try {
      await fs.mkdir(claudeMemoryPath, { recursive: true });

      // 复制 MEMORY.md
      const memoryFile = path.join(memoryPath, 'MEMORY.md');
      const dest = path.join(claudeMemoryPath, 'MEMORY.md');
      await fs.copyFile(memoryFile, dest);
      console.log('  ✓ 导入长期记忆');

      // 复制每日记忆
      const dailyPath = path.join(memoryPath, 'daily');
      const destDailyPath = path.join(claudeMemoryPath, 'daily');
      await fs.mkdir(destDailyPath, { recursive: true });

      const files = await fs.readdir(dailyPath);
      for (const file of files) {
        if (file.endsWith('.md') && file !== '.gitkeep') {
          const src = path.join(dailyPath, file);
          const dest = path.join(destDailyPath, file);
          await fs.copyFile(src, dest);
        }
      }
      console.log('  ✓ 导入每日记忆');
    } catch (error) {
      console.log(`  ⚠️  无法导入记忆: ${error.message}`);
    }
  }

  async importToOpenClaw() {
    console.log('📝 导入到 OpenClaw...');

    // 创建 OpenClaw 工作空间
    const workspacePath = path.join(process.env.HOME, '.openclaw', 'workspace');
    await fs.mkdir(workspacePath, { recursive: true });

    // 导入记忆
    const memoryPath = path.join(this.soulPath, 'memory');

    // 复制 MEMORY.md
    const memoryFile = path.join(memoryPath, 'MEMORY.md');
    const dest = path.join(workspacePath, 'MEMORY.md');
    await fs.copyFile(memoryFile, dest);
    console.log('  ✓ 导入长期记忆');

    // 复制每日记忆
    const dailyPath = path.join(memoryPath, 'daily');
    const destDailyPath = path.join(workspacePath, 'memory');
    await fs.mkdir(destDailyPath, { recursive: true });

    try {
      const files = await fs.readdir(dailyPath);
      for (const file of files) {
        if (file.endsWith('.md') && file !== '.gitkeep') {
          const src = path.join(dailyPath, file);
          const dest = path.join(destDailyPath, file);
          await fs.copyFile(src, dest);
        }
      }
      console.log('  ✓ 导入每日记忆');
    } catch (error) {
      console.log(`  ⚠️  无法导入每日记忆: ${error.message}`);
    }

    // 导入智能体配置
    const personalityPath = path.join(this.soulPath, 'identity', 'personality.json');
    const configPath = path.join(process.env.HOME, '.openclaw', 'openclaw.json');

    try {
      const personality = JSON.parse(await fs.readFile(personalityPath, 'utf-8'));
      // 生成 OpenClaw 配置
      const config = this.generateOpenClawConfig(personality);
      await fs.writeFile(configPath, JSON.stringify(config, null, 2));
      console.log('  ✓ 导入智能体配置');
    } catch (error) {
      console.log(`  ⚠️  无法导入智能体配置: ${error.message}`);
    }
  }

  generateSystemPrompt(profile) {
    // 从 profile.md 生成系统提示
    return `# AI 助手身份

${profile}

---

**重要**: 以上身份定义是我的核心人设，请始终保持一致。`;
  }

  generateOpenClawConfig(personality) {
    // 从 personality.json 生成 OpenClaw 配置
    return {
      agents: {
        defaults: {
          prompt: "根据 AI SOUL 的身份档案进行响应",
          persona: personality
        }
      }
    };
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log('使用方法: node import.js <ai-soul-path> <platform>');
    console.log('');
    console.log('参数:');
    console.log('  ai-soul-path  AI SOUL 目录路径');
    console.log('  platform      平台名称 (claude-code, openclaw)');
    process.exit(1);
  }

  const [soulPath, platform] = args;

  const importer = new SoulImporter(soulPath, platform);
  await importer.import();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = SoulImporter;
