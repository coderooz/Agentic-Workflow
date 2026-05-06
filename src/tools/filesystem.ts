import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '../utils/logger.js';

export interface FileOperation {
  path: string;
  operation: 'create' | 'update' | 'delete';
  content?: string;
}

export interface GlobOptions {
  pattern: string;
  cwd?: string;
  ignore?: string[];
}

export interface ReadOptions {
  encoding?: BufferEncoding;
  limit?: number;
  offset?: number;
}

export class ToolRegistry {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async readFile(filePath: string, options: ReadOptions = {}): Promise<string> {
    try {
      const content = await fs.readFile(filePath, options.encoding || 'utf-8');
      
      if (options.offset || options.limit) {
        const lines = content.split('\n');
        const start = options.offset || 0;
        const end = options.limit ? start + options.limit : lines.length;
        return lines.slice(start, end).join('\n');
      }
      
      return content;
    } catch (e) {
      this.logger.error(`Failed to read file ${filePath}: ${e}`);
      throw e;
    }
  }

  async writeFile(filePath: string, content: string): Promise<void> {
    try {
      const dir = path.dirname(filePath);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(filePath, content, 'utf-8');
      this.logger.info(`Wrote file: ${filePath}`);
    } catch (e) {
      this.logger.error(`Failed to write file ${filePath}: ${e}`);
      throw e;
    }
  }

  async deleteFile(filePath: string): Promise<void> {
    try {
      await fs.unlink(filePath);
      this.logger.info(`Deleted file: ${filePath}`);
    } catch (e) {
      this.logger.error(`Failed to delete file ${filePath}: ${e}`);
      throw e;
    }
  }

  async copyFile(src: string, dest: string): Promise<void> {
    try {
      const dir = path.dirname(dest);
      await fs.mkdir(dir, { recursive: true });
      await fs.copyFile(src, dest);
      this.logger.info(`Copied file: ${src} -> ${dest}`);
    } catch (e) {
      this.logger.error(`Failed to copy file: ${e}`);
      throw e;
    }
  }

  async moveFile(src: string, dest: string): Promise<void> {
    try {
      await this.copyFile(src, dest);
      await fs.unlink(src);
      this.logger.info(`Moved file: ${src} -> ${dest}`);
    } catch (e) {
      this.logger.error(`Failed to move file: ${e}`);
      throw e;
    }
  }

  async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  async stat(filePath: string): Promise<{
    size: number;
    isDirectory: boolean;
    isFile: boolean;
    modified: Date;
  }> {
    try {
      const stats = await fs.stat(filePath);
      return {
        size: stats.size,
        isDirectory: stats.isDirectory(),
        isFile: stats.isFile(),
        modified: stats.mtime,
      };
    } catch (e) {
      throw new Error(`Failed to stat ${filePath}: ${e}`);
    }
  }

  async listDirectory(dirPath: string): Promise<string[]> {
    try {
      const entries = await fs.readdir(dirPath);
      return entries;
    } catch (e) {
      this.logger.error(`Failed to list directory ${dirPath}: ${e}`);
      throw e;
    }
  }

  async createDirectory(dirPath: string): Promise<void> {
    try {
      await fs.mkdir(dirPath, { recursive: true });
      this.logger.info(`Created directory: ${dirPath}`);
    } catch (e) {
      this.logger.error(`Failed to create directory ${dirPath}: ${e}`);
      throw e;
    }
  }

  async deleteDirectory(dirPath: string): Promise<void> {
    try {
      await fs.rm(dirPath, { recursive: true, force: true });
      this.logger.info(`Deleted directory: ${dirPath}`);
    } catch (e) {
      this.logger.error(`Failed to delete directory ${dirPath}: ${e}`);
      throw e;
    }
  }

  async glob(pattern: string, cwd: string = process.cwd()): Promise<string[]> {
    const results: string[] = [];
    
    const parts = pattern.split('/');
    let currentDir = cwd;
    let currentPattern = pattern;
    
    if (!pattern.startsWith('*')) {
      const starIndex = pattern.indexOf('*');
      if (starIndex > 0) {
        currentDir = path.join(cwd, pattern.substring(0, starIndex));
        currentPattern = pattern.substring(starIndex);
      }
    }
    
    try {
      const entries = await fs.readdir(currentDir);
      
      for (const entry of entries) {
        const fullPath = path.join(currentDir, entry);
        const matches = this.matchPattern(entry, currentPattern) || this.matchPattern(fullPath, pattern);
        
        if (matches) {
          results.push(fullPath);
        }
      }
    } catch {
    }
    
    return results;
  }

  private matchPattern(name: string, pattern: string): boolean {
    const regexPattern = pattern
      .replace(/\./g, '\\.')
      .replace(/\*/g, '.*')
      .replace(/\?/g, '.')
      .replace(/\[\!/g, '[^');
    
    try {
      const regex = new RegExp(`^${regexPattern}$`);
      return regex.test(name);
    } catch {
      return name === pattern;
    }
  }

  async applyOperations(operations: FileOperation[]): Promise<void> {
    for (const op of operations) {
      switch (op.operation) {
        case 'create':
          if (op.content) {
            await this.writeFile(op.path, op.content);
          }
          break;
        case 'update':
          if (op.content) {
            await this.writeFile(op.path, op.content);
          }
          break;
        case 'delete':
          await this.deleteFile(op.path);
          break;
      }
    }
  }
}

export const toolRegistry = new ToolRegistry();