#!/usr/bin/env node

/**
 * OpenClaw Adapter for OpenSoul
 * 完整的 OpenClaw 平台适配器
 *
 * 功能：
 * - 导入 OpenSoul 到 OpenClaw
 * - 从 OpenClaw 导出到 OpenSoul
 * - 智能转换格式
 * - 支持向量搜索
 */

const fs = require('fs').promises;
const path = require('path');

class OpenClawAdapter {
  constructor() {
    this.platform = 'openclaw';
    this.configPaths = {
      config: path.join(process.env.HOME, '.openclaw', 'openclaw.json'),
      workspace: path.join(process.env.HOME, '.openclaw', 'workspace')
    };
  }

  /**
   * 导入 OpenSoul 到 OpenClaw
   */
  async import(soulPath) {
    console.log('📥 导入 OpenSoul 到 OpenClaw...');

    try {
      // 1. 验证 OpenSoul
      await this.validateSoul(soulPath);

      // 2. 读取 OpenSoul 数据
      const soulData = await this.readSoul(soulPath);

      // 3. 备份现有配置
      await this.backupConfig();

      // 4. 生成 OpenClaw 配置
      await this.generateOpenClawConfig(soulData);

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
   * 从 OpenClaw 导出到 OpenSoul
   */
  async export(soulPath) {
    console.log('📤 从 OpenClaw 导出到 OpenSoul...');

    try {
      // 1. 确保 OpenSoul 目录存在
      await this.ensureSoulDirectory(soulPath);

      // 2. 读取 OpenClaw 配置
      const clawData = await this.readOpenClawConfig();

      // 3. 读取记忆
      const memoryData = await this.readMemory();

      // 4. 转换为 OpenSoul 格式
      const soulData = this.transformToSoul(clawData, memoryData);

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
      // 可选文件
    }

    // 读取用户
    data.user.profile = await fs.readFile(
      path.join(soulPath, 'user', 'profile.md'),
      'utf-8'
    );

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
    const backupDir = path.join(process.env.HOME, `.openclaw-backup-${timestamp}`);

    try {
      const openclawDir = path.join(process.env.HOME, '.openclaw');
      await fs.cp(openclawDir, backupDir, { recursive: true });
      console.log(`  ✓ 已备份到: ${backupDir}`);
    } catch (error) {
      console.log('  ⚠️  无法创建备份（可能是首次使用）');
    }
  }

  /**
   * 生成 OpenClaw 配置
   */
  async generateOpenClawConfig(soulData) {
    // 读取或创建 openclaw.json
    let config = {};

    try {
      const configContent = await fs.readFile(this.configPaths.config, 'utf-8');
      config = JSON.parse(configContent);
    } catch (error) {
      // 首次使用，创建基础配置
      config = {
        agents: {
          defaults: {}
        }
      };
    }

    // 更新智能体提示
    if (!config.agents) {
      config.agents = {};
    }

    if (!config.agents.defaults) {
      config.agents.defaults = {};
    }

    // 设置系统提示
    config.agents.defaults.prompt = this.generateSystemPrompt(soulData);

    // 保存配置
    await fs.mkdir(path.join(process.env.HOME, '.openclaw'), { recursive: true });
    await fs.writeFile(
      this.configPaths.config,
      JSON.stringify(config, null, 2)
    );

    console.log('  ✓ 已生成 openclaw.json');
  }

  /**
   * 生成系统提示
   */
  generateSystemPrompt(soulData) {
    let prompt = '# OpenClaw 智能体配置\n\n';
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
    const workspaceDir = this.configPaths.workspace;
    await fs.mkdir(workspaceDir, { recursive: true });
    await fs.mkdir(path.join(workspaceDir, 'memory'), { recursive: true });

    // 长期记忆
    await fs.writeFile(
      path.join(workspaceDir, 'MEMORY.md'),
      soulData.memory.longTerm
    );
    console.log('  ✓ 已导入长期记忆');

    // 每日记忆
    if (soulData.memory.daily) {
      for (const [filename, content] of Object.entries(soulData.memory.daily)) {
        await fs.writeFile(
          path.join(workspaceDir, 'memory', filename),
          content
        );
      }
      console.log(`  ✓ 已导入 ${Object.keys(soulData.memory.daily).length} 个每日记忆`);
    }

    // 创建今日记录
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = `# ${today}\n\n## 重要事件\n\n- 从 OpenSoul 导入到 OpenClaw\n- AI 身份: ${soulData.metadata.name || 'AI 助手'}\n- 保留了 ${Object.keys(soulData.memory.daily || {}).length} 个每日记忆\n`;

    await fs.writeFile(
      path.join(workspaceDir, 'memory', `${today}.md`),
      todayRecord
    );
  }

  /**
   * 验证导入结果
   */
  async verifyImport() {
    const files = [
      this.configPaths.config,
      path.join(this.configPaths.workspace, 'MEMORY.md')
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
   * 读取 OpenClaw 配置
   */
  async readOpenClawConfig() {
    const data = {};

    try {
      const configContent = await fs.readFile(this.configPaths.config, 'utf-8');
      data.config = JSON.parse(configContent);
      console.log('  ✓ 已读取 openclaw.json');
    } catch (error) {
      console.log('  ⚠️  未找到 openclaw.json');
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
      const memoryPath = path.join(this.configPaths.workspace, 'MEMORY.md');
      data.longTerm = await fs.readFile(memoryPath, 'utf-8');

      // 每日记忆
      const memoryDir = path.join(this.configPaths.workspace, 'memory');
      const files = await fs.readdir(memoryDir);

      for (const file of files) {
        if (file.endsWith('.md') && file !== 'MEMORY.md') {
          const filePath = path.join(memoryDir, file);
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
  transformToSoul(clawData, memoryData) {
    let profile = '# AI 身份\n\n';

    if (clawData.config && clawData.config.agents && clawData.config.agents.defaults) {
      profile += clawData.config.agents.defaults.prompt || '从 OpenClaw 导入';
    } else {
      profile += '从 OpenClaw 导入';
    }

    return {
      metadata: {
        source_platform: 'openclaw',
        export_date: new Date().toISOString().split('T')[0]
      },
      identity: {
        profile: profile
      },
      user: {
        profile: '# 用户档案\n\n从 OpenClaw 导入'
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
    soulJson.source_platform = 'openclaw';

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
    console.log('OpenClaw Adapter for OpenSoul');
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
  const adapter = new OpenClawAdapter();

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

module.exports = OpenClawAdapter;
