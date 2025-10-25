import axios from 'axios';

class OllamaClient {
  constructor(baseURL = 'http://localhost:11434') {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      timeout: 30000,
    });
  }

  async generate(model, prompt, options = {}) {
    try {
      const response = await this.client.post('/api/generate', {
        model,
        prompt,
        stream: false,
        ...options,
      });
      return response.data.response;
    } catch (error) {
      throw new Error(`Ollama API error: ${error.message}`);
    }
  }

  async chat(model, messages, options = {}) {
    try {
      const response = await this.client.post('/api/chat', {
        model,
        messages,
        stream: false,
        ...options,
      });
      return response.data.message.content;
    } catch (error) {
      throw new Error(`Ollama API error: ${error.message}`);
    }
  }

  async listModels() {
    try {
      const response = await this.client.get('/api/tags');
      return response.data.models || [];
    } catch (error) {
      throw new Error(`Ollama API error: ${error.message}`);
    }
  }

  async checkHealth() {
    try {
      await this.client.get('/');
      return true;
    } catch (error) {
      return false;
    }
  }
}

export default OllamaClient;
