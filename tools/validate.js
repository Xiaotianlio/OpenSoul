#!/usr/bin/env node

/**
 * AI SOUL 验证工具
 * 验证 AI SOUL 文件的完整性和格式正确性
 */

const fs = require('fs').promises;
const path = require('path');

class SoulValidator {
  constructor(soulPath) {
    this.soulPath = soulPath;
    this.errors = [];
    this.warnings = [];
  }

  async validate() {
    console.log('🔍 开始验证 AI SOUL...');

    // 验证目录结构
    await this.validateStructure();

    // 验证必需文件
    await this.validateRequiredFiles();

    // 验证 JSON 格式
    await this.validateJsonFiles();

    // 验证 Markdown 文件
    await this.validateMarkdownFiles();

    // 生成报告
    this.generateReport();
  }

  async validateStructure() {
    console.log('📁 验证目录结构...');

    const requiredDirs = [
      'identity',
      'user',
      'memory',
      'relationship',
      'sync',
      'adapters'
    ];

    for (const dir of requiredDirs) {
      const dirPath = path.join(this.soulPath, dir);
      try {
        const stats = await fs.stat(dirPath);
        if (!stats.isDirectory()) {
          this.errors.push(`${dir} 不是目录`);
        }
      } catch (error) {
        this.errors.push(`缺少必需的目录: ${dir}`);
      }
    }
  }

  async validateRequiredFiles() {
    console.log('📄 验证必需文件...');

    const requiredFiles = [
      'soul.json',
      'identity/profile.md',
      'identity/personality.json',
      'identity/capabilities.json',
      'user/profile.md',
      'user/preferences.json',
      'memory/MEMORY.md',
      'memory/auto-summary.md',
      'relationship/history.md',
      'sync/state.json',
      'adapters/README.md'
    ];

    for (const file of requiredFiles) {
      const filePath = path.join(this.soulPath, file);
      try {
        await fs.access(filePath);
      } catch (error) {
        this.errors.push(`缺少必需的文件: ${file}`);
      }
    }
  }

  async validateJsonFiles() {
    console.log('📋 验证 JSON 文件...');

    const jsonFiles = [
      'soul.json',
      'identity/personality.json',
      'identity/capabilities.json',
      'user/preferences.json',
      'sync/state.json'
    ];

    for (const file of jsonFiles) {
      const filePath = path.join(this.soulPath, file);
      try {
        const content = await fs.readFile(filePath, 'utf-8');
        JSON.parse(content);
      } catch (error) {
        this.errors.push(`JSON 格式错误: ${file} - ${error.message}`);
      }
    }
  }

  async validateMarkdownFiles() {
    console.log('📝 验证 Markdown 文件...');

    const mdFiles = [
      'identity/profile.md',
      'user/profile.md',
      'memory/MEMORY.md',
      'memory/auto-summary.md',
      'relationship/history.md',
      'README.md'
    ];

    for (const file of mdFiles) {
      const filePath = path.join(this.soulPath, file);
      try {
        const content = await fs.readFile(filePath, 'utf-8');
        if (content.trim().length === 0) {
          this.warnings.push(`文件为空: ${file}`);
        }
      } catch (error) {
        this.errors.push(`无法读取 Markdown 文件: ${file}`);
      }
    }
  }

  generateReport() {
    console.log('');
    console.log('📊 验证报告');
    console.log('='.repeat(50));

    if (this.errors.length === 0 && this.warnings.length === 0) {
      console.log('✅ 所有检查通过！AI SOUL 格式正确。');
      return;
    }

    if (this.errors.length > 0) {
      console.log('');
      console.log('❌ 错误:');
      this.errors.forEach(error => {
        console.log(`  - ${error}`);
      });
    }

    if (this.warnings.length > 0) {
      console.log('');
      console.log('⚠️  警告:');
      this.warnings.forEach(warning => {
        console.log(`  - ${warning}`);
      });
    }

    console.log('');
    if (this.errors.length > 0) {
      console.log(`❌ 验证失败: 发现 ${this.errors.length} 个错误`);
      process.exit(1);
    } else {
      console.log(`✅ 验证通过: 发现 ${this.warnings.length} 个警告`);
    }
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 1) {
    console.log('使用方法: node validate.js <ai-soul-path>');
    console.log('');
    console.log('参数:');
    console.log('  ai-soul-path  AI SOUL 目录路径');
    process.exit(1);
  }

  const [soulPath] = args;

  const validator = new SoulValidator(soulPath);
  await validator.validate();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = SoulValidator;
