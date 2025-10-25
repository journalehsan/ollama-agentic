# ⚡ Quick Start Guide

Get up and running with Ollama Agentic in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (need v18+)
node --version

# Check if Ollama is installed
ollama --version

# Check if Ollama is running
curl http://localhost:11434/api/tags
```

## Step 1: Install Ollama

1. Download from https://ollama.ai
2. Install and run:
   ```bash
   ollama serve
   ```
   Keep this terminal open

## Step 2: Get a Model

In a new terminal:
```bash
# Download a model (this takes a few minutes)
ollama pull llama2

# Verify it's installed
ollama list
```

## Step 3: Setup Ollama Agentic

```bash
cd /home/ehsator/Documents/GitHub/ollama-agentic

# Install dependencies
npm install

# Start the application
npm start
```

## Step 4: Try Your First Prompt

In the left panel, type:
```
Create a file called hello.js that prints "Hello from Ollama Agentic!"
```

Press `Ctrl+S` to submit.

The agent will:
1. Generate the code
2. Show it in the right panel
3. Create the file
4. Show the results

## Step 5: Run the Created File

In the agent prompt, ask:
```
Run the hello.js file we just created
```

The agent will execute `node hello.js`!

---

## Useful Prompts to Try

### 1. Create a Web Server
```
Create a simple Express.js server that listens on port 3000 and has a / route that returns JSON
```

### 2. Generate Project Files
```
Create a complete npm project with package.json, src/index.js, and a .gitignore file
```

### 3. Create Scripts
```
Create a bash script that creates a backup of all files in the current directory
```

### 4. Setup Tools
```
Create a prettier configuration file for code formatting
```

---

## Common Commands

| Action | Command |
|--------|---------|
| Exit | Press `Esc` or `Ctrl+C` |
| Switch Panel | Press `Tab` |
| Scroll Response | Arrow keys or `Page Up/Down` |
| Clear Screen | `Ctrl+L` |
| Submit Prompt | `Ctrl+S` |

---

## Next Steps

1. Read [EXAMPLES.md](./EXAMPLES.md) for more prompt ideas
2. Check [README.md](./README.md) for complete documentation
3. Try different models: `node index.js mistral`
4. Explore different working directories: `node index.js llama2 /path/to/project`

---

## Troubleshooting

### "Cannot connect to Ollama"
```bash
# Make sure Ollama is running
ollama serve
```

### "Model not found"
```bash
# Pull the model first
ollama pull llama2
```

### Model responses are slow
Try a smaller model:
```bash
ollama pull neural-chat
node index.js neural-chat
```

---

## Tips

- **Be specific**: Instead of "Create a file", say "Create a Python script named process.py that reads a CSV"
- **Chain prompts**: Use multiple prompts to build up complexity
- **Check status**: Look at the bottom panel for execution results
- **Read responses**: Scroll through the response panel to see full output

---

## Performance Tips

- Use smaller models (neural-chat, mistral-openorca) for faster responses
- Keep Ollama running in the background
- Close other applications to free up RAM
- For complex tasks, use larger models like mistral or mixtral

---

Happy coding! 🚀
