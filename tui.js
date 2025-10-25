import blessed from 'blessed';
import chalk from 'chalk';

class TUI {
  constructor() {
    this.screen = blessed.screen({
      smartCSR: true,
      mouse: true,
      title: 'Ollama Agent',
    });

    this.setupKeyBindings();
    this.createBoxes();
  }

  setupKeyBindings() {
    this.screen.key(['escape', 'q', 'C-c'], () => {
      return process.exit(0);
    });

    this.screen.key(['C-l'], () => {
      this.screen.rewindIndex();
      this.screen.render();
    });
  }

  createBoxes() {
    // Main layout - split screen
    const height = this.screen.height;
    const width = this.screen.width;

    // Header
    this.header = blessed.box({
      parent: this.screen,
      top: 0,
      left: 0,
      width: '100%',
      height: 3,
      content: '{center}🤖 Ollama Agentic Client{/center}',
      style: {
        fg: 'white',
        bg: 'blue',
      },
      border: 'line',
    });

    // Input area for prompts
    this.inputBox = blessed.textarea({
      parent: this.screen,
      name: 'input',
      top: 3,
      left: 0,
      width: '50%',
      height: height - 8,
      border: 'line',
      label: ' {cyan-fg}Input Prompt{/cyan-fg} ',
      style: {
        border: {
          fg: 'cyan',
        },
        focus: {
          border: {
            fg: 'green',
          },
        },
      },
      inputOnFocus: true,
      mouse: true,
      keys: true,
      vi: true,
    });

    // Output area for responses
    this.outputBox = blessed.box({
      parent: this.screen,
      top: 3,
      left: '50%',
      width: '50%',
      height: height - 8,
      border: 'line',
      label: ' {cyan-fg}Response{/cyan-fg} ',
      style: {
        border: {
          fg: 'cyan',
        },
      },
      scrollable: true,
      alwaysScroll: true,
      keys: true,
      mouse: true,
      vi: true,
    });

    // Status/Log area at bottom
    this.statusBox = blessed.log({
      parent: this.screen,
      top: height - 5,
      left: 0,
      width: '100%',
      height: 5,
      border: 'line',
      label: ' {yellow-fg}Status{/yellow-fg} ',
      style: {
        border: {
          fg: 'yellow',
        },
      },
      scrollable: true,
      alwaysScroll: true,
      keys: true,
      mouse: true,
      vi: true,
    });

    // Set focus to input initially
    this.inputBox.focus();
  }

  getPrompt() {
    return this.inputBox.getValue();
  }

  clearInput() {
    this.inputBox.clearValue();
  }

  setResponse(text) {
    this.outputBox.setContent(text);
    this.screen.render();
  }

  appendResponse(text) {
    const current = this.outputBox.getContent();
    this.outputBox.setContent(current + '\n' + text);
    this.outputBox.setScroll(this.outputBox.childBase + 100);
    this.screen.render();
  }

  log(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = {
      info: 'ℹ️ ',
      success: '✓ ',
      error: '✗ ',
      warning: '⚠️ ',
    }[type] || '';

    const colors = {
      info: chalk.cyan,
      success: chalk.green,
      error: chalk.red,
      warning: chalk.yellow,
    }[type] || chalk.white;

    this.statusBox.log(`${prefix}[${timestamp}] ${message}`);
  }

  updateHeader(text) {
    this.header.setContent(`{center}${text}{/center}`);
    this.screen.render();
  }

  render() {
    this.screen.render();
  }

  onInputSubmit(callback) {
    this.inputBox.key(['C-s'], () => {
      const prompt = this.getPrompt();
      if (prompt.trim()) {
        callback(prompt);
      }
    });

    // Add quit shortcut to input box so user can quit directly
    this.inputBox.key(['C-c'], () => {
      return process.exit(0);
    });

    // Also add a button or indicator for submit
    this.log('Press Ctrl+S to submit | Tab to switch focus | Esc then q / Ctrl+C to quit', 'info');
  }

  focusInput() {
    this.inputBox.focus();
  }

  focusOutput() {
    this.outputBox.focus();
  }

  destroy() {
    this.screen.destroy();
  }
}

export default TUI;
