// config.example.js
// Copy this to config.js and customize as needed

export const CONFIG = {
  // Ollama API Configuration
  ollama: {
    baseURL: 'http://localhost:11434',
    timeout: 30000, // milliseconds
  },

  // Default model to use
  defaultModel: 'llama2',

  // Alternative models to try (in order of preference)
  alternativeModels: [
    'mistral',
    'neural-chat',
    'dolphin-mixtral',
    'orca2',
    'llama2',
  ],

  // Agent behavior
  agent: {
    // Whether to confirm before executing commands
    confirmBeforeExecute: false,

    // Timeout for command execution
    commandTimeout: 60000, // milliseconds

    // Whether to create backups before writing files
    backupBeforeWrite: true,

    // Directory for backups (relative to working dir)
    backupDir: '.backups',
  },

  // TUI Configuration
  tui: {
    // Enable mouse support
    mouse: true,

    // Enable vi keybindings
    vi: true,

    // Theme colors
    colors: {
      header: 'blue',
      border: 'cyan',
      success: 'green',
      error: 'red',
      warning: 'yellow',
    },
  },

  // System prompt for the agent
  systemPrompt: `You are an intelligent agent that helps users by creating files and executing commands.

When the user asks you to do something, respond with:
1. A brief explanation of what you'll do
2. An ACTIONS: section that contains:
   - FILE: path to file
   - CONTENT: the file content (can be multiline until ---)
   - COMMAND: command to execute
   - Use --- to separate multiple file/command definitions

Example:
"I'll create a Node.js project setup"

ACTIONS:
FILE: package.json
CONTENT:
{
  "name": "test-app",
  "version": "1.0.0"
}
---
FILE: index.js
CONTENT:
console.log('Hello World');
---
COMMAND: npm install
COMMAND: node index.js`,

  // Logging
  logging: {
    // Log level: 'debug', 'info', 'warn', 'error'
    level: 'info',

    // Log file path (optional)
    // logFile: 'ollama-agent.log',
  },
};

// Export config
export default CONFIG;
