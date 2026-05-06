import * as readline from 'readline';
import { Logger } from '../utils/logger.js';
import type { MCPRequest } from './types.js';

export type MessageHandler = (message: unknown, sessionId: string) => Promise<unknown>;

export class StdioTransport {
  private handler: MessageHandler;
  private logger: Logger;
  private rl: readline.Interface;
  private sessionId: string;
  private requestBuffer: string;

  constructor(handler: MessageHandler) {
    this.handler = handler;
    this.logger = new Logger();
    this.sessionId = '';
    this.requestBuffer = '';

    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  start(): void {
    this.logger.info('MCP StdioTransport started');

    this.rl.on('line', async (line) => {
      const input = line.trim();
      if (!input) {
        return;
      }

      try {
        const message = JSON.parse(input);
        const response = await this.handler(message, this.sessionId);

        if (response) {
          console.log(JSON.stringify(response));
        }
      } catch (e) {
        const errorResponse = {
          jsonrpc: '2.0',
          id: null,
          error: {
            code: 'parseError',
            message: String(e),
          },
        };
        console.log(JSON.stringify(errorResponse));
      }
    });

    process.stdin.on('data', (chunk) => {
      this.requestBuffer += chunk.toString();

      while (this.requestBuffer.includes('\n')) {
        const newlineIndex = this.requestBuffer.indexOf('\n');
        const line = this.requestBuffer.substring(0, newlineIndex);
        this.requestBuffer = this.requestBuffer.substring(newlineIndex + 1);

        if (line.trim()) {
          this.rl.emit('line', line);
        }
      }
    });
  }

  stop(): void {
    this.rl.close();
    this.logger.info('MCP StdioTransport stopped');
  }

  setSession(sessionId: string): void {
    this.sessionId = sessionId;
  }

  getSession(): string {
    return this.sessionId;
  }
}