#!/usr/bin/env node

import OllamaClient from './ollama-client.js';
import Agent from './agent.js';
import TUI from './tui.js';
import chalk from 'chalk';

class OllamaAgentic {
  constructor(model = 'llama2', workingDir = process.cwd()) {
    this.model = model;
    this.workingDir = workingDir;
    this.ollamaClient = new OllamaClient();
    this.agent = new Agent(workingDir);
    this.tui = new TUI();
    this.conversationHistory = [];
  }

  async initialize() {
    this.tui.log('Checking Ollama connection...', 'info');
    const isHealthy = await this.ollamaClient.checkHealth();

    if (!isHealthy) {
      this.tui.log('Error: Cannot connect to Ollama at http://localhost:11434', 'error');
      this.tui.log('Make sure Ollama is running: ollama serve', 'info');
      return false;
    }

    this.tui.log('Connected to Ollama ✓', 'success');

    try {
      const models = await this.ollamaClient.listModels();
      this.tui.log(`Available models: ${models.map(m => m.name).join(', ')}`, 'info');

      const modelExists = models.some(m => m.name.includes(this.model));
      if (!modelExists) {
        this.tui.log(`Warning: Model '${this.model}' not found. Available: ${models.map(m => m.name).join(', ')}`, 'warning');
      }
    } catch (error) {
      this.tui.log(`Could not list models: ${error.message}`, 'warning');
    }

    this.tui.updateHeader(`🤖 Ollama Agentic Client - Model: ${this.model}`);
    this.setupPromptHandling();
    this.tui.render();

    return true;
  }

  setupPromptHandling() {
    this.tui.onInputSubmit(async (prompt) => {
      this.tui.updateHeader(`🤖 Ollama Agentic Client - Processing...`);
      this.tui.log(`Prompt sent to ${this.model}...`, 'info');

      try {
        // Add to conversation history
        this.conversationHistory.push({
          role: 'user',
          content: prompt,
        });

        // Create system prompt that guides the agent
        const systemPrompt = `You are an intelligent agent that helps users by creating files and executing commands. 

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
COMMAND: node index.js`;

        // Prepare messages for chat API
        const messages = [
          { role: 'system', content: systemPrompt },
          ...this.conversationHistory,
        ];

        // Get response from Ollama
        const response = await this.ollamaClient.chat(this.model, messages);

        // Add response to history
        this.conversationHistory.push({
          role: 'assistant',
          content: response,
        });

        // Parse the response
        this.tui.setResponse(response);
        this.tui.log('Response received, parsing actions...', 'info');

        const actions = this.agent.parseResponse(response);

        if (actions.files.length > 0 || actions.commands.length > 0) {
          this.tui.log('Executing actions...', 'info');
          const results = await this.agent.executeActions(actions);
          const formattedResults = this.agent.formatResults(results);
          this.tui.appendResponse(formattedResults);
          this.tui.log('Actions completed', 'success');
        }

        this.tui.updateHeader(`🤖 Ollama Agentic Client - Model: ${this.model}`);
        this.tui.clearInput();
        this.tui.focusInput();
      } catch (error) {
        this.tui.log(`Error: ${error.message}`, 'error');
        this.tui.setResponse(`Error: ${error.message}`);
        this.tui.updateHeader(`🤖 Ollama Agentic Client - Model: ${this.model}`);
      }
    });
  }
}

// Main
async function main() {
  const args = process.argv.slice(2);
  const model = args[0] || 'llama2';
  const workingDir = args[1] || process.cwd();

  console.clear();
  console.log(chalk.cyan.bold('🤖 Ollama Agentic Client\n'));

  const app = new OllamaAgentic(model, workingDir);
  const initialized = await app.initialize();

  if (!initialized) {
    process.exit(1);
  }
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
