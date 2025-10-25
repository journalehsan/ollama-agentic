# 📑 Project Manifest

## Overview
**Ollama Agentic Client** - A simple terminal UI application that acts as an intelligent agent for your local Ollama LLM instance. Create files and execute commands using natural language.

**Version**: 1.0.0  
**Status**: Production Ready ✅  
**License**: MIT  

---

## 📂 Project Files

### 🚀 Core Application Files

| File | Lines | Purpose |
|------|-------|---------|
| **index.js** | ~150 | Main entry point, orchestrates all components |
| **ollama-client.js** | ~50 | Ollama API wrapper (chat, generate, models) |
| **agent.js** | ~180 | Action parser and executor (files/commands) |
| **tui.js** | ~130 | Terminal UI using blessed framework |

### 📚 Documentation Files

| File | Purpose | Read Time |
|------|---------|-----------|
| **README.md** | Complete documentation, API reference, troubleshooting | 15 min |
| **QUICKSTART.md** | Get running in 5 minutes | 5 min |
| **EXAMPLES.md** | Practical usage examples and patterns | 10 min |
| **DEVELOPMENT.md** | Developer guide for extending the project | 20 min |
| **SUMMARY.md** | Project overview and architecture | 15 min |
| **VISUAL_GUIDE.md** | UI layout and interaction visual guide | 10 min |

### ⚙️ Configuration Files

| File | Purpose |
|------|---------|
| **package.json** | Project metadata and dependencies |
| **config.example.js** | Configuration template for customization |
| **.npmrc** | NPM configuration settings |
| **.gitignore** | Git ignore patterns |

### 🔧 Utility Scripts

| File | Purpose |
|------|---------|
| **verify-setup.js** | Setup verification tool (checks Node.js, Ollama, dependencies) |

---

## 🎯 Quick Navigation

### I want to...

- **Get Started**: Read [QUICKSTART.md](./QUICKSTART.md) - 5 minutes
- **Understand the App**: Read [SUMMARY.md](./SUMMARY.md) - 15 minutes
- **See Examples**: Read [EXAMPLES.md](./EXAMPLES.md) - 10 minutes
- **View UI Guide**: Read [VISUAL_GUIDE.md](./VISUAL_GUIDE.md) - 10 minutes
- **Full Documentation**: Read [README.md](./README.md) - 15 minutes
- **Develop/Extend**: Read [DEVELOPMENT.md](./DEVELOPMENT.md) - 20 minutes
- **Verify Setup**: Run `node verify-setup.js` - 1 minute

---

## 📦 Dependencies

```json
{
  "zx": "^7.2.3",        // Shell scripting
  "axios": "^1.6.5",     // HTTP client
  "blessed": "^0.1.81",  // Terminal UI
  "chalk": "^5.3.0"      // Terminal colors
}
```

Total Packages: 81  
Total Size: ~100 MB (with node_modules)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js v18+
- Ollama running locally
- A model downloaded (e.g., `ollama pull llama2`)

### 2. Setup
```bash
npm install           # Install dependencies
node verify-setup.js  # Verify everything works
```

### 3. Run
```bash
npm start                    # Uses default model (llama2)
node index.js mistral        # Use different model
node index.js llama2 /tmp    # Specify working directory
```

### 4. Use
- Type prompt in left panel
- Press `Ctrl+S` to submit
- View response on right
- See results in bottom panel

---

## 📋 File Format Guide

### Response Format
The agent expects responses with this format:

```
[Explanation text]

ACTIONS:
FILE: path/to/file1
CONTENT:
[file content here]
---
FILE: path/to/file2
CONTENT:
[more content]
---
COMMAND: npm install
COMMAND: node script.js
```

### Key Markers
- `ACTIONS:` - Start of actions section
- `FILE:` - File path to create
- `CONTENT:` - File content (multiline until `---`)
- `COMMAND:` - Shell command to execute
- `---` - Separator between files

---

## 🎮 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl+S` | Submit prompt |
| `Tab` | Switch focus |
| `Ctrl+L` | Refresh screen |
| `Esc` / `q` | Exit |
| `↑↓←→` | Navigate |
| `Page Up/Down` | Scroll |

---

## 🔍 File Reference

### Core Modules

**ollama-client.js**
- Handles Ollama API communication
- Methods: `generate()`, `chat()`, `listModels()`, `checkHealth()`
- Uses axios for HTTP requests

**agent.js**
- Parses LLM responses
- Extracts FILE and COMMAND actions
- Executes file creation and shell commands
- Formats results for display

**tui.js**
- Creates terminal UI using blessed
- Split-screen layout (input | output)
- Status/log panel at bottom
- Handles keyboard and mouse input

**index.js**
- Main application class
- Initializes components
- Manages conversation history
- Coordinates between modules

### Documentation

All documentation files are in Markdown format (.md) and can be read in any text editor or viewed in the terminal using:
```bash
cat README.md
less QUICKSTART.md
```

---

## 🏗️ Architecture

```
User Input
    ↓
TUI (blessed)
    ↓
index.js (OllamaAgentic)
    ↓
[Split Path]
    ├→ Ollama Client (API)
    │   ↓
    │ Ollama Service
    │
    └→ Agent Parser
        ├→ Parse Response
        ├→ Create Files (fs)
        └→ Run Commands (zx)
    ↓
TUI Output
    ↓
User sees results
```

---

## 📊 Statistics

| Metric | Value |
|--------|-------|
| Core JS Files | 4 |
| Documentation Files | 6 |
| Config/Setup Files | 3 |
| Utils/Scripts | 1 |
| Total Lines of Code | ~500 |
| Total Documentation | ~2500 lines |
| Supported Models | Any Ollama model |
| Platforms | macOS, Linux, Windows (with WSL) |

---

## 🐛 Troubleshooting Quick Links

| Issue | Solution |
|-------|----------|
| Can't connect to Ollama | See README.md "Troubleshooting" |
| Model not found | Run `ollama pull llama2` |
| Files not created | Check write permissions, see DEVELOPMENT.md |
| Slow responses | Try smaller model: `node index.js neural-chat` |
| UI broken | Press `Ctrl+L` to refresh |

---

## 🎓 Learning Resources

### Getting Started Path
1. QUICKSTART.md - Get it running
2. VISUAL_GUIDE.md - Understand the UI
3. EXAMPLES.md - Learn by example
4. README.md - Full reference

### For Developers
1. SUMMARY.md - Architecture overview
2. DEVELOPMENT.md - Code structure
3. Source code comments - Implementation details

---

## 🔄 Version History

### v1.0.0 (Oct 2025) - Initial Release
- ✅ Interactive TUI
- ✅ File creation
- ✅ Command execution
- ✅ Conversation history
- ✅ Multi-model support
- ✅ Comprehensive documentation

---

## 📬 Support & Contribution

### For Issues
1. Check TROUBLESHOOTING in README.md
2. Run verify-setup.js to diagnose
3. Check status messages in UI

### For Contributions
1. Read DEVELOPMENT.md for guidelines
2. Follow code style in existing files
3. Add tests for new features
4. Update documentation

---

## 🎯 Next Steps

### First Time Users
1. Run `node verify-setup.js` to check setup
2. Read QUICKSTART.md (5 minutes)
3. Try `npm start`
4. Enter a simple prompt: "Create a hello.js file"

### Intermediate Users
1. Read EXAMPLES.md for inspiration
2. Try more complex prompts
3. Use conversation history
4. Explore different models

### Advanced Users
1. Read DEVELOPMENT.md
2. Customize config.js
3. Extend Agent class
4. Create custom action handlers

---

## 📄 License

MIT License - Use freely in personal and commercial projects

---

## 🙏 Acknowledgments

Built with:
- [Ollama](https://ollama.ai) - Local LLM inference
- [blessed](https://github.com/chjj/blessed) - Terminal UI
- [zx](https://github.com/google/zx) - Shell scripting
- [axios](https://axios-http.com/) - HTTP client
- [chalk](https://github.com/chalk/chalk) - Terminal colors

---

**Happy coding! 🚀**

*Last updated: October 25, 2025*
