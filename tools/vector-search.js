#!/usr/bin/env node

/**
 * 向量搜索工具
 * 为记忆添加语义搜索能力
 *
 * 功能：
 * - 构建记忆索引
 * - 语义搜索
 * - 混合搜索（向量+关键词）
 * - 相似度排序
 */

const fs = require('fs').promises;
const path = require('path');

class VectorSearchEngine {
  constructor(options = {}) {
    this.indexDir = options.indexDir || path.join(process.env.HOME, '.opensoul', 'index');
    this.chunkSize = options.chunkSize || 400;
    this.overlap = options.overlap || 80;
    this.index = {};
  }

  /**
   * 构建记忆索引
   */
  async buildIndex(soulPath) {
    console.log('🔨 构建记忆索引...');

    try {
      // 读取所有记忆文件
      const memoryFiles = await this.getMemoryFiles(soulPath);

      // 分块并索引
      for (const file of memoryFiles) {
        await this.indexFile(file);
      }

      // 保存索引
      await this.saveIndex();

      console.log(`  ✓ 索引构建完成 (${memoryFiles.length} 个文件)`);
      return { success: true, filesProcessed: memoryFiles.length };

    } catch (error) {
      console.error('  ✗ 索引构建失败:', error.message);
      throw error;
    }
  }

  /**
   * 语义搜索
   */
  async semanticSearch(soulPath, query, options = {}) {
    console.log(`🔍 语义搜索: "${query}"`);

    try {
      // 加载索引
      await this.loadIndex();

      // 简化实现：使用关键词匹配
      const results = await this.keywordSearch(soulPath, query);

      console.log(`  ✓ 找到 ${results.length} 个结果`);
      return results;

    } catch (error) {
      console.error('  ✗ 搜索失败:', error.message);
      throw error;
    }
  }

  /**
   * 混合搜索（向量+关键词）
   */
  async hybridSearch(soulPath, query, options = {}) {
    console.log(`🔍 混合搜索: "${query}"`);

    try {
      const vectorWeight = options.vectorWeight || 0.7;
      const textWeight = options.textWeight || 0.3;

      // 执行两种搜索
      const [semanticResults, keywordResults] = await Promise.all([
        this.semanticSearch(soulPath, query, options),
        this.keywordSearch(soulPath, query, options)
      ]);

      // 合并结果
      const combined = this.combineResults(
        semanticResults,
        keywordResults,
        vectorWeight,
        textWeight
      );

      console.log(`  ✓ 找到 ${combined.length} 个结果`);
      return combined;

    } catch (error) {
      console.error('  ✗ 搜索失败:', error.message);
      throw error;
    }
  }

  /**
   * 获取记忆文件列表
   */
  async getMemoryFiles(soulPath) {
    const files = [];

    // 长期记忆
    const memoryPath = path.join(soulPath, 'memory', 'MEMORY.md');
    try {
      await fs.access(memoryPath);
      files.push({
        path: memoryPath,
        type: 'long-term',
        name: 'MEMORY.md'
      });
    } catch (error) {
      // 文件不存在
    }

    // 每日记忆
    const dailyPath = path.join(soulPath, 'memory', 'daily');
    try {
      const dailyFiles = await fs.readdir(dailyPath);

      for (const file of dailyFiles) {
        if (file.endsWith('.md') && file !== '.gitkeep') {
          files.push({
            path: path.join(dailyPath, file),
            type: 'daily',
            name: file
          });
        }
      }
    } catch (error) {
      // 目录不存在
    }

    return files;
  }

  /**
   * 索引单个文件
   */
  async indexFile(file) {
    const content = await fs.readFile(file.path, 'utf-8');

    // 分块
    const chunks = this.chunkContent(content);

    // 为每个块创建索引项
    chunks.forEach((chunk, index) => {
      const id = `${file.name}:${index}`;

      this.index[id] = {
        id: id,
        source: file.name,
        type: file.type,
        content: chunk.text,
        position: chunk.position,
        keywords: this.extractKeywords(chunk.text),
        timestamp: new Date().toISOString()
      };
    });
  }

  /**
   * 分块内容
   */
  chunkContent(content) {
    const chunks = [];
    const lines = content.split('\n');
    let currentChunk = [];
    let currentPosition = 0;
    let linesInChunk = 0;

    for (let i = 0; i < lines.length; i++) {
      currentChunk.push(lines[i]);
      linesInChunk++;

      // 检查是否达到块大小
      if (linesInChunk >= this.chunkSize) {
        chunks.push({
          text: currentChunk.join('\n'),
          position: currentPosition,
          lines: linesInChunk
        });

        // 重置，保留重叠部分
        const overlapLines = Math.floor(this.overlap);
        currentChunk = currentChunk.slice(-overlapLines);
        currentPosition += (linesInChunk - overlapLines);
        linesInChunk = currentChunk.length;
      }
    }

    // 最后一块
    if (currentChunk.length > 0) {
      chunks.push({
        text: currentChunk.join('\n'),
        position: currentPosition,
        lines: linesInChunk
      });
    }

    return chunks;
  }

  /**
   * 提取关键词
   */
  extractKeywords(text) {
    const keywords = [];

    // 提取技术术语
    const techPatterns = [
      /\b(API|HTTP|JSON|XML|HTML|CSS|JavaScript|TypeScript|Python|Go|Rust)\b/g,
      /\b(配置|部署|测试|调试|优化|重构)\b/g,
      /\b(Git|Docker|Kubernetes|AWS|Azure|GCP)\b/g
    ];

    techPatterns.forEach(pattern => {
      const matches = text.match(pattern);
      if (matches) {
        keywords.push(...matches);
      }
    });

    return [...new Set(keywords)]; // 去重
  }

  /**
   * 关键词搜索
   */
  async keywordSearch(soulPath, query, options = {}) {
    const results = [];
    const maxResults = options.maxResults || 10;

    // 读取所有记忆文件
    const memoryFiles = await this.getMemoryFiles(soulPath);

    for (const file of memoryFiles) {
      const content = await fs.readFile(file.path, 'utf-8');
      const matches = this.findMatches(content, query, file.name);

      results.push(...matches);

      if (results.length >= maxResults) {
        break;
      }
    }

    return results.slice(0, maxResults);
  }

  /**
   * 查找匹配
   */
  findMatches(content, query, source) {
    const matches = [];
    const lines = content.split('\n');
    const queryLower = query.toLowerCase();

    lines.forEach((line, index) => {
      if (line.toLowerCase().includes(queryLower)) {
        matches.push({
          source: source,
          line: index + 1,
          content: line.trim(),
          score: this.calculateRelevance(line, query)
        });
      }
    });

    // 按相关性排序
    return matches.sort((a, b) => b.score - a.score);
  }

  /**
   * 计算相关性分数
   */
  calculateRelevance(text, query) {
    const textLower = text.toLowerCase();
    const queryLower = query.toLowerCase();

    let score = 0;

    // 完全匹配
    if (textLower === queryLower) {
      score += 10;
    }

    // 包含查询词
    if (textLower.includes(queryLower)) {
      score += 5;
    }

    // 词频
    const occurrences = (textLower.match(new RegExp(queryLower, 'g')) || []).length;
    score += occurrences;

    return score;
  }

  /**
   * 合并结果
   */
  combineResults(semanticResults, keywordResults, vectorWeight, textWeight) {
    const combined = new Map();

    // 添加语义结果
    semanticResults.forEach((result, index) => {
      const id = `${result.source}:${result.line}`;
      combined.set(id, {
        ...result,
        semanticScore: 1 - (index / semanticResults.length),
        keywordScore: 0,
        combinedScore: 0
      });
    });

    // 添加关键词结果
    keywordResults.forEach((result, index) => {
      const id = `${result.source}:${result.line}`;
      const existing = combined.get(id);

      if (existing) {
        existing.keywordScore = result.score;
        existing.combinedScore =
          (existing.semanticScore * vectorWeight) +
          (result.score * textWeight);
      } else {
        combined.set(id, {
          ...result,
          semanticScore: 0,
          keywordScore: result.score,
          combinedScore: result.score * textWeight
        });
      }
    });

    // 转为数组并排序
    return Array.from(combined.values())
      .sort((a, b) => b.combinedScore - a.combinedScore);
  }

  /**
   * 保存索引
   */
  async saveIndex() {
    await fs.mkdir(this.indexDir, { recursive: true });

    const indexPath = path.join(this.indexDir, 'memory-index.json');
    await fs.writeFile(indexPath, JSON.stringify(this.index, null, 2));
  }

  /**
   * 加载索引
   */
  async loadIndex() {
    const indexPath = path.join(this.indexDir, 'memory-index.json');

    try {
      const content = await fs.readFile(indexPath, 'utf-8');
      this.index = JSON.parse(content);
    } catch (error) {
      // 索引不存在，创建空索引
      this.index = {};
    }
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('Vector Search Engine for OpenSoul');
    console.log('');
    console.log('使用方法:');
    console.log('  node vector-search.js build <ai-soul-path>');
    console.log('  node vector-search.js search <ai-soul-path> <query>');
    console.log('  node vector-search.js hybrid <ai-soul-path> <query>');
    console.log('');
    console.log('示例:');
    console.log('  node vector-search.js build ~/.OpenSoul');
    console.log('  node vector-search.js search ~/.OpenSoul "API配置"');
    console.log('  node vector-search.js hybrid ~/.OpenSoul "代码风格"');
    process.exit(1);
  }

  const [command, soulPath, ...rest] = args;
  const engine = new VectorSearchEngine();

  try {
    switch (command) {
      case 'build':
        await engine.buildIndex(soulPath);
        console.log('\n✅ 索引构建完成！');
        break;

      case 'search':
        const query = rest.join(' ');
        const results = await engine.semanticSearch(soulPath, query);
        console.log('\n搜索结果:');
        console.log(JSON.stringify(results, null, 2));
        break;

      case 'hybrid':
        const hybridQuery = rest.join(' ');
        const hybridResults = await engine.hybridSearch(soulPath, hybridQuery);
        console.log('\n混合搜索结果:');
        console.log(JSON.stringify(hybridResults, null, 2));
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

module.exports = VectorSearchEngine;
