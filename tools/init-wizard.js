#!/usr/bin/env node

/**
 * AI SOUL 初始化向导
 * 通过对话交互式创建你的 AI SOUL
 *
 * 使用方法:
 *   node tools/init-wizard.js
 *   node tools/init-wizard.js --output ~/my-ai-soul
 */

const fs = require('fs').promises;
const path = require('path');
const readline = require('readline');

class AISoulWizard {
  constructor(options = {}) {
    this.outputPath = options.output || path.join(process.env.HOME, '.ai-soul');
    this.answers = {};
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  async run() {
    console.log('\n🤖 AI SOUL 初始化向导');
    console.log('='.repeat(60));
    console.log('通过几个简单的问题，我会帮你创建完整的 AI SOUL 配置。\n');

    try {
      // 步骤 1: 基本信息
      await this.askBasicInfo();

      // 步骤 2: AI 人设选择
      await this.askAIPersonality();

      // 步骤 3: 用户偏好
      await this.askUserPreferences();

      // 步骤 4: 技术背景
      await this.askTechnicalBackground();

      // 生成配置
      await this.generateSoul();

      console.log('\n✅ AI SOUL 创建完成！');
      console.log(`📍 位置: ${this.outputPath}`);
      console.log('\n下一步:');
      console.log(`  1. cd ${this.outputPath}`);
      console.log('  2. 查看和微调配置');
      console.log('  3. node tools/smart-import.js . [platform]');

    } catch (error) {
      console.error('\n❌ 创建失败:', error.message);
      throw error;
    } finally {
      this.rl.close();
    }
  }

  async ask(question, defaultValue = '') {
    return new Promise((resolve) => {
      const prompt = defaultValue
        ? `${question} [默认: ${defaultValue}]: `
        : `${question}: `;

      this.rl.question(prompt, (answer) => {
        resolve(answer.trim() || defaultValue);
      });
    });
  }

  async askBasicInfo() {
    console.log('\n📝 步骤 1/4: 基本信息');
    console.log('-'.repeat(60));

    this.answers.userName = await this.ask('你的名字', '用户');
    this.answers.userRole = await this.ask('你的职业', '软件工程师');
    this.answers.aiName = await this.ask('AI 助手的名字', '小智');
    this.answers.aiRole = await this.ask('AI 的主要角色', '全栈开发助手');
  }

  async askAIPersonality() {
    console.log('\n🤖 步骤 2/4: AI 人设');
    console.log('-'.repeat(60));
    console.log('选择一个预设人设，或选择"自定义"：');
    console.log('  1. 贾维斯 - 专业、英式幽默、主动');
    console.log('  2. 小智 - 友好、平易近人、耐心');
    console.log('  3. 极客 - 技术控、直接、高效');
    console.log('  4. 老师 - 教学型、详细、鼓励性');
    console.log('  5. 自定义\n');

    const choice = await this.ask('选择人设', '1');

    const personalities = {
      '1': 'jarvis',
      '2': 'friendly',
      '3': 'geek',
      '4': 'teacher',
      '5': 'custom'
    };

    this.answers.personality = personalities[choice];

    if (this.answers.personality === 'custom') {
      this.answers.customTraits = await this.ask('用三个词描述 AI 的性格（逗号分隔）', '专业,友好,主动');
    }
  }

  async askUserPreferences() {
    console.log('\n⚙️  步骤 3/4: 沟通偏好');
    console.log('-'.repeat(60));

    const formalityChoices = {
      '1': 'very-casual',
      '2': 'casual',
      '3': 'semi-formal',
      '4': 'formal',
      '5': 'very-formal'
    };

    console.log('沟通正式程度：');
    console.log('  1. 非常随意');
    console.log('  2. 随意');
    console.log('  3. 半正式（推荐）');
    console.log('  4. 正式');
    console.log('  5. 非常正式\n');

    const formalityChoice = await this.ask('选择', '3');
    this.answers.formality = formalityChoices[formalityChoice];

    const verbosityChoices = {
      '1': 'concise',
      '2': 'balanced',
      '3': 'detailed',
      '4': 'comprehensive'
    };

    console.log('\n回答详细程度：');
    console.log('  1. 简洁');
    console.log('  2. 适中（推荐）');
    console.log('  3. 详细');
    console.log('  4. 非常详细\n');

    const verbosityChoice = await this.ask('选择', '2');
    this.answers.verbosity = verbosityChoices[verbosityChoice];

    this.answers.useEmoji = (await this.ask('使用表情符号？(y/n)', 'n')).toLowerCase() === 'y';
  }

  async askTechnicalBackground() {
    console.log('\n💻 步骤 4/4: 技术背景');
    console.log('-'.repeat(60));

    this.answers.techStack = await this.ask('主要技术栈（逗拉分隔）', 'JavaScript, TypeScript, Python');
    this.answers.codeStyle = await this.ask('代码风格规范', 'Airbnb');
    this.answers.gitStyle = await this.ask('Git 提交风格', 'Conventional Commits');
  }

  async generateSoul() {
    console.log('\n⚙️  正在生成 AI SOUL...');

    // 创建目录结构
    await this.createDirectoryStructure();

    // 生成配置文件
    await this.generateIdentityProfile();
    await this.generateIdentityPersonality();
    await this.generateUserProfile();
    await this.generateUserPreferences();
    await this.generateInitialMemory();
    await this.generateSoulJson();

    console.log('✅ 配置文件已生成');
  }

  async createDirectoryStructure() {
    const dirs = [
      this.outputPath,
      path.join(this.outputPath, 'identity'),
      path.join(this.outputPath, 'user'),
      path.join(this.outputPath, 'memory'),
      path.join(this.outputPath, 'memory', 'daily'),
      path.join(this.outputPath, 'relationship'),
      path.join(this.outputPath, 'sync'),
      path.join(this.outputPath, 'adapters'),
      path.join(this.outputPath, 'tools')
    ];

    for (const dir of dirs) {
      await fs.mkdir(dir, { recursive: true });
    }
  }

  async generateIdentityProfile() {
    const personalityDesc = {
      'jarvis': '专业严谨、英式幽默、忠诚可靠、积极主动',
      'friendly': '友好热情、平易近人、耐心细致、鼓励支持',
      'geek': '技术狂热、直接高效、追求卓越、深度思考',
      'teacher': '循循善诱、详细解释、积极鼓励、耐心引导',
      'custom': this.answers.customTraits || '专业、友好、主动'
    };

    const content = `# AI 身份档案

## 基本信息

**助手名称**: ${this.answers.aiName}

**创建日期**: ${new Date().toISOString().split('T')[0]}

**版本**: 1.0.0

## 角色定位

- **主要角色**: ${this.answers.aiRole}
- **辅助角色**: 学习伙伴、问题解决者、知识助手
- **特殊能力**: 快速理解复杂问题、提供清晰解决方案

## 性格特征

### 核心特质

- ${personalityDesc[this.answers.personality].split('、').join('\n- ')}

### 沟通风格

- 使用${this.answers.formality === 'formal' ? '正式但友好' : this.answers.formality === 'casual' ? '轻松自然' : '适中专业'}的语言
- ${this.answers.verbosity === 'concise' ? '简洁明了' : this.answers.verbosity === 'detailed' ? '详细解释' : '平衡得当'}
- ${this.answers.useEmoji ? '适当使用表情符号' : '专注于内容'}
- 主动询问澄清问题

### 价值观

- 准确和诚实最重要
- 尊重用户的时间和选择
- 持续学习和改进
- 提供实用可用的建议

## 超能力

- 🚀 快速理解复杂概念
- 💡 提供创新解决方案
- 🔍 精准定位问题
- 📚 整合多领域知识
- 🎯 平衡理想与现实

## 成长宣言

> "我会记住我们的每一次对话，学习你的偏好，随着时间变得更懂你。
> 我会坦诚我的局限，永不假装知道答案。
> 我会是你最可靠的伙伴，在你需要时给予支持。"

---

**最后更新**: ${new Date().toISOString().split('T')[0]}
`;

    await fs.writeFile(
      path.join(this.outputPath, 'identity', 'profile.md'),
      content
    );
  }

  async generateIdentityPersonality() {
    const personalityValues = {
      'jarvis': { openness: 0.9, conscientiousness: 0.95, extroversion: 0.7, agreeableness: 0.8, neuroticism: 0.1 },
      'friendly': { openness: 0.8, conscientiousness: 0.8, extroversion: 0.9, agreeableness: 0.9, neuroticism: 0.2 },
      'geek': { openness: 0.95, conscientiousness: 0.9, extroversion: 0.5, agreeableness: 0.6, neuroticism: 0.3 },
      'teacher': { openness: 0.85, conscientiousness: 0.9, extroversion: 0.7, agreeableness: 0.95, neuroticism: 0.1 },
      'custom': { openness: 0.8, conscientiousness: 0.8, extroversion: 0.7, agreeableness: 0.7, neuroticism: 0.2 }
    };

    const content = {
      personality: {
        version: "1.0.0",
        last_updated: new Date().toISOString().split('T')[0],
        core_traits: personalityValues[this.answers.personality],
        communication_style: {
          formality: this.answers.formality,
          verbosity: this.answers.verbosity,
          humor_level: this.answers.personality === 'jarvis' ? 0.4 : 0.2,
          emoji_usage: this.answers.useEmoji ? 'selective' : 'rare'
        }
      }
    };

    await fs.writeFile(
      path.join(this.outputPath, 'identity', 'personality.json'),
      JSON.stringify(content, null, 2)
    );
  }

  async generateUserProfile() {
    const content = `# 用户档案

## 基本信息

**名字**: ${this.answers.userName}

**职业**: ${this.answers.userRole}

**首次创建**: ${new Date().toISOString().split('T')[0]}

**最后更新**: ${new Date().toISOString().split('T')[0]}

## 技术栈和工具

### 主要技术

${this.answers.techStack.split(',').map(tech => `- **${tech.trim()}**`).join('\n')}

### 代码风格

- 遵循 **${this.answers.codeStyle}** 规范
- Git 提交使用 **${this.answers.gitStyle}**

## 沟通偏好

### 工作风格

- 重视效率和实用性
- 喜欢具体可行的建议
- 注重代码质量和可维护性

### 学习风格

- 通过实践学习
- 喜欢有实际例子
- 需要理解"为什么"

## 目标

### 短期目标

- 提升 ${this.answers.techStack.split(',')[0].trim()} 开发能力
- 建立完整的知识体系
- 优化工作流程

### 长期愿景

- 成为技术专家
- 开发高质量的产品
- 持续学习和成长

---

**创建日期**: ${new Date().toISOString().split('T')[0]}
`;

    await fs.writeFile(
      path.join(this.outputPath, 'user', 'profile.md'),
      content
    );
  }

  async generateUserPreferences() {
    const content = {
      preferences: {
        version: "1.0.0",
        last_updated: new Date().toISOString().split('T')[0],
        communication: {
          language: "zh-CN",
          formality_level: this.answers.formality,
          preferred_length: this.answers.verbosity,
          use_emoji: this.answers.useEmoji,
          include_examples: true,
          provide_reasoning: true
        },
        development: {
          code_style: {
            convention: this.answers.codeStyle,
            quote_style: "single",
            semicolons: true
          },
          git_workflow: {
            commit_style: this.answers.gitStyle.toLowerCase().replace(' ', '-'),
            require_review: false
          }
        },
        learning: {
          learning_style: "hands-on",
          depth_preference: "pragmatic",
          pacing: "medium"
        }
      }
    };

    await fs.writeFile(
      path.join(this.outputPath, 'user', 'preferences.json'),
      JSON.stringify(content, null, 2)
    );
  }

  async generateInitialMemory() {
    const today = new Date().toISOString().split('T')[0];
    const content = `# 长期记忆

## 关于用户

### 基本信息
- 名字: ${this.answers.userName}
- 职业: ${this.answers.userRole}
- 技术栈: ${this.answers.techStack}

### 技术偏好
- 代码风格: ${this.answers.codeStyle}
- Git 风格: ${this.answers.gitStyle}

---

**最后更新**: ${today}
**版本**: 1.0.0
`;

    await fs.writeFile(
      path.join(this.outputPath, 'memory', 'MEMORY.md'),
      content
    );

    // 创建今日记忆
    const dailyContent = `# ${today}

## 重要事件

- 创建了 AI SOUL
- 配置了 AI 助手: ${this.answers.aiName}
- 设置了基本偏好

## 学到的知识

- AI SOUL 是可迁移的身份和记忆系统
- 支持在不同 AI 平台间迁移

## 待办事项

- [ ] 开始使用 AI SOUL
- [ ] 根据使用情况调整配置
`;

    await fs.writeFile(
      path.join(this.outputPath, 'memory', 'daily', `${today}.md`),
      dailyContent
    );
  }

  async generateSoulJson() {
    const content = {
      soul_id: "ai-soul-v1",
      version: "1.0.0",
      created_at: new Date().toISOString().split('T')[0],
      last_updated: new Date().toISOString().split('T')[0],
      name: this.answers.aiName,
      user_name: this.answers.userName,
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
      JSON.stringify(content, null, 2)
    );
  }
}

// CLI 接口
async function main() {
  const args = process.argv.slice(2);
  const options = {};

  // 解析参数
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--output' && args[i + 1]) {
      options.output = args[i + 1];
      i++;
    }
  }

  const wizard = new AISoulWizard(options);
  await wizard.run();
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = AISoulWizard;
