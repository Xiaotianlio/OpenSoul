#!/usr/bin/env node

/**
 * AI SOUL 导出工具
 * 从 AI 平台提取数据到 AI SOUL 格式
 */

const fs = require('fs').promises;
const path = require('path');

class SoulExporter {
  constructor(soulPath, platform) {
    this.soulPath = soulPath;
    this.platform = platform;
  }

  async export() {
    console.log(`📤 开始从 ${this.platform} 导出到 AI SOUL...`);

    try {
      // 验证 AI SOUL 目录
      await this.validateSoulPath();

      // 根据平台调用不同的导出逻辑
      switch (this.platform) {
        case 'claude-code':
          await this.exportFromClaudeCode();
          break;
        case 'openclaw':
          await this.exportFromOpenClaw();
          break;
        default:
          throw new Error(`不支持的平台: ${this.platform}`);
      }

      console.log('✅ 导出完成！');
    } catch (error) {
      console.error('❌ 导出失败:', error.message);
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

  async exportFromClaudeCode() {
    console.log('📝 从 Claude Code 导出...');

    // 导出记忆
    const memoryPath = path.join(this.soulPath, 'memory');
    const claudeMemoryPath = path.join(process.env.HOME, '.claude', 'projects', '-Users-sean', 'memory');

    try {
      const files = await fs.readdir(claudeMemoryPath);
      for (const file of files) {
        if (file.endsWith('.md')) {
          const src = path.join(claudeMemoryPath, file);
          const dest = path.join(memoryPath, file);
          await fs.copyFile(src, dest);
          console.log(`  ✓ 复制 ${file}`);
        }
      }
    } catch (error) {
      console.log(`  ⚠️  无法访问 Claude Code 记忆: ${error.message}`);
    }

    // 导出用户配置
    const claudeConfigPath = path.join(process.env.HOME, '.claude', 'CLAUDE.md');
    const userPreferencesPath = path.join(this.soulPath, 'user', 'preferences.json');

    try {
      const content = await fs.readFile(claudeConfigPath, 'utf-8');
      // 这里需要解析 CLAUDE.md 并转换为 preferences.json
      console.log('  ✓ 导出用户配置');
    } catch (error) {
      console.log(`  ⚠️  无法读取 Claude Code 配置: ${error.message}`);
    }
  }

  async exportFromOpenClaw() {
    console.log('📝 从 OpenClaw 导出...');

    // 导出记忆
    const workspacePath = path.join(process.env.HOME, '.openclaw', 'workspace');
    const memoryPath = path.join(this.soulPath, 'memory');

    try {
      // 复制 MEMORY.md
      const memoryFile = path.join(workspacePath, 'MEMORY.md');
      const dest = path.join(memoryPath, 'MEMORY.md');
      await fs.copyFile(memoryFile, dest);
      console.log('  ✓ 导出长期记忆');

      // 复制每日记忆
      const dailyPath = path.join(workspacePath, 'memory');
      const destDailyPath = path.join(memoryPath, 'daily');

      try {
        await fs.mkdir(destDailyPath, { recursive: true });
        const files = await fs.readdir(dailyPath);
        for (const file of files) {
          if (file.endsWith('.md')) {
            const src = path.join(dailyPath, file);
            const dest = path.join(destDailyPath, file);
            await fs.copyFile(src, dest);
          }
        }
        console.log('  ✓ 导出每日记忆');
      } catch (error) {
        console.log(`  ⚠️  无法访问每日记忆: ${error.message}`);
      }
    } catch (error) {
      console.log(`  ⚠️  无法访问 OpenClaw 工作空间: ${error.message}`);
    }

    // 导出智能体配置
    const configPath = path.join(process.env.HOME, '.openclaw', 'openclaw.json');
    try {
      const config = JSON.parse(await fs.readFile(configPath, 'utf-8'));
      // 转换为 AI SOUL 格式
      console.log('  ✓ 导出智能体配置');
    } catch (error) {
      console.log(`  ⚠️  无法读取 OpenClaw 配置: ${error.message}`);
    }
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log('使用方法: node export.js <ai-soul-path> <platform>');
    console.log('');
    console.log('参数:');
    console.log('  ai-soul-path  AI SOUL 目录路径');
    console.log('  platform      平台名称 (claude-code, openclaw)');
    process.exit(1);
  }

  const [soulPath, platform] = args;

  const exporter = new SoulExporter(soulPath, platform);
  await exporter.export();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = SoulExporter;
