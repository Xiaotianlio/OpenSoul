# OpenSoul

> **Portable AI Assistant Identity & Memory Standard**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/Xiaotianlio/OpenSoul)
[![Tests](https://img.shields.io/badge/tests-passing-brightgreen.svg)](https://github.com/Xiaotianlio/OpenSoul)

**English** | [中文文档](README.md)

---

## 🎯 What is OpenSoul?

OpenSoul is a standardized system that makes AI assistant identity and memory portable across different AI platforms. It ensures that your AI companion's "soul" persists, even as you switch between AI tools.

### Why OpenSoul?

- **Rapid AI Tool Iteration**: New AI tools emerge constantly
- **Platform Lock-in**: Don't want to rebuild relationships from scratch
- **Memory Loss**: Valuable conversations and preferences lost when switching
- **Inconsistent Experience**: Different personalities across platforms

OpenSoul solves all these problems.

---

## 🚀 Quick Start

### 30-Second Setup

```bash
# 1. Create OpenSoul
node ~/OpenSoul/tools/init-wizard.js

# 2. Export memory
node ~/OpenSoul/tools/smart-export.js claude-code --ai

# 3. Load to new platform
node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul openclaw
```

### Or Use AI Conversation

```
User: Help me create an OpenSoul
User: Export our conversation
User: Sync to OpenClaw
```

**That's it!** Your AI identity and memory are now portable.

---

## ✨ Key Features

### 🎭 Identity Persistence
- Consistent AI persona across all platforms
- Personality, capabilities, and communication style
- Values and behavioral guidelines

### 🧠 Memory Portability
- Long-term knowledge and project context
- Daily conversation logs
- Important decisions and milestones

### 👤 User Profile
- Your technical background
- Communication preferences
- Work habits and style

### 🔄 Platform Agnostic
- Works with any AI platform
- Standardized format (JSON + Markdown)
- Easy migration and sync

---

## 📖 Documentation

- [Quick Start Guide](QUICK_START_AUTOMATED.md)
- [Automation Guide](tools/AUTOMATION_GUIDE.md)
- [AI Integration](tools/AI_INTEGRATION.md)
- [中文文档](docs/zh-cn/README.md)

---

## 🛠️ Tools

| Tool | Description |
|------|-------------|
| [init-wizard.js](tools/init-wizard.js) | Interactive creation wizard |
| [smart-export.js](tools/smart-export.js) | Smart memory export |
| [smart-import.js](tools/smart-import.js) | Smart configuration import |
| [validate.js](tools/validate.js) | Format validator |

---

## 🎯 Use Cases

### Switch AI Platforms

```
Claude Code → OpenSoul → OpenClaw
```

Your AI companion remembers everything!

### Multi-Platform Sync

Keep your AI identity consistent across:
- Claude Code
- OpenClaw
- Future platforms

### Backup & Restore

Never lose your AI relationship:
- Export to OpenSoul format
- Backup to Git
- Restore anytime, anywhere

---

## 🏗️ Architecture

```
OpenSoul Standard
├── Identity System
│   ├── Persona (profile.md)
│   ├── Personality (personality.json)
│   └── Capabilities (capabilities.json)
├── User System
│   ├── Profile (profile.md)
│   └── Preferences (preferences.json)
├── Memory System
│   ├── Long-term (MEMORY.md)
│   └── Daily Logs (daily/)
└── Relationship System
    └── History (history.md)
```

---

## 🧪 Testing

```bash
node ~/OpenSoul/tools/test-automation.js
```

All tests passing ✅

---

## 🤝 Contributing

Contributions welcome! See [Contributing Guide](CONTRIBUTING.md)

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

---

## 🙏 Acknowledgments

- [OpenClaw](https://docs.openclaw.ai) - Inspiration for dual-layer memory system
- [Claude Code](https://code.anthropic.com) - Powerful AI development environment

---

**Made with ❤️ by the OpenSoul community**

> "Your AI soul persists, even as the shell changes"
