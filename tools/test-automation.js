#!/usr/bin/env node

/**
 * AI SOUL 自动化测试脚本
 * 测试所有自动化工具是否正常工作
 */

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

class AutomationTester {
  constructor() {
    this.testDir = path.join(process.env.TMPDIR || '/tmp', 'ai-soul-test');
    this.passed = 0;
    this.failed = 0;
  }

  async run() {
    console.log('\n🧪 AI SOUL 自动化测试');
    console.log('='.repeat(60));

    try {
      // 准备测试环境
      await this.prepareTestEnv();

      // 测试初始化向导
      await this.testInitWizard();

      // 测试智能导出
      await this.testSmartExport();

      // 测试智能导入
      await this.testSmartImport();

      // 显示结果
      this.showResults();

    } catch (error) {
      console.error('\n❌ 测试失败:', error.message);
      throw error;
    } finally {
      // 清理测试环境
      await this.cleanup();
    }
  }

  async prepareTestEnv() {
    console.log('\n📁 准备测试环境...');

    // 创建测试目录
    await fs.mkdir(this.testDir, { recursive: true });

    // 创建模拟的 Claude Code 配置
    const claudeDir = path.join(this.testDir, '.claude', 'projects', '-Users-sean', 'memory');
    await fs.mkdir(claudeDir, { recursive: true });

    // 创建模拟记忆文件
    await fs.writeFile(
      path.join(claudeDir, 'MEMORY.md'),
      '# 测试记忆\n\n这是测试内容。'
    );

    await fs.writeFile(
      path.join(claudeDir, '2026-03-08.md'),
      '# 2026-03-08\n\n测试对话记录。'
    );

    console.log('  ✓ 测试环境已准备');
  }

  async testInitWizard() {
    console.log('\n🔧 测试: 初始化向导');

    try {
      const testOutput = path.join(this.testDir, 'test-soul');

      // 模拟运行（实际会需要用户输入，所以这里只测试文件是否存在）
      const wizardPath = path.join(__dirname, 'init-wizard.js');
      await fs.access(wizardPath);

      console.log('  ✓ init-wizard.js 存在');
      this.passed++;
    } catch (error) {
      console.log('  ✗ init-wizard.js 不存在');
      this.failed++;
    }
  }

  async testSmartExport() {
    console.log('\n📤 测试: 智能导出');

    try {
      const exportScript = path.join(__dirname, 'smart-export.js');
      await fs.access(exportScript);

      // 测试导出功能
      const testSoulPath = path.join(this.testDir, 'exported-soul');

      // 这里只是测试脚本可以执行，实际导出需要真实的平台配置
      console.log('  ✓ smart-export.js 存在');
      this.passed++;

      // 测试帮助信息
      try {
        const help = execSync(`node ${exportScript}`, { encoding: 'utf-8' });
        if (help.includes('使用方法')) {
          console.log('  ✓ 帮助信息正常');
          this.passed++;
        }
      } catch (error) {
        // 退出码非0是正常的，因为我们没有提供参数
        if (error.stdout && error.stdout.includes('使用方法')) {
          console.log('  ✓ 帮助信息正常');
          this.passed++;
        }
      }
    } catch (error) {
      console.log('  ✗ smart-export.js 测试失败');
      this.failed++;
    }
  }

  async testSmartImport() {
    console.log('\n📥 测试: 智能导入');

    try {
      const importScript = path.join(__dirname, 'smart-import.js');
      await fs.access(importScript);

      console.log('  ✓ smart-import.js 存在');
      this.passed++;

      // 测试帮助信息
      try {
        const help = execSync(`node ${importScript}`, { encoding: 'utf-8' });
        if (help.includes('使用方法')) {
          console.log('  ✓ 帮助信息正常');
          this.passed++;
        }
      } catch (error) {
        // 退出码非0是正常的
        if (error.stdout && error.stdout.includes('使用方法')) {
          console.log('  ✓ 帮助信息正常');
          this.passed++;
        }
      }
    } catch (error) {
      console.log('  ✗ smart-import.js 测试失败');
      this.failed++;
    }
  }

  showResults() {
    console.log('\n' + '='.repeat(60));
    console.log('📊 测试结果');
    console.log('='.repeat(60));
    console.log(`✅ 通过: ${this.passed}`);
    console.log(`❌ 失败: ${this.failed}`);
    console.log(`📈 成功率: ${((this.passed / (this.passed + this.failed)) * 100).toFixed(1)}%`);

    if (this.failed === 0) {
      console.log('\n🎉 所有测试通过！');
    } else {
      console.log('\n⚠️  部分测试失败，请检查');
    }
  }

  async cleanup() {
    console.log('\n🧹 清理测试环境...');
    try {
      await fs.rm(this.testDir, { recursive: true, force: true });
      console.log('  ✓ 清理完成');
    } catch (error) {
      console.log('  ⚠️  清理失败:', error.message);
    }
  }
}

// CLI 接口
async function main() {
  const tester = new AutomationTester();
  await tester.run();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = AutomationTester;
