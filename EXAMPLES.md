# 📚 Ollama Agentic - Examples

This document contains practical examples of how to use the Ollama Agentic Client.

## Example 1: Create a Simple HTTP Server

**Prompt:**
```
Create a simple Node.js HTTP server that listens on port 3000 and returns "Hello World"
```

**Expected Output:**
- Creates `server.js` with the server code
- Executes the server

---

## Example 2: Setup a React Project

**Prompt:**
```
Create a basic React project structure with package.json, index.html, and a simple App component
```

**Expected Output:**
- Creates `package.json`
- Creates `index.html`
- Creates `src/App.jsx`
- Creates `src/index.js`

---

## Example 3: Python Data Processing Script

**Prompt:**
```
Create a Python script that reads a CSV file and calculates the average of a numeric column.
The file should be named data_processor.py and use pandas library.
```

**Expected Output:**
- Creates `data_processor.py` with the data processing code
- The script can then be run with: `python data_processor.py`

---

## Example 4: Create a Config File and Run Tests

**Prompt:**
```
Create a Jest test configuration file and a sample test file for testing a utility function that adds two numbers
```

**Expected Output:**
- Creates `jest.config.js`
- Creates `__tests__/math.test.js`
- Can execute `npm test` to run the tests

---

## Example 5: Docker Setup

**Prompt:**
```
Create a Dockerfile and docker-compose.yml for a Node.js application with MongoDB
```

**Expected Output:**
- Creates `Dockerfile`
- Creates `docker-compose.yml`

---

## Example 6: Shell Script Creation

**Prompt:**
```
Create a bash script that backs up all files in the current directory to a backup folder with a timestamp
```

**Expected Output:**
- Creates `backup.sh`
- Executes `chmod +x backup.sh` to make it executable

---

## Example 7: Multiple Related Files

**Prompt:**
```
Create a complete Node.js project structure with:
- package.json with dependencies
- .env.example with environment variables
- src/index.js as entry point
- src/config.js for configuration
```

**Expected Output:**
- Multiple files created in proper structure
- Maintainable project setup

---

## Example 8: Documentation Generation

**Prompt:**
```
Create an API documentation file in Markdown format that documents a REST API with endpoints for users, 
including GET, POST, PUT, DELETE operations with request/response examples
```

**Expected Output:**
- Creates detailed `API_DOCUMENTATION.md`

---

## Tips & Tricks

### 1. Be Specific About File Paths
Instead of:
```
Create a main file
```

Use:
```
Create a file named src/main.py with a simple Python program
```

### 2. Include Code Context
```
Create a TypeScript file named utils.ts that exports a function to format dates as YYYY-MM-DD
```

### 3. Ask for Multiple Files at Once
```
Create three files:
1. A package.json for a Node project
2. A basic index.js
3. A .env.example file
```

### 4. Request Commands for Setup
```
Create the necessary files and then run npm install and npm test
```

### 5. Use for Project Templates
```
Create a complete Express.js API template with routes, middleware, and models
```

---

## Advanced Usage

### Conversation History
The agent maintains conversation history, so you can:

1. First prompt: "Create a TypeScript config file"
2. Second prompt: "Now add Jest configuration to the project"

The agent remembers the previous context!

### Iterative Development
```
Prompt 1: Create a React component structure
Prompt 2: Add state management with Context API
Prompt 3: Add styling with CSS modules
```

---

## Best Practices

1. **Clear Instructions**: Be specific about what you want
2. **Naming**: Always provide clear file names and paths
3. **Structure**: Ask for organized file structures
4. **Commands**: Mention what commands should be run after file creation
5. **Testing**: Request test files alongside implementation

---

## Common Patterns

### Web API Setup
```
Create a complete REST API using Express.js with:
- Server setup in index.js
- Routes in routes/api.js
- Middleware in middleware/auth.js
- package.json with dependencies
```

### Frontend Setup
```
Create a Vue.js application structure with:
- index.html entry point
- App.vue main component
- components/Header.vue
- styles/main.css
- package.json
```

### Data Processing
```
Create a Python data analysis script that:
- Reads a CSV file
- Performs basic statistics
- Exports results to JSON
- Include all necessary imports
```

---

## Troubleshooting Examples

### If Files Don't Get Created
- Check that your prompt includes the `FILE:` and `CONTENT:` sections clearly
- Verify the working directory has write permissions
- Check the status panel for error messages

### If Commands Fail
- Ensure the command is installed in your system
- Check file paths are correct
- Review the status panel for error output

### If Response Is Truncated
- The agent response might be very long
- Scroll through the response panel using arrow keys
- The full response is logged for reference

---

## Creating Custom Workflows

You can use this tool for:

1. **Project Generation**: Create starter templates
2. **Configuration Management**: Generate config files
3. **Documentation**: Create docs automatically
4. **Scripting**: Generate scripts for common tasks
5. **Testing**: Create test suites
6. **DevOps**: Generate deployment configs

Example workflow:
```
1. "Create a Next.js project structure"
2. "Add Tailwind CSS configuration"
3. "Create a deployment configuration with Vercel"
```
