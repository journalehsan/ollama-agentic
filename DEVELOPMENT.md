# 👨‍💻 Development Guide

This guide is for developers who want to understand, modify, or extend the Ollama Agentic Client.

## Project Architecture

### Component Diagram
```
┌─────────────────────────────────────────┐
│          index.js (Main App)            │
│         - Initialize & Orchestrate      │
└──────────────┬──────────────────────────┘
               │
       ┌───────┼────────┐
       │       │        │
       ↓       ↓        ↓
   ┌───────┐┌─────────┐┌──────────────┐
   │ TUI   ││ Ollama  ││   Agent      │
   │ (UI)  ││ Client  ││ (Logic)      │
   │       ││ (API)   ││              │
   └───────┘└─────────┘└──────────────┘
       ↑        ↑           ↑
       └────────┼───────────┘
         Event Loop
```

## Module Details

### 1. index.js - Main Orchestrator

**Purpose**: Tie all components together

**Key Classes**:
- `OllamaAgentic`: Main application class

**Key Methods**:
```javascript
initialize()              // Setup connection
setupPromptHandling()     // Setup event handlers
```

**Flow**:
1. Create OllamaAgentic instance
2. Initialize Ollama connection
3. Create TUI
4. Setup prompt submission handler
5. Render UI

### 2. ollama-client.js - Ollama API Wrapper

**Purpose**: Handle communication with Ollama

**Key Class**: `OllamaClient`

**Key Methods**:
```javascript
generate(model, prompt, options)     // Generate text
chat(model, messages, options)       // Chat with history
listModels()                         // Get available models
checkHealth()                        // Verify connection
```

**API Endpoints Used**:
- `POST /api/generate` - Generate endpoint
- `POST /api/chat` - Chat endpoint
- `GET /api/tags` - List models
- `GET /` - Health check

### 3. agent.js - Agent Logic

**Purpose**: Parse responses and execute actions

**Key Class**: `Agent`

**Key Methods**:
```javascript
parseResponse(response)      // Extract actions from text
executeActions(actions)      // Create files and run commands
formatResults(results)       // Format execution results
```

**Parsing Strategy**:
- Find `ACTIONS:` marker
- Extract `FILE:` and `CONTENT:` blocks
- Extract `COMMAND:` directives
- Use `---` as separators

### 4. tui.js - Terminal UI

**Purpose**: Provide interactive interface

**Key Class**: `TUI`

**Key Methods**:
```javascript
getPrompt()              // Get user input
setResponse(text)        // Display response
log(message, type)       // Log status
onInputSubmit(callback)  // Handle submission
```

**UI Components**:
- Header box - Title and status
- Input textarea - User prompts (left, 50%)
- Output box - Response display (right, 50%)
- Status log - Execution logs (bottom, 5 lines)

## Development Workflow

### Setting Up Dev Environment

```bash
# Clone and setup
cd /home/ehsator/Documents/GitHub/ollama-agentic
npm install

# Start developing
node index.js --dev
```

### Code Style

- Use ES modules (`import`/`export`)
- Use async/await for async operations
- Add JSDoc comments for public methods
- Keep functions focused and single-purpose

### Adding a New Feature

#### Example: Add Model Selection UI

1. **Modify tui.js**:
```javascript
createModelSelector() {
  this.modelList = blessed.box({
    parent: this.screen,
    // ... box config
  });
}
```

2. **Update index.js**:
```javascript
setupModelSelection() {
  this.tui.onModelSelect((model) => {
    this.model = model;
    this.tui.updateHeader(`Model: ${model}`);
  });
}
```

3. **Test thoroughly**:
```bash
node index.js llama2
# Test model switching
```

## Extending the Agent

### Custom Action Parsers

Add support for new action types:

```javascript
// In agent.js
parseResponse(response) {
  const actions = {
    files: [],
    commands: [],
    // Add new action type
    environment: [],
  };
  
  // Parse environment variables
  if (response.includes('ENV:')) {
    // Custom parsing logic
  }
  
  return actions;
}
```

### Custom Executors

Add support for non-shell commands:

```javascript
async executeActions(actions) {
  // ... existing code ...
  
  // Add custom execution
  for (const env of actions.environment) {
    await this.setEnvironmentVariable(env);
  }
}
```

## Testing

### Manual Testing

```bash
# Test basic flow
node index.js llama2

# Test with specific directory
node index.js llama2 /tmp/test

# Test with different model
node index.js mistral
```

### Test Scenarios

1. **Connection Test**:
   - Start without Ollama running
   - Verify error message

2. **Model Test**:
   - List available models
   - Switch between models

3. **File Creation Test**:
   ```
   Create a file called test.txt with content "Hello"
   ```

4. **Command Execution Test**:
   ```
   Create a file called hello.js with console.log and run it
   ```

5. **Error Handling Test**:
   ```
   Create invalid file paths or run commands that fail
   ```

## Debugging

### Enable Debug Logging

```javascript
// In index.js or any module
const DEBUG = true;

if (DEBUG) {
  console.log('Debug info:', data);
}
```

### Check Ollama Response

```javascript
// In ollama-client.js
const response = await this.client.post('/api/chat', {
  // ... config
});
console.log('Raw response:', response.data);
```

### Monitor File Operations

```javascript
// In agent.js
const filePath = path.resolve(this.workingDir, file.path);
console.log('Writing to:', filePath);
console.log('Content length:', file.content.length);
```

## Performance Optimization

### Current Bottlenecks

1. **LLM Response Time**: Depends on model and hardware
2. **File I/O**: Minimal impact for small files
3. **UI Rendering**: Blessed handles this efficiently

### Optimization Opportunities

1. **Streaming Responses**:
```javascript
// Instead of waiting for full response, stream it
async *generateStream(model, prompt) {
  // Stream chunks as they arrive
}
```

2. **Parallel Execution**:
```javascript
// Execute non-dependent commands in parallel
await Promise.all(commands.map(cmd => executeCommand(cmd)));
```

3. **Caching**:
```javascript
// Cache model list to avoid repeated API calls
this.modelsCache = new Map();
```

## Common Issues & Solutions

### Issue: UI not rendering correctly

**Solution**: 
```javascript
this.screen.render();  // Force re-render
this.screen.key(['C-l'], () => this.screen.render());
```

### Issue: Commands timing out

**Solution**:
```javascript
// Increase timeout in ollama-client.js
timeout: 60000  // 60 seconds instead of 30
```

### Issue: Files not being created

**Solution**:
```javascript
// Ensure directory exists
await fs.ensureDir(fileDir);
// Check permissions
console.log('Permissions:', fs.statSync(fileDir).mode);
```

## Deployment

### Creating a Standalone Binary

```bash
# Using pkg or similar
npm install -g pkg
pkg package.json --compress Brotli

# This creates a standalone executable
```

### Docker Support

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install --production
ENTRYPOINT ["node", "index.js"]
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
git add .
git commit -m "Add my feature"

# Push and create PR
git push origin feature/my-feature
```

## Contributing Guidelines

1. **Code Quality**: Use consistent formatting
2. **Documentation**: Add comments for complex logic
3. **Testing**: Test your changes before submitting
4. **Commits**: Write clear commit messages
5. **PR Description**: Explain what and why

## Resources

### Ollama Documentation
- https://github.com/ollama/ollama
- API Docs: https://github.com/ollama/ollama/blob/main/docs/api.md

### Blessed Documentation
- https://github.com/chjj/blessed
- Terminal UI patterns

### Node.js Resources
- https://nodejs.org/en/docs/
- ES Modules: https://nodejs.org/api/esm.html

### ZX Documentation
- https://github.com/google/zx
- Shell scripting in JavaScript

## Future Roadmap

- [ ] Configuration file support (config.js)
- [ ] Plugin system for custom actions
- [ ] File diff/preview before creation
- [ ] Undo/rollback functionality
- [ ] Session management (save/load conversations)
- [ ] Streaming response support
- [ ] Web UI alternative
- [ ] API server mode
- [ ] Multi-user support

---

Happy developing! 🚀
