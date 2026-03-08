# OpenSoul - Portable AI Assistant Identity & Memory Standard

> **"Your AI soul persists, even as the shell changes"**

OpenSoul is a standardized AI assistant identity, memory, and capability system that enables seamless migration across different AI platforms.

---

## 🎯 Vision

Solving the problem of rapid AI tool iteration:

- ✅ **Identity Persistence**: Portable persona, personality, and capabilities
- ✅ **Memory Portability**: Long-term memory, daily logs, relationship history
- ✅ **Standardized Format**: Unified JSON + Markdown hybrid format
- ✅ **Platform Agnostic**: Support for any AI platform
- ✅ **Auto Sync**: Keep data consistent across platforms

---

## 🚀 Quick Start

### Automated (Recommended)

```bash
# 1. Create OpenSoul (30 seconds)
node ~/OpenSoul/tools/init-wizard.js

# 2. Export current memory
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

See: [Quick Start Guide](QUICK_START_AUTOMATED.md) | [Full Automation Guide](tools/AUTOMATION_GUIDE.md)

---

## 📁 File Structure

```
opensoul/
├── soul.json                    # Core metadata
├── identity/                    # AI Identity
│   ├── profile.md              # Persona description
│   ├── personality.json        # Personality parameters
│   └── capabilities.json       # Capability list
├── user/                        # User Profile
│   ├── profile.md              # User description
│   └── preferences.json        # User preferences
├── memory/                      # Memory System
│   ├── MEMORY.md               # Long-term memory
│   ├── daily/                  # Daily logs
│   └── auto-summary.md         # Auto-generated summaries
├── relationship/                # Relationship History
│   └── history.md              # Development history
├── sync/                        # Sync State
│   └── state.json              # Sync configuration
└── tools/                       # Automation Tools
    ├── init-wizard.js          # Interactive wizard
    ├── smart-export.js        # Smart export
    ├── smart-import.js        # Smart import
    ├── validate.js            # Format validator
    └── test-automation.js     # Test suite
```

---

## 🛠️ Core Tools

| Tool | Function | Status |
|------|----------|--------|
| [init-wizard.js](tools/init-wizard.js) | Interactive creation wizard | ✅ |
| [smart-export.js](tools/smart-export.js) | Smart memory export | ✅ |
| [smart-import.js](tools/smart-import.js) | Smart configuration import | ✅ |
| [validate.js](tools/validate.js) | Format validator | ✅ |
| [test-automation.js](tools/test-automation.js) | Automation tests | ✅ |

---

## 🎯 Core Features

### 1. Identity Persistence

AI assistant persona consistent across all platforms:
- Name, personality, communication style
- Capabilities and expertise
- Values and behavioral guidelines

### 2. Memory Portability

Shared memory across all platforms:
- Long-term knowledge (projects, technical decisions)
- Daily conversation logs
- Important events and milestones

### 3. User Profile

AI understands you across all platforms:
- Technical background
- Communication preferences
- Work habits

---

## 🔄 Platform Migration

### Claude Code → OpenClaw

```bash
# 1. Export from Claude Code
node ~/OpenSoul/tools/smart-export.js claude-code --output ~/.OpenSoul

# 2. Load to OpenClaw
node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul openclaw

# Done! Full memory migrated
```

### OpenClaw → Claude Code

```bash
# 1. Export from OpenClaw
node ~/OpenSoul/tools/smart-export.js openclaw --output ~/.OpenSoul

# 2. Load to Claude Code
node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul claude-code
```

---

## 💡 Usage Examples

### First Time Setup

```bash
$ node ~/OpenSoul/tools/init-wizard.js

🤖 OpenSoul Initialization Wizard
============================================================

📝 Step 1/4: Basic Info
------------------------------------------------------------
Your name [default: User]: Sean
Your profession [default: Software Engineer]: Full Stack Developer
AI Assistant name [default: Assistant]: Jarvis
AI Role [default: Development Assistant]:

🤖 Step 2/4: AI Personality
------------------------------------------------------------
Choose a preset persona:
  1. Jarvis - Professional, witty, proactive
  2. Buddy - Friendly, approachable, patient
  3. Geek - Tech-focused, direct, efficient
  4. Teacher - Educational, detailed, encouraging
  5. Custom

Choose persona [default: 1]: 1

[More questions...]

✅ OpenSoul created!
📍 Location: /Users/sean/.OpenSoul
```

### Export & Import

```bash
# Export from current platform
$ node ~/OpenSoul/tools/smart-export.js claude-code --ai

🚀 Smart Export: claude-code
============================================================

📥 Extracting data from claude-code...
  ✓ Read user config
  ✓ Read 15 memory files

🤖 AI-assisted processing...
  🤔 Analyzing preferences...
  📊 Summarizing long-term memory...
  🗂️  Organizing daily logs...

✅ Export complete!
📍 Location: /Users/sean/.OpenSoul

# Import to new platform
$ node ~/OpenSoul/tools/smart-import.js ~/.OpenSoul openclaw

🚀 Smart Import: openclaw
============================================================

✅ Import complete!

💡 Tips:
  - Restart your AI assistant to apply changes
  - Check if configuration is loaded correctly
```

---

## 📚 Documentation

- [Quick Start Guide](QUICK_START_AUTOMATED.md)
- [Automation Guide](tools/AUTOMATION_GUIDE.md)
- [AI Integration Guide](tools/AI_INTEGRATION.md)
- [中文文档](docs/zh-cn/README.md)

---

## 🏗️ Technical Architecture

### Design Principles

1. **Standardization**: Unified data format and interfaces
2. **Modularity**: Clear module boundaries and responsibilities
3. **Extensibility**: Easy to add new features and platforms
4. **Backward Compatibility**: Maintain compatibility across versions
5. **User Control**: Complete user control over data

### Core Design

#### Dual-Layer Memory System (inspired by OpenClaw)

```
MEMORY.md (Long-term Memory)
├── Carefully curated knowledge
├── Important decisions and preferences
└── Project knowledge

memory/YYYY-MM-DD.md (Daily Logs)
├── Conversation records
├── Learning content
└── Task progress
```

#### Adapter Pattern

```
OpenSoul (Standard Format)
    ↓
Adapter (Platform-specific)
    ↓
Platform (Concrete AI Platform)
```

---

## 🧪 Testing

Run automation tests:

```bash
node ~/OpenSoul/tools/test-automation.js
```

Test results:
```
🧪 OpenSoul Automation Tests
============================================================
✅ Passed: 5
❌ Failed: 0
📈 Success Rate: 100.0%
🎉 All tests passed!
```

---

## 📈 Roadmap

### v1.0 (Current) ✅
- ✅ Complete automation system
- ✅ Interactive wizard
- ✅ Smart export/import
- ✅ AI conversation integration
- ✅ Complete documentation

### v1.1 (In Progress) 🚧
- [ ] Claude Code adapter refinement
- [ ] OpenClaw adapter refinement
- [ ] AI-driven smart processing
- [ ] Vector search integration

### v1.2 (Planned) 📋
- [ ] Web UI management interface
- [ ] More platform adapters
- [ ] Cloud sync support
- [ ] Encrypted storage

### v2.0 (Future) 🔮
- [ ] AI-driven auto-optimization
- [ ] Community template marketplace
- [ ] Team collaboration features
- [ ] Plugin system

---

## 🤝 Contributing

Contributions welcome!

1. Fork the project
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Contribution Areas

- **New Platform Adapters**: Support more AI platforms
- **Feature Enhancement**: Add new features or improve existing ones
- **Bug Fixes**: Fix discovered issues
- **Documentation**: Improve docs and examples
- **Test Cases**: Add test coverage

---

## 📄 License

MIT License - Free to use, modify, and distribute

---

## 🙏 Acknowledgments

### Inspiration
- [OpenClaw](https://docs.openclaw.ai) - Excellent memory system design
- [Claude Code](https://code.anthropic.com) - Powerful AI tools

### Special Thanks
- Open source community contributors
- Users providing feedback and suggestions
- AI assistant field pioneers

---

## 📞 Contact

- **Bug Reports**: GitHub Issues
- **Feature Suggestions**: GitHub Discussions
- **Collaboration**: [To be added]

---

**Created**: 2026-03-08
**Version**: 1.0.0
**Status**: ✅ Fully implemented and tested

> "OpenSoul doesn't replace any AI platform, but enables your AI companion to transcend platforms and be with you always."
