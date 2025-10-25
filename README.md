# 🤖 Ollama Agentic Client

A simple, interactive terminal UI application that acts as an intelligent agent for your local Ollama instance. It can create files and execute commands based on natural language prompts.

## Features

- **Interactive TUI**: Split-screen terminal interface for seamless interaction
- **File Creation**: Automatically create files with generated content
- **Command Execution**: Run shell commands directly from prompts
- **Conversation History**: Maintains context across multiple prompts
- **Real-time Feedback**: Live status updates and execution results

## Prerequisites

1. **Node.js**: v18+ (for ES modules support)
2. **Ollama**: Running locally on `http://localhost:11434`
   - Install from: https://ollama.ai
   - Start with: `ollama serve`

3. **A Model**: Download a model first
   ```bash
   ollama pull llama2
   ```

## Installation

```bash
cd /home/ehsator/Documents/GitHub/ollama-agentic
npm install
```

## Usage

### Start the Application

```bash
# Using default model (llama2) in current directory
node index.js

# Or specify a different model
node index.js mistral

# Or specify model and working directory
node index.js llama2 /path/to/workdir
```

### Inside the TUI

- **Left Panel**: Enter your prompt here
- **Right Panel**: View the model's response and execution results
- **Bottom Panel**: Status logs and information

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl+S` | Submit prompt |
| `Tab` | Switch focus between panels |
| `Ctrl+L` | Refresh screen |
| `Esc` / `q` / `Ctrl+C` | Exit application |

## How It Works

### Prompt Format

The agent understands prompts and responds with structured actions:

```
I'll create a simple web server

ACTIONS:
FILE: server.js
CONTENT:
const http = require('http');
const server = http.createServer((req, res) => {
  res.end('Hello World');
});
server.listen(3000);
---
COMMAND: node server.js
```

### Supported Actions

1. **FILE Creation**
   ```
   FILE: path/to/file.ext
   CONTENT:
   [file content here - can be multiline]
   ```

2. **COMMAND Execution**
   ```
   COMMAND: npm install
   COMMAND: node script.js
   ```

3. **Separator**: Use `---` to separate multiple file/command definitions

## Example Prompts

### Create a React App Starter
```
Create a simple React component setup with package.json and a basic App.jsx
```

### Create a Python Script
```
Create a Python script that reads a CSV and prints statistics
```

### Setup a Node Project
```
Initialize a Node.js project with TypeScript configuration
```

## Project Structure

```
ollama-agentic/
├── package.json          # Dependencies and metadata
├── index.js             # Main entry point
├── ollama-client.js     # Ollama API wrapper
├── agent.js             # Action parser and executor
├── tui.js               # Terminal UI using blessed
└── README.md            # This file
```

## API Reference

### OllamaClient

```javascript
import OllamaClient from './ollama-client.js';

const client = new OllamaClient('http://localhost:11434');

// Generate text
const response = await client.generate('llama2', 'Hello, world!');

// Chat with history
const messages = [
  { role: 'user', content: 'Who are you?' },
];
const reply = await client.chat('llama2', messages);

// List available models
const models = await client.listModels();

// Check connection
const isHealthy = await client.checkHealth();
```

### Agent

```javascript
import Agent from './agent.js';

const agent = new Agent('/path/to/workdir');

// Parse response
const actions = agent.parseResponse(response);
// Returns: { files: [], commands: [], message: '' }

// Execute actions
const results = await agent.executeActions(actions);

// Format results
const formatted = agent.formatResults(results);
```

## Configuration

### Available Models

You can use any model available in your Ollama installation:

- `llama2` - Fast, good for general tasks (default)
- `mistral` - Larger, better reasoning
- `neural-chat` - Good for conversations
- `dolphin-mixtral` - Excellent for coding

Pull a model:
```bash
ollama pull mistral
```

## Troubleshooting

### Connection Error
**Error**: "Cannot connect to Ollama at http://localhost:11434"

**Solution**:
```bash
# Start Ollama in a new terminal
ollama serve
```

### Model Not Found
**Warning**: "Model 'llama2' not found"

**Solution**:
```bash
# Pull the model first
ollama pull llama2
```

### Slow Responses
- Use a smaller model like `neural-chat` or `mistral-openorca`
- Increase Ollama's context window if you have enough RAM

### File Permissions Error
Ensure you have write permissions in the working directory:
```bash
ls -ld /path/to/workdir
chmod u+w /path/to/workdir
```

## Limitations

- Commands are executed in the shell (be cautious with untrusted prompts)
- Large models may be slow depending on your hardware
- File paths are relative to the working directory
- No built-in sandboxing - use with caution in production

## Development

### Running with Dev Mode
```bash
node index.js --dev
```

### Adding Custom Parsers

Extend the `Agent` class in `agent.js`:

```javascript
class Agent {
  parseCustomActions(response) {
    // Custom parsing logic
  }
}
```

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!
