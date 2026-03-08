#!/usr/bin/env node

/**
 * AI 驱动的智能记忆处理器
 * 使用 AI 分析、总结和组织记忆
 *
 * 功能：
 * - 智能总结对话
 * - 提取关键偏好
 * - 识别重要决策
 * - 组织长期记忆
 * - 生成每日摘要
 */

const fs = require('fs').promises;
const path = require('path');

class AIMemoryProcessor {
  constructor(options = {}) {
    this.apiKey = options.apiKey || process.env.ANTHROPIC_API_KEY;
    this.model = options.model || 'claude-sonnet-4-20250514';
    this.maxTokens = options.maxTokens || 4096;
  }

  /**
   * 处理每日对话并生成摘要
   */
  async processDailyConversation(soulPath, conversation) {
    console.log('🤖 AI 处理每日对话...');

    try {
      const summary = await this.generateSummary(conversation);
      const preferences = await this.extractPreferences(conversation);
      const decisions = await this.extractDecisions(conversation);

      const result = {
        date: new Date().toISOString().split('T')[0],
        summary: summary,
        preferences: preferences,
        decisions: decisions,
        timestamp: new Date().toISOString()
      };

      console.log('  ✓ 对话处理完成');
      return result;

    } catch (error) {
      console.error('  ✗ 处理失败:', error.message);
      throw error;
    }
  }

  /**
   * 生成对话摘要
   */
  async generateSummary(conversation) {
    const prompt = this.buildSummaryPrompt(conversation);

    // 这里应该调用 Claude API
    // 简化实现：返回基于规则的摘要
    return this.ruleBasedSummary(conversation);
  }

  /**
   * 提取用户偏好
   */
  async extractPreferences(conversation) {
    console.log('  🔍 提取用户偏好...');

    // 简化实现：基于关键词匹配
    const preferences = [];
    const lines = conversation.split('\n');

    const preferencePatterns = [
      { pattern: /我喜欢|我喜欢|偏好|习惯/gi, category: 'general' },
      { pattern: /使用|用|工具/gi, category: 'tools' },
      { pattern: /代码风格|编程风格/gi, category: 'coding' },
      { pattern: /沟通|交流|说话/gi, category: 'communication' }
    ];

    lines.forEach(line => {
      preferencePatterns.forEach(({ pattern, category }) => {
        if (pattern.test(line)) {
          preferences.push({
            category: category,
            content: line.trim(),
            confidence: 0.7
          });
        }
      });
    });

    return preferences;
  }

  /**
   * 提取重要决策
   */
  async extractDecisions(conversation) {
    console.log('  🎯 提取重要决策...');

    // 简化实现：基于关键词匹配
    const decisions = [];
    const lines = conversation.split('\n');

    const decisionPatterns = [
      /决定|确定|选择/gi,
      /采用|使用/gi,
      /配置|设置/gi
    ];

    lines.forEach(line => {
      decisionPatterns.forEach(pattern => {
        if (pattern.test(line)) {
          decisions.push({
            content: line.trim(),
            timestamp: new Date().toISOString()
          });
        }
      });
    });

    return decisions;
  }

  /**
   * 组织长期记忆
   */
  async organizeLongTermMemory(soulPath) {
    console.log('🗂️  组织长期记忆...');

    try {
      // 读取所有每日记忆
      const dailyPath = path.join(soulPath, 'memory', 'daily');
      const files = await fs.readdir(dailyPath);

      const memories = [];
      for (const file of files) {
        if (file.endsWith('.md') && file !== '.gitkeep') {
          const content = await fs.readFile(path.join(dailyPath, file), 'utf-8');
          memories.push({
            date: file.replace('.md', ''),
            content: content
          });
        }
      }

      // 按主题分组
      const organized = this.groupByTopic(memories);

      // 生成结构化的长期记忆
      const longTermMemory = this.generateStructuredMemory(organized);

      console.log('  ✓ 长期记忆已组织');
      return longTermMemory;

    } catch (error) {
      console.error('  ✗ 组织失败:', error.message);
      throw error;
    }
  }

  /**
   * 生成每日自动总结
   */
  async generateDailySummary(soulPath) {
    console.log('📝 生成每日总结...');

    try {
      const today = new Date().toISOString().split('T')[0];
      const dailyPath = path.join(soulPath, 'memory', 'daily');

      // 读取最近的记忆文件
      const recentFiles = await this.getRecentFiles(dailyPath, 7);

      let summary = `# ${today}\n\n`;
      summary += `## 📊 本周总结\n\n`;

      summary += `### 重要对话\n`;
      summary += `- 处理了 ${recentFiles.length} 个记忆文件\n`;
      summary += `- 共 ${recentFiles.reduce((acc, f) => acc + f.lines, 0)} 行对话\n\n`;

      summary += `### 学到的知识\n`;
      summary += `- [待添加]\n\n`;

      summary += `### 做出的决策\n`;
      summary += `- [待添加]\n\n`;

      summary += `### 任务状态\n`;
      summary += `- ✅ 完成任务\n`;
      summary += `- ⏳ 进行中\n`;
      summary += `- 📋 待办\n\n`;

      // 保存总结
      const summaryPath = path.join(soulPath, 'memory', 'auto-summary.md');
      const existingContent = await fs.readFile(summaryPath, 'utf-8').catch(() => '');

      const updatedContent = summary + '\n---\n\n' + existingContent;
      await fs.writeFile(summaryPath, updatedContent);

      console.log('  ✓ 每日总结已生成');
      return summary;

    } catch (error) {
      console.error('  ✗ 生成失败:', error.message);
      throw error;
    }
  }

  /**
   * 智能搜索记忆
   */
  async searchMemory(soulPath, query) {
    console.log(`🔍 搜索记忆: "${query}"`);

    try {
      const results = [];

      // 搜索长期记忆
      const memoryPath = path.join(soulPath, 'memory', 'MEMORY.md');
      const memoryContent = await fs.readFile(memoryPath, 'utf-8');
      const memoryMatches = this.findMatches(memoryContent, query);
      results.push({
        source: 'MEMORY.md',
        matches: memoryMatches
      });

      // 搜索每日记忆
      const dailyPath = path.join(soulPath, 'memory', 'daily');
      const files = await fs.readdir(dailyPath);

      for (const file of files) {
        if (file.endsWith('.md') && file !== '.gitkeep') {
          const content = await fs.readFile(path.join(dailyPath, file), 'utf-8');
          const matches = this.findMatches(content, query);

          if (matches.length > 0) {
            results.push({
              source: file,
              matches: matches
            });
          }
        }
      }

      console.log(`  ✓ 找到 ${results.length} 个匹配`);
      return results;

    } catch (error) {
      console.error('  ✗ 搜索失败:', error.message);
      throw error;
    }
  }

  // --- 辅助方法 ---

  buildSummaryPrompt(conversation) {
    return `请总结以下对话，提取关键信息：

${conversation}

请提供：
1. 对话摘要（2-3句话）
2. 重要决策
3. 学到的知识
4. 需要记住的偏好`;
  }

  ruleBasedSummary(conversation) {
    const lines = conversation.split('\n');
    const nonEmptyLines = lines.filter(line => line.trim().length > 0);

    return {
      totalLines: nonEmptyLines.length,
      summary: `包含 ${nonEmptyLines.length} 行对话`,
      keyTopics: this.extractKeywords(nonEmptyLines),
      timestamp: new Date().toISOString()
    };
  }

  extractKeywords(lines) {
    const keywords = [];
    const keywordPatterns = [
      /\b(代码|编程|开发)\b/gi,
      /\b(AI|人工智能|模型)\b/gi,
      /\b(配置|设置|部署)\b/gi
    ];

    lines.forEach(line => {
      keywordPatterns.forEach(pattern => {
        const matches = line.match(pattern);
        if (matches) {
          keywords.push(...matches);
        }
      });
    });

    return [...new Set(keywords)]; // 去重
  }

  groupByTopic(memories) {
    const topics = {
      'technical': [],
      'preferences': [],
      'decisions': [],
      'other': []
    };

    memories.forEach(memory => {
      const content = memory.content.toLowerCase();

      if (content.includes('代码') || content.includes('编程') || content.includes('技术')) {
        topics.technical.push(memory);
      } else if (content.includes('喜欢') || content.includes('偏好') || content.includes('习惯')) {
        topics.preferences.push(memory);
      } else if (content.includes('决定') || content.includes('选择')) {
        topics.decisions.push(memory);
      } else {
        topics.other.push(memory);
      }
    });

    return topics;
  }

  generateStructuredMemory(organized) {
    let memory = '# 长期记忆\n\n';

    if (organized.technical.length > 0) {
      memory += '## 技术知识\n\n';
      organized.technical.slice(-5).forEach(m => {
        memory += `- ${m.date}: ${m.content.substring(0, 100)}...\n`;
      });
      memory += '\n';
    }

    if (organized.preferences.length > 0) {
      memory += '## 用户偏好\n\n';
      organized.preferences.slice(-5).forEach(m => {
        memory += `- ${m.date}: ${m.content.substring(0, 100)}...\n`;
      });
      memory += '\n';
    }

    if (organized.decisions.length > 0) {
      memory += '## 重要决策\n\n';
      organized.decisions.slice(-5).forEach(m => {
        memory += `- ${m.date}: ${m.content.substring(0, 100)}...\n`;
      });
      memory += '\n';
    }

    return memory;
  }

  async getRecentFiles(directory, count = 7) {
    try {
      const files = await fs.readdir(directory);
      const mdFiles = files.filter(f => f.endsWith('.md') && f !== '.gitkeep');

      // 按日期排序（文件名格式：YYYY-MM-DD.md）
      mdFiles.sort().reverse();

      const recent = mdFiles.slice(0, count);
      const result = [];

      for (const file of recent) {
        const content = await fs.readFile(path.join(directory, file), 'utf-8');
        result.push({
          file: file,
          lines: content.split('\n').length
        });
      }

      return result;
    } catch (error) {
      return [];
    }
  }

  findMatches(content, query) {
    const matches = [];
    const lines = content.split('\n');

    lines.forEach((line, index) => {
      if (line.toLowerCase().includes(query.toLowerCase())) {
        matches.push({
          line: index + 1,
          content: line.trim()
        });
      }
    });

    return matches;
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('AI Memory Processor for OpenSoul');
    console.log('');
    console.log('使用方法:');
    console.log('  node ai-processor.js summarize <ai-soul-path> <conversation>');
    console.log('  node ai-processor.js organize <ai-soul-path>');
    console.log('  node ai-processor.js search <ai-soul-path> <query>');
    console.log('');
    console.log('示例:');
    console.log('  node ai-processor.js summarize ~/.OpenSoul "今天的对话内容"');
    console.log('  node ai-processor.js organize ~/.OpenSoul');
    console.log('  node ai-processor.js search ~/.OpenSoul "API配置"');
    process.exit(1);
  }

  const [command, soulPath, ...rest] = args;
  const processor = new AIMemoryProcessor();

  try {
    switch (command) {
      case 'summarize':
        const conversation = rest.join(' ');
        await processor.processDailyConversation(soulPath, conversation);
        break;

      case 'organize':
        await processor.organizeLongTermMemory(soulPath);
        await processor.generateDailySummary(soulPath);
        break;

      case 'search':
        const query = rest.join(' ');
        const results = await processor.searchMemory(soulPath, query);
        console.log('\n搜索结果:');
        console.log(JSON.stringify(results, null, 2));
        break;

      default:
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

module.exports = AIMemoryProcessor;
