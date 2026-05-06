import { spawn, ChildProcess } from 'child_process';
import { Logger } from '../utils/logger.js';

export interface BrowserOptions {
  headless?: boolean;
  viewport?: { width: number; height: number };
  userAgent?: string;
}

export interface NavigationOptions {
  waitUntil?: 'load' | 'domcontentloaded' | 'networkidle';
  timeout?: number;
}

export interface ClickOptions {
  timeout?: number;
}

export class BrowserTool {
  private logger: Logger;
  private activeBrowser: ChildProcess | null;
  private options: BrowserOptions;

  constructor(options: BrowserOptions = {}) {
    this.logger = new Logger();
    this.activeBrowser = null;
    this.options = {
      headless: options.headless ?? true,
      viewport: options.viewport || { width: 1920, height: 1080 },
      userAgent: options.userAgent,
    };
  }

  async launch(): Promise<void> {
    if (this.activeBrowser) {
      this.logger.warn('Browser already running');
      return;
    }

    this.logger.info('Launching browser...');
    this.activeBrowser = spawn('npx', [
      'playwright',
      'browse',
      '--headless',
      this.options.headless ? 'true' : 'false',
    ], {
      stdio: 'pipe',
    });

    this.activeBrowser.on('close', () => {
      this.activeBrowser = null;
    });
  }

  async close(): Promise<void> {
    if (this.activeBrowser) {
      this.activeBrowser.kill();
      this.activeBrowser = null;
      this.logger.info('Browser closed');
    }
  }

  async navigate(url: string, options: NavigationOptions = {}): Promise<void> {
    this.logger.info(`Navigating to: ${url}`);
    
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'navigate',
      url,
      waitUntil: options.waitUntil || 'load',
      timeout: options.timeout || 30000,
    }) + '\n');
  }

  async click(selector: string, options: ClickOptions = {}): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'click',
      selector,
      timeout: options.timeout || 5000,
    }) + '\n');
  }

  async fillInput(selector: string, value: string): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'fill',
      selector,
      value,
    }) + '\n');
  }

  async getElementText(selector: string): Promise<string> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    return new Promise((resolve) => {
      this.activeBrowser!.stdin?.write(JSON.stringify({
        action: 'getText',
        selector,
      }) + '\n');

      const handler = (data: Buffer) => {
        try {
          const result = JSON.parse(data.toString());
          if (result.selector === selector) {
            this.activeBrowser?.stdout?.off('data', handler);
            resolve(result.text);
          }
        } catch {
        }
      };

      this.activeBrowser?.stdout?.on('data', handler);
    });
  }

  async evaluate(script: string): Promise<unknown> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    return new Promise((resolve) => {
      this.activeBrowser!.stdin?.write(JSON.stringify({
        action: 'evaluate',
        script,
      }) + '\n');

      const handler = (data: Buffer) => {
        try {
          const result = JSON.parse(data.toString());
          if (result.action === 'evaluate') {
            this.activeBrowser?.stdout?.off('data', handler);
            resolve(result.result);
          }
        } catch {
        }
      };

      this.activeBrowser?.stdout?.on('data', handler);
    });
  }

  async takeScreenshot(path?: string): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'screenshot',
      path,
    }) + '\n');
  }

  async reload(options: NavigationOptions = {}): Promise<void> {
    if (!this.activeBrowser) {
      throw new Error('Browser not running');
    }

    this.activeBrowser.stdin?.write(JSON.stringify({
      action: 'reload',
      waitUntil: options.waitUntil || 'load',
    }) + '\n');
  }

  isRunning(): boolean {
    return this.activeBrowser !== null;
  }
}

export const browserTool = new BrowserTool();