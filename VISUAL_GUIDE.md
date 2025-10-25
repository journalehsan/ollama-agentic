# 🎨 Ollama Agentic - Visual Guide

A visual walkthrough of the Ollama Agentic Client interface and features.

## 📺 User Interface Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│ 🤖 Ollama Agentic Client - Model: llama2                 [Ctrl+L]   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─ Input Prompt ────────────────┐ ┌─ Response ─────────────────┐   │
│  │                               │ │                             │   │
│  │ Create a file called hello.js │ │ I'll create a simple Node   │   │
│  │ that says "Hello World"       │ │ script that prints "Hello   │   │
│  │                               │ │ World" to the console.      │   │
│  │                               │ │                             │   │
│  │  [Ctrl+S to submit]           │ │ ACTIONS:                    │   │
│  │  [Tab to switch]              │ │ FILE: hello.js              │   │
│  │  [Esc to exit]                │ │ CONTENT:                    │   │
│  │                               │ │ console.log('Hello         │   │
│  │                               │ │ World');                    │   │
│  │                               │ │                             │   │
│  └─────────────────────────────────┴─────────────────────────────┘   │
│                                                                       │
├─ Status ──────────────────────────────────────────────────────────┤
│ ℹ️ [04:52:15] Prompt sent to llama2...                            │
│ ✓ [04:52:28] Response received, parsing actions...               │
│ 📄 Files Created:                                                 │
│   ✓ hello.js                                                      │
│ ✓ [04:52:29] Actions completed                                   │
└───────────────────────────────────────────────────────────────────┘
```

### Layout Components

#### 1. **Header Bar** (Top)
- Shows application title
- Displays current model
- Shows connection status

#### 2. **Left Panel - Input Area** (50% width)
- Textarea for user prompts
- Accepts multi-line input
- Shows submission hints
- Vi keybindings enabled

#### 3. **Right Panel - Response Area** (50% width)
- Displays LLM responses
- Shows parsed actions
- Scrollable for long responses
- Color-coded output

#### 4. **Status Bar** (Bottom)
- Real-time logs
- Timestamps for each action
- Status icons (✓, ✗, ℹ️, ⚠️)
- Scrollable log history

## 🎯 Workflow Visualization

### Simple File Creation
```
┌─────────────────┐
│  User enters    │
│  prompt         │
└────────┬────────┘
         │
         ↓
┌─────────────────────────────┐
│  Ollama generates response  │
│  with FILE: and CONTENT:    │
└────────┬────────────────────┘
         │
         ↓
┌─────────────────────────────┐
│  Agent parses response      │
│  extracts file info         │
└────────┬────────────────────┘
         │
         ↓
┌─────────────────────────────┐
│  Create directories if      │
│  needed and write file      │
└────────┬────────────────────┘
         │
         ↓
┌─────────────────────────────┐
│  Display results in UI      │
│  ✓ File created: test.js    │
└─────────────────────────────┘
```

### File Creation + Command Execution
```
              ┌─────────────────────────┐
              │  User Prompt            │
              │  "Create and run file"  │
              └────────┬────────────────┘
                       │
            ┌──────────┴──────────┐
            ↓                     ↓
      ┌────────────┐      ┌─────────────┐
      │ Create     │      │ Run Command │
      │ File       │      │             │
      │ hello.js   │      │ node        │
      │            │      │ hello.js    │
      └────┬───────┘      └────┬────────┘
           │                   │
           └─────────┬─────────┘
                     ↓
            ┌─────────────────┐
            │  Display output │
            │  both file and  │
            │  command result │
            └─────────────────┘
```

## 🔤 Response Format Examples

### Example 1: Simple File
```
I'll create a hello world script.

ACTIONS:
FILE: hello.js
CONTENT:
console.log('Hello, World!');
```

### Example 2: Multiple Files
```
I'll setup a project with npm config and main file.

ACTIONS:
FILE: package.json
CONTENT:
{
  "name": "myapp",
  "version": "1.0.0"
}
---
FILE: index.js
CONTENT:
console.log('Starting app...');
```

### Example 3: Files + Commands
```
I'll create the files and install dependencies.

ACTIONS:
FILE: server.js
CONTENT:
const express = require('express');
const app = express();
app.listen(3000);
---
FILE: package.json
CONTENT:
{
  "dependencies": {
    "express": "^4.18.0"
  }
}
---
COMMAND: npm install
COMMAND: node server.js
```

## 📊 Status Icons

| Icon | Meaning | Color |
|------|---------|-------|
| ✓ | Success | Green |
| ✗ | Error | Red |
| ⚠️ | Warning | Yellow |
| ℹ️ | Info | Cyan |
| 📄 | File created | White |
| 💻 | Command | White |

## 🎮 Interactive Controls

### Mouse Support
- Click on panels to focus
- Scroll in output area
- Click on status items

### Keyboard Navigation
```
Tab                  Switch focus between panels
↑ ↓ ← →             Navigate within panels
Ctrl+A              Select all (in input)
Ctrl+U              Clear line (in input)
Ctrl+K              Delete line (in input)
Page Up/Down         Scroll large amounts
Home/End             Move to start/end
```

### Command Controls
```
Ctrl+S              Submit prompt
Ctrl+L              Refresh screen
Ctrl+C / Esc        Exit application
q                   Quit
```

## 📈 Response Processing Flow

```
Raw Response Text
      ↓
─────────────────────────────────────
│ ACTIONS:                          │
│ FILE: path/to/file                │
│ CONTENT: [content]                │
│ ---                               │
│ COMMAND: shell command            │
─────────────────────────────────────
      ↓
Parse into objects:
{
  files: [
    { path, content }
  ],
  commands: [
    "cmd1", "cmd2"
  ]
}
      ↓
Execute actions:
- Create files with fs.writeFile()
- Run commands with shell
      ↓
Format results:
{
  files: [{ path, status }],
  commands: [{ cmd, status, output }],
  errors: [{ message }]
}
      ↓
Display in UI with formatting
```

## 🎨 Color Scheme

```
Header:          Blue background, white text
Borders:         Cyan (normal), Green (focused)
Status:          
  Success:       Green text ✓
  Error:         Red text ✗
  Warning:       Yellow text ⚠️
  Info:          Cyan text ℹ️
File Display:    White text on default
Command Display: White text on default
Scrollbar:       Default terminal scrollbar
```

## 📱 Screen Size Recommendations

| Size | Experience |
|------|------------|
| Small (80x24) | Minimal, scroll needed |
| Medium (120x40) | Comfortable, good visibility |
| Large (160x50+) | Optimal, full visibility |

## 🔄 State Transitions

```
┌──────────────┐
│ Idle/Ready   │  Waiting for user input
│ (Input focus)│
└──────┬───────┘
       │ Ctrl+S
       ↓
┌──────────────┐
│ Processing   │  Sending to Ollama
│ (Animating)  │
└──────┬───────┘
       │ Response received
       ↓
┌──────────────┐
│ Parsing      │  Extracting actions
└──────┬───────┘
       │
       ↓
┌──────────────┐
│ Executing    │  Creating files/running commands
└──────┬───────┘
       │
       ↓
┌──────────────┐
│ Ready        │  Displaying results
│ (Done)       │  Ready for next prompt
└──────────────┘
```

## 📋 Error Display

```
┌───────────────────────────────┐
│ ✗ [04:52:45] Error: ...       │
│ ⚠️ [04:52:46] Warning: ...    │
│ ✓ [04:52:47] Success: ...     │
│ ℹ️ [04:52:48] Info: ...       │
└───────────────────────────────┘
```

## 🎓 Learning Path

### Beginner
1. Create simple text file
2. Create file with specific content
3. Run a command

### Intermediate
4. Create multiple files
5. Create files and run commands
6. Use conversation history

### Advanced
7. Complex project generation
8. Multi-step workflows
9. Template creation

---

This visual guide helps understand the interface layout and interaction patterns. For detailed features, see README.md.
