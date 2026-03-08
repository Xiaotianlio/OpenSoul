#!/usr/bin/env node

/**
 * OpenSoul v1.1 功能测试
 * 测试所有新功能
 */

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

class V11Tester {
  constructor() {
    this.passed = 0;
    this.failed = 0;
    this.testDir = path.join(process.env.TMPDIR || '/tmp', 'opensoul-v11-test');
  }

  async run() {
    console.log('\n🧪 OpenSoul v1.1 功能测试');
    console.log('='.repeat(60));

    try {
      // 准备测试环境
      await this.prepareTestEnv();

      // 测试适配器
      await this.testAdapters();

      // 测试 AI 处理器
      await this.testAIProcessor();

      // 测试向量搜索
      await this.testVectorSearch();

      // 显示结果
      this.showResults();

    } catch (error) {
      console.error('\n❌ 测试失败:', error.message);
      throw error;
    } finally {
      // 清理
      await this.cleanup();
    }
  }

  async prepareTestEnv() {
    console.log('\n📁 准备测试环境...');

    await fs.mkdir(this.testDir, { recursive: true });
    console.log('  ✓ 测试环境已准备');
  }

  async testAdapters() {
    console.log('\n🔌 测试: 平台适配器');

    // 测试 Claude Code 适配器
    try {
      const adapterPath = path.join(__dirname, '..', 'adapters', 'claude-code', 'adapter.js');
      await fs.access(adapterPath);
      console.log('  ✓ Claude Code 适配器存在');
      this.passed++;
    } catch (error) {
      console.log('  ✗ Claude Code 适配器不存在');
      this.failed++;
    }

    // 测试 OpenClaw 适配器
    try {
      const adapterPath = path.join(__dirname, '..', 'adapters', 'openclaw', 'adapter.js');
      await fs.access(adapterPath);
      console.log('  ✓ OpenClaw 适配器存在');
      this.passed++;
    } catch (error) {
      console.log('  ✗ OpenClaw 适配器不存在');
      this.failed++;
    }
  }

  async testAIProcessor() {
    console.log('\n🤖 测试: AI 处理器');

    try {
      const processorPath = path.join(__dirname, 'ai-processor.js');
      await fs.access(processorPath);
      console.log('  ✓ AI 处理器存在');
      this.passed++;

      // 测试基本功能
      const testResult = execSync(`node ${processorPath}`, {
        encoding: 'utf-8',
        cwd: __dirname
      });

      if (testResult.includes('使用方法')) {
        console.log('  ✓ AI 处理器可执行');
        this.passed++;
      }
    } catch (error) {
      if (error.stdout && error.stdout.includes('使用方法')) {
        console.log('  ✓ AI 处理器可执行');
        this.passed++;
      } else {
        console.log('  ✗ AI 处理器测试失败');
        this.failed++;
      }
    }
  }

  async testVectorSearch() {
    console.log('\n🔍 测试: 向量搜索');

    try {
      const searchPath = path.join(__dirname, 'vector-search.js');
      await fs.access(searchPath);
      console.log('  ✓ 向量搜索存在');
      this.passed++;

      // 测试基本功能
      const testResult = execSync(`node ${searchPath}`, {
        encoding: 'utf-8',
        cwd: __dirname
      });

      if (testResult.includes('使用方法')) {
        console.log('  ✓ 向量搜索可执行');
        this.passed++;
      }
    } catch (error) {
      if (error.stdout && error.stdout.includes('使用方法')) {
        console.log('  ✓ 向量搜索可执行');
        this.passed++;
      } else {
        console.log('  ✗ 向量搜索测试失败');
        this.failed++;
      }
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
      console.log('\n⚠️  部分测试失败');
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
  const tester = new V11Tester();
  await tester.run();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = V11Tester;
