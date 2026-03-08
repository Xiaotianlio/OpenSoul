#!/usr/bin/env node

/**
 * Claude Code Adapter for OpenSoul
 * 完整的 Claude Code 平台适配器
 *
 * 功能：
 * - 导入 OpenSoul 到 Claude Code
 * - 从 Claude Code 导出到 OpenSoul
 * - 智能转换格式
 * - 验证兼容性
 */

const fs = require('fs').promises;
const path = require('path');

class ClaudeCodeAdapter {
  constructor() {
    this.platform = 'claude-code';
    this.configPaths = {
      claudeConfig: path.join(process.env.HOME, '.claude', 'CLAUDE.md'),
      memoryDir: path.join(process.env.HOME, '.claude', 'projects', '-Users-sean', 'memory'),
      autoMemoryDir: path.join(process.env.HOME, '.claude', 'auto-memory')
    };
  }

  /**
   * 导入 OpenSoul 到 Claude Code
   */
  async import(soulPath) {
    console.log('📥 导入 OpenSoul 到 Claude Code...');

    try {
      // 1. 验证 OpenSoul
      await this.validateSoul(soulPath);

      // 2. 读取 OpenSoul 数据
      const soulData = await this.readSoul(soulPath);

      // 3. 备份现有配置
      await this.backupConfig();

      // 4. 生成 Claude Code 格式的配置
      await this.generateClaudeConfig(soulData);

      // 5. 导入记忆
      await this.importMemory(soulData);

      // 6. 验证导入结果
      await this.verifyImport();

      console.log('✅ 导入完成！');
      return { success: true };

    } catch (error) {
      console.error('❌ 导入失败:', error.message);
      throw error;
    }
  }

  /**
   * 从 Claude Code 导出到 OpenSoul
   */
  async export(soulPath) {
    console.log('📤 从 Claude Code 导出到 OpenSoul...');

    try {
      // 1. 确保 OpenSoul 目录存在
      await this.ensureSoulDirectory(soulPath);

      // 2. 读取 Claude Code 配置
      const claudeData = await this.readClaudeConfig();

      // 3. 读取记忆
      const memoryData = await this.readMemory();

      // 4. 转换为 OpenSoul 格式
      const soulData = this.transformToSoul(claudeData, memoryData);

      // 5. 写入 OpenSoul
      await this.writeSoul(soulPath, soulData);

      // 6. 更新 soul.json
      await this.updateSoulJson(soulPath);

      console.log('✅ 导出完成！');
      return { success: true };

    } catch (error) {
      console.error('❌ 导出失败:', error.message);
      throw error;
    }
  }

  /**
   * 验证 OpenSoul
   */
  async validateSoul(soulPath) {
    const requiredFiles = [
      'soul.json',
      'identity/profile.md',
      'user/profile.md',
      'memory/MEMORY.md'
    ];

    for (const file of requiredFiles) {
      const filePath = path.join(soulPath, file);
      try {
        await fs.access(filePath);
      } catch (error) {
        throw new Error(`OpenSoul 不完整，缺少: ${file}`);
      }
    }

    console.log('  ✓ OpenSoul 验证通过');
  }

  /**
   * 读取 OpenSoul 数据
   */
  async readSoul(soulPath) {
    const data = {
      metadata: {},
      identity: {},
      user: {},
      memory: {}
    };

    // 读取元数据
    const soulJsonPath = path.join(soulPath, 'soul.json');
    data.metadata = JSON.parse(await fs.readFile(soulJsonPath, 'utf-8'));

    // 读取身份
    data.identity.profile = await fs.readFile(
      path.join(soulPath, 'identity', 'profile.md'),
      'utf-8'
    );

    try {
      data.identity.personality = JSON.parse(await fs.readFile(
        path.join(soulPath, 'identity', 'personality.json'),
        'utf-8'
      ));
    } catch (error) {
      // 可选文件，忽略错误
    }

    // 读取用户
    data.user.profile = await fs.readFile(
      path.join(soulPath, 'user', 'profile.md'),
      'utf-8'
    );

    try {
      data.user.preferences = JSON.parse(await fs.readFile(
        path.join(soulPath, 'user', 'preferences.json'),
        'utf-8'
      ));
    } catch (error) {
      // 可选文件，忽略错误
    }

    // 读取记忆
    data.memory.longTerm = await fs.readFile(
      path.join(soulPath, 'memory', 'MEMORY.md'),
      'utf-8'
    );

    // 读取每日记忆
    const dailyPath = path.join(soulPath, 'memory', 'daily');
    try {
      const dailyFiles = await fs.readdir(dailyPath);
      data.memory.daily = {};

      for (const file of dailyFiles) {
        if (file.endsWith('.md') && file !== '.gitkeep') {
          const filePath = path.join(dailyPath, file);
          data.memory.daily[file] = await fs.readFile(filePath, 'utf-8');
        }
      }
    } catch (error) {
      data.memory.daily = {};
    }

    console.log('  ✓ 已读取 OpenSoul 数据');
    return data;
  }

  /**
   * 备份现有配置
   */
  async backupConfig() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupDir = path.join(process.env.HOME, `.claude-backup-${timestamp}`);

    try {
      const claudeDir = path.join(process.env.HOME, '.claude');
      await fs.cp(claudeDir, backupDir, { recursive: true });
      console.log(`  ✓ 已备份到: ${backupDir}`);
    } catch (error) {
      console.log('  ⚠️  无法创建备份（可能是首次使用）');
    }
  }

  /**
   * 生成 Claude Code 配置
   */
  async generateClaudeConfig(soulData) {
    // 生成 CLAUDE.md
    const claudeConfig = this.generateSystemPrompt(soulData);

    const claudeDir = path.join(process.env.HOME, '.claude');
    await fs.mkdir(claudeDir, { recursive: true });

    await fs.writeFile(
      this.configPaths.claudeConfig,
      claudeConfig
    );

    console.log('  ✓ 已生成 CLAUDE.md');
  }

  /**
   * 生成系统提示
   */
  generateSystemPrompt(soulData) {
    let prompt = '# Claude Code 配置\n\n';
    prompt += '> 本配置由 OpenSoul 自动生成\n';
    prompt += `> 生成时间: ${new Date().toISOString().split('T')[0]}\n\n`;
    prompt += '---\n\n';

    // AI 身份
    prompt += '## AI 身份\n\n';
    prompt += soulData.identity.profile;
    prompt += '\n\n';

    // 用户信息
    prompt += '## 关于用户\n\n';
    prompt += soulData.user.profile;
    prompt += '\n\n';

    // 长期记忆
    if (soulData.memory.longTerm) {
      prompt += '## 长期记忆\n\n';
      prompt += soulData.memory.longTerm;
      prompt += '\n\n';
    }

    prompt += '---\n\n';
    prompt += '**重要**: 以上配置是我的核心身份和记忆，请在对话中保持一致。\n';

    return prompt;
  }

  /**
   * 导入记忆
   */
  async importMemory(soulData) {
    const memoryDir = this.configPaths.memoryDir;
    await fs.mkdir(memoryDir, { recursive: true });
    await fs.mkdir(path.join(memoryDir, 'daily'), { recursive: true });

    // 长期记忆
    await fs.writeFile(
      path.join(memoryDir, 'MEMORY.md'),
      soulData.memory.longTerm
    );
    console.log('  ✓ 已导入长期记忆');

    // 每日记忆
    if (soulData.memory.daily) {
      for (const [filename, content] of Object.entries(soulData.memory.daily)) {
        await fs.writeFile(
          path.join(memoryDir, 'daily', filename),
          content
        );
      }
      console.log(`  ✓ 已导入 ${Object.keys(soulData.memory.daily).length} 个每日记忆`);
    }

    // 创建今日记录
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = `# ${today}\n\n## 重要事件\n\n- 从 OpenSoul 导入到 Claude Code\n- AI 身份: ${soulData.metadata.name || 'AI 助手'}\n- 保留了 ${Object.keys(soulData.memory.daily || {}).length} 个每日记忆\n`;

    await fs.writeFile(
      path.join(memoryDir, 'daily', `${today}.md`),
      todayRecord
    );
  }

  /**
   * 验证导入结果
   */
  async verifyImport() {
    const files = [
      this.configPaths.claudeConfig,
      path.join(this.configPaths.memoryDir, 'MEMORY.md')
    ];

    for (const file of files) {
      try {
        await fs.access(file);
        console.log(`  ✓ ${path.basename(file)} 已创建`);
      } catch (error) {
        throw new Error(`导入验证失败: ${file}`);
      }
    }
  }

  /**
   * 读取 Claude Code 配置
   */
  async readClaudeConfig() {
    const data = {};

    try {
      data.config = await fs.readFile(this.configPaths.claudeConfig, 'utf-8');
      console.log('  ✓ 已读取 CLAUDE.md');
    } catch (error) {
      console.log('  ⚠️  未找到 CLAUDE.md');
    }

    return data;
  }

  /**
   * 读取记忆
   */
  async readMemory() {
    const data = {
      longTerm: '',
      daily: {}
    };

    try {
      // 长期记忆
      const memoryPath = path.join(this.configPaths.memoryDir, 'MEMORY.md');
      data.longTerm = await fs.readFile(memoryPath, 'utf-8');

      // 每日记忆
      const dailyPath = path.join(this.configPaths.memoryDir, 'daily');
      const dailyFiles = await fs.readdir(dailyPath);

      for (const file of dailyFiles) {
        if (file.endsWith('.md')) {
          const filePath = path.join(dailyPath, file);
          data.daily[file] = await fs.readFile(filePath, 'utf-8');
        }
      }

      console.log(`  ✓ 已读取 ${Object.keys(data.daily).length + 1} 个记忆文件`);
    } catch (error) {
      console.log('  ⚠️  无法读取记忆文件');
    }

    return data;
  }

  /**
   * 转换为 OpenSoul 格式
   */
  transformToSoul(claudeData, memoryData) {
    return {
      metadata: {
        source_platform: 'claude-code',
        export_date: new Date().toISOString().split('T')[0]
      },
      identity: {
        profile: claudeData.config || '# AI 身份\n\n从 Claude Code 导入'
      },
      user: {
        profile: '# 用户档案\n\n从 Claude Code 导入'
      },
      memory: memoryData
    };
  }

  /**
   * 确保 OpenSoul 目录存在
   */
  async ensureSoulDirectory(soulPath) {
    const dirs = [
      soulPath,
      path.join(soulPath, 'identity'),
      path.join(soulPath, 'user'),
      path.join(soulPath, 'memory'),
      path.join(soulPath, 'memory', 'daily'),
      path.join(soulPath, 'relationship'),
      path.join(soulPath, 'sync')
    ];

    for (const dir of dirs) {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  /**
   * 写入 OpenSoul
   */
  async writeSoul(soulPath, soulData) {
    // 写入身份
    await fs.writeFile(
      path.join(soulPath, 'identity', 'profile.md'),
      soulData.identity.profile
    );

    // 写入用户
    await fs.writeFile(
      path.join(soulPath, 'user', 'profile.md'),
      soulData.user.profile
    );

    // 写入记忆
    await fs.writeFile(
      path.join(soulPath, 'memory', 'MEMORY.md'),
      soulData.memory.longTerm || '# 长期记忆\n\n'
    );

    // 写入每日记忆
    for (const [filename, content] of Object.entries(soulData.memory.daily)) {
      await fs.writeFile(
        path.join(soulPath, 'memory', 'daily', filename),
        content
      );
    }

    console.log('  ✓ 已写入 OpenSoul 文件');
  }

  /**
   * 更新 soul.json
   */
  async updateSoulJson(soulPath) {
    const soulJsonPath = path.join(soulPath, 'soul.json');
    const soulJson = JSON.parse(await fs.readFile(soulJsonPath, 'utf-8'));

    soulJson.last_updated = new Date().toISOString().split('T')[0];
    soulJson.source_platform = 'claude-code';

    await fs.writeFile(
      soulJsonPath,
      JSON.stringify(soulJson, null, 2)
    );

    console.log('  ✓ 已更新 soul.json');
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log('Claude Code Adapter for OpenSoul');
    console.log('');
    console.log('使用方法:');
    console.log('  node adapter.js import <ai-soul-path>');
    console.log('  node adapter.js export <ai-soul-path>');
    console.log('');
    console.log('示例:');
    console.log('  node adapter.js import ~/.OpenSoul');
    console.log('  node adapter.js export ~/.OpenSoul');
    process.exit(1);
  }

  const [command, soulPath] = args;
  const adapter = new ClaudeCodeAdapter();

  try {
    if (command === 'import') {
      await adapter.import(soulPath);
    } else if (command === 'export') {
      await adapter.export(soulPath);
    } else {
      throw new Error(`未知命令: ${command}`);
    }
  } catch (error) {
    console.error('错误:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = ClaudeCodeAdapter;
