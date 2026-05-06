import { createServer, type IncomingMessage, type ServerResponse } from 'http';
import { Logger } from '../utils/logger.js';
import type { MCPRequest } from './types.js';

export type MessageHandler = (message: unknown, sessionId: string) => Promise<unknown>;

export interface HTTPTransportOptions {
  port: number;
  host?: string;
}

export class HTTPTransport {
  private handler: MessageHandler;
  private logger: Logger;
  private server: ReturnType<typeof createServer> | null;
  private options: HTTPTransportOptions;

  constructor(handler: MessageHandler, options: HTTPTransportOptions) {
    this.handler = handler;
    this.logger = new Logger();
    this.server = null;
    this.options = options;
  }

  start(): Promise<void> {
    return new Promise((resolve) => {
      this.server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
        if (req.method === 'POST' && req.url === '/mcp') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', async () => {
            try {
              const message = JSON.parse(body) as MCPRequest;
              const sessionId = this.extractSessionId(req);
              const response = await this.handler(message, sessionId);

              res.writeHead(200, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
              });
              res.end(JSON.stringify(response));
            } catch (e) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                jsonrpc: '2.0',
                id: null,
                error: { code: 'internalError', message: String(e) },
              }));
            }
          });
        } else if (req.method === 'GET' && req.url === '/health') {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ status: 'ok' }));
        } else if (req.method === 'OPTIONS') {
          res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          });
          res.end();
        } else {
          res.writeHead(404);
          res.end();
        }
      });

      this.server.listen(this.options.port, this.options.host, () => {
        this.logger.info(`MCP HTTP Transport listening on port ${this.options.port}`);
        resolve();
      });
    });
  }

  stop(): Promise<void> {
    return new Promise((resolve) => {
      if (this.server) {
        this.server.close(() => {
          this.logger.info('MCP HTTP Transport stopped');
          resolve();
        });
      } else {
        resolve();
      }
    });
  }

  private extractSessionId(req: IncomingMessage): string {
    const url = req.url || '';
    const match = url.match(/session=([^/&]+)/);
    return match ? match[1] : '';
  }
}