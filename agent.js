import { $, fs } from 'zx';
import path from 'path';

class Agent {
  constructor(workingDir = process.cwd()) {
    this.workingDir = workingDir;
  }

  /**
   * Parse agent response to extract actions
   * Expected format:
   * 
   * ACTIONS:
   * FILE: path/to/file
   * CONTENT: [content here]
   * ---
   * FILE: another/file
   * CONTENT: [more content]
   * ---
   * COMMAND: ls -la
   * COMMAND: npm install
   */
  parseResponse(response) {
    const actions = {
      files: [],
      commands: [],
      message: '',
    };

    const lines = response.split('\n');
    let currentSection = null;
    let currentFile = null;
    let currentContent = [];
    let i = 0;

    for (; i < lines.length; i++) {
      const line = lines[i];

      // Check for ACTIONS section
      if (line.includes('ACTIONS:')) {
        currentSection = 'actions';
        continue;
      }

      if (currentSection === 'actions') {
        // Parse FILE: directive
        if (line.startsWith('FILE:')) {
          // Save previous file if exists
          if (currentFile) {
            actions.files.push({
              path: currentFile,
              content: currentContent.join('\n'),
            });
          }
          currentFile = line.replace('FILE:', '').trim();
          currentContent = [];
          continue;
        }

        // Parse CONTENT: directive
        if (line.startsWith('CONTENT:')) {
          // Multi-line content follows
          i++;
          while (i < lines.length && !lines[i].startsWith('---')) {
            currentContent.push(lines[i]);
            i++;
          }
          i--; // Back up one because loop will increment
          continue;
        }

        // Parse COMMAND: directive
        if (line.startsWith('COMMAND:')) {
          const command = line.replace('COMMAND:', '').trim();
          if (command) {
            actions.commands.push(command);
          }
          continue;
        }

        // Separator
        if (line.startsWith('---')) {
          continue;
        }

        // End of actions section
        if (line.trim() === '' && !currentFile && currentContent.length === 0) {
          currentSection = null;
          continue;
        }
      }
    }

    // Save last file if exists
    if (currentFile) {
      actions.files.push({
        path: currentFile,
        content: currentContent.join('\n'),
      });
    }

    // Extract message (everything before ACTIONS:)
    const actionsIndex = response.indexOf('ACTIONS:');
    if (actionsIndex !== -1) {
      actions.message = response.substring(0, actionsIndex).trim();
    } else {
      actions.message = response;
    }

    return actions;
  }

  /**
   * Execute the parsed actions
   */
  async executeActions(actions) {
    const results = {
      files: [],
      commands: [],
      errors: [],
    };

    // Create files
    for (const file of actions.files) {
      try {
        const filePath = path.resolve(this.workingDir, file.path);
        const fileDir = path.dirname(filePath);

        // Ensure directory exists
        await fs.ensureDir(fileDir);

        // Write file
        await fs.writeFile(filePath, file.content, 'utf-8');

        results.files.push({
          path: file.path,
          status: 'created',
        });
      } catch (error) {
        results.errors.push({
          type: 'file',
          path: file.path,
          message: error.message,
        });
      }
    }

    // Run commands
    for (const command of actions.commands) {
      try {
        const output = await $`${command}`;
        results.commands.push({
          command,
          status: 'success',
          output: output.stdout.toString().trim(),
        });
      } catch (error) {
        results.commands.push({
          command,
          status: 'error',
          output: error.stderr?.toString() || error.message,
        });
      }
    }

    return results;
  }

  /**
   * Format execution results for display
   */
  formatResults(results) {
    let output = '';

    if (results.files.length > 0) {
      output += '\n📄 Files Created:\n';
      for (const file of results.files) {
        output += `  ✓ ${file.path}\n`;
      }
    }

    if (results.commands.length > 0) {
      output += '\n💻 Commands Executed:\n';
      for (const cmd of results.commands) {
        if (cmd.status === 'success') {
          output += `  ✓ ${cmd.command}\n`;
          if (cmd.output) {
            output += `    ${cmd.output.split('\n').join('\n    ')}\n`;
          }
        } else {
          output += `  ✗ ${cmd.command}\n`;
          if (cmd.output) {
            output += `    ${cmd.output.split('\n').join('\n    ')}\n`;
          }
        }
      }
    }

    if (results.errors.length > 0) {
      output += '\n⚠️  Errors:\n';
      for (const error of results.errors) {
        output += `  ✗ [${error.type}] ${error.path || error.message}\n`;
        if (error.message) {
          output += `    ${error.message}\n`;
        }
      }
    }

    return output;
  }
}

export default Agent;
