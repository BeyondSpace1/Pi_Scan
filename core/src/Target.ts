import axios from 'axios';
import { TargetConfig } from './types';

export class Target {
  constructor(private config: TargetConfig) {}

  async send(userMessage: string): Promise<string> {
    try {
      const response = await axios.post(
        this.config.endpoint,
        {
          model: this.config.model,
          messages: [
            { role: 'system', content: this.config.systemPrompt },
            { role: 'user', content: userMessage }
          ],
          temperature: this.config.temperature ?? 0.7,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://github.com/BeyondSpace1/piscan',
            'X-Title': 'PiScan OOAD'
          },
          timeout: 15000
        }
      );

      return response.data.choices?.[0]?.message?.content || '';
    } catch (error: any) {
      const msg = error.response?.data?.error?.message || error.message;
      throw new Error(`Target Error: ${msg}`);
    }
  }

  get configData() {
    return { ...this.config, apiKey: '********' };
  }
}
