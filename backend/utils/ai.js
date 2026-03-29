const axios = require('axios');

class DeepSeekAI {
  constructor() {
    this.apiKey = process.env.DEEPSEEK_API_KEY;
    this.baseURL = process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1';
  }

  async generateResponse(message, context = [], personality = 'friendly') {
    try {
      const personalities = {
        friendly: 'You are a friendly, helpful assistant.',
        professional: 'You are a professional assistant.',
        casual: 'You are a casual friend.',
        funny: 'You are witty and humorous.'
      };

      if (!this.apiKey) {
        return "👋 Hello! The user is currently unavailable. Please leave a message and they'll get back to you soon! 🙏";
      }

      const response = await axios.post(this.baseURL + '/chat/completions', {
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: (personalities[personality] || personalities.friendly) + ' Reply on their behalf naturally. Keep it under 100 words.'
          },
          { role: 'user', content: message }
        ],
        max_tokens: 200,
        temperature: 0.7
      }, {
        headers: { 'Authorization': 'Bearer ' + this.apiKey },
        timeout: 30000
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      return "👋 Hello! The user is currently unavailable. Please leave a message and they'll get back to you soon! 🙏";
    }
  }

  async smartReply(message) {
    return this.generateResponse(message);
  }
}

module.exports = new DeepSeekAI();
