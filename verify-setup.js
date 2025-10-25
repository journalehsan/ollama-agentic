#!/usr/bin/env node

/**
 * Setup Verification Script
 * Checks if the environment is properly configured for Ollama Agentic
 */

import { exec } from 'child_process';
import { promisify } from 'util';
import axios from 'axios';
import chalk from 'chalk';

const execAsync = promisify(exec);

const checks = [];

async function runCheck(name, fn) {
  try {
    const result = await fn();
    checks.push({ name, status: 'pass', message: result });
    console.log(`${chalk.green('✓')} ${name}: ${result}`);
  } catch (error) {
    checks.push({ name, status: 'fail', message: error.message });
    console.log(`${chalk.red('✗')} ${name}: ${error.message}`);
  }
}

async function main() {
  console.log(chalk.bold.cyan('\n🔍 Ollama Agentic Setup Verification\n'));

  // Check Node.js version
  await runCheck('Node.js version', async () => {
    const version = process.version;
    const major = parseInt(version.split('.')[0].substring(1));
    if (major < 18) {
      throw new Error(`Node ${version} - needs 18+`);
    }
    return version;
  });

  // Check npm
  await runCheck('npm installed', async () => {
    const { stdout } = await execAsync('npm --version');
    return `npm ${stdout.trim()}`;
  });

  // Check if node_modules exists
  await runCheck('Dependencies installed', async () => {
    const { stdout } = await execAsync('ls -d node_modules 2>/dev/null');
    return 'node_modules found';
  });

  // Check required dependencies
  const deps = ['axios', 'blessed', 'zx', 'chalk'];
  for (const dep of deps) {
    await runCheck(`Package: ${dep}`, async () => {
      const { stdout } = await execAsync(`npm ls ${dep} --depth=0`);
      const match = stdout.match(/\b${dep}@[\d.]+/);
      if (!match) throw new Error('Not found');
      return match[0];
    });
  }

  // Check Ollama connectivity
  await runCheck('Ollama service running', async () => {
    try {
      const response = await axios.get('http://localhost:11434/api/tags', {
        timeout: 5000,
      });
      return 'Connected to Ollama';
    } catch (error) {
      throw new Error('Cannot reach http://localhost:11434 - is Ollama running?');
    }
  });

  // Check available models
  await runCheck('Ollama models available', async () => {
    try {
      const response = await axios.get('http://localhost:11434/api/tags', {
        timeout: 5000,
      });
      const models = response.data.models || [];
      if (models.length === 0) {
        throw new Error('No models installed. Run: ollama pull llama2');
      }
      const names = models.map((m) => m.name).join(', ');
      return `${models.length} model(s): ${names}`;
    } catch (error) {
      throw error;
    }
  });

  // Check file permissions
  await runCheck('Write permissions', async () => {
    const { stdout } = await execAsync('test -w . && echo "writable" || echo "not writable"');
    if (stdout.includes('not writable')) {
      throw new Error('Current directory is not writable');
    }
    return 'Current directory is writable';
  });

  // Summary
  console.log(chalk.cyan('\n📊 Summary\n'));
  const passed = checks.filter((c) => c.status === 'pass').length;
  const failed = checks.filter((c) => c.status === 'fail').length;

  console.log(`${chalk.green(`✓ Passed: ${passed}`)}/${checks.length}`);
  if (failed > 0) {
    console.log(`${chalk.red(`✗ Failed: ${failed}`)}/${checks.length}`);
  }

  console.log();

  if (failed === 0) {
    console.log(chalk.green.bold('✓ All checks passed! Ready to go.\n'));
    console.log('Start the app with:');
    console.log(chalk.yellow('  npm start'));
    console.log(chalk.yellow('  node index.js llama2\n'));
  } else {
    console.log(chalk.red.bold('✗ Some checks failed. Please fix the issues above.\n'));
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(chalk.red('Setup verification failed:'), error);
  process.exit(1);
});
