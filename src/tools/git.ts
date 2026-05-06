import { spawn } from 'child_process';
import { Logger } from '../utils/logger.js';
import { terminalTool } from './terminal.js';

export interface GitStatus {
  branch: string;
  tracked: string[];
  untracked: string[];
  modified: string[];
  deleted: string[];
  staged: string[];
  clean: boolean;
}

export interface GitCommit {
  hash: string;
  message: string;
  author: string;
  date: Date;
}

export interface GitLogOptions {
  maxCount?: number;
  file?: string;
}

export class GitTool {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  async isRepository(): Promise<boolean> {
    const result = await terminalTool.execute('git rev-parse --git-dir', { shell: true });
    return result.exitCode === 0;
  }

  async status(): Promise<GitStatus> {
    const result = await terminalTool.execute('git status --porcelain', { shell: true });
    
    if (result.exitCode !== 0) {
      throw new Error('Failed to get git status');
    }

    const lines = result.stdout.split('\n').filter(Boolean);
    const staged: string[] = [];
    const modified: string[] = [];
    const deleted: string[] = [];
    const untracked: string[] = [];

    for (const line of lines) {
      const indexStatus = line[0];
      const workTreeStatus = line[1];
      const file = line.substring(3);

      if (indexStatus === '?') {
        untracked.push(file);
      } else {
        if (indexStatus !== ' ' && indexStatus !== '?') {
          staged.push(file);
        }
        if (workTreeStatus === 'M') {
          modified.push(file);
        }
        if (workTreeStatus === 'D') {
          deleted.push(file);
        }
      }
    }

    const branchResult = await terminalTool.execute('git branch --show-current', { shell: true });
    const branch = branchResult.stdout.trim();

    return {
      branch,
      tracked: staged,
      untracked,
      modified,
      deleted,
      staged,
      clean: lines.length === 0,
    };
  }

  async add(files: string | string[]): Promise<void> {
    const fileList = Array.isArray(files) ? files.join(' ') : files;
    const result = await terminalTool.execute(`git add ${fileList}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git add failed: ${result.stderr}`);
    }

    this.logger.info(`Added files: ${fileList}`);
  }

  async commit(message: string): Promise<string> {
    const result = await terminalTool.execute(
      `git commit -m "${message.replace(/"/g, '\\"')}"`,
      { shell: true }
    );

    if (result.exitCode !== 0) {
      throw new Error(`git commit failed: ${result.stderr}`);
    }

    const hashResult = await terminalTool.execute('git rev-parse HEAD', { shell: true });
    this.logger.info(`Committed: ${hashResult.stdout.substring(0, 7)}`);
    return hashResult.stdout.trim();
  }

  async push(remote: string = 'origin', branch?: string): Promise<void> {
    const branchPart = branch ? ` ${branch}` : '';
    const result = await terminalTool.execute(`git push ${remote}${branchPart}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git push failed: ${result.stderr}`);
    }

    this.logger.info(`Pushed to ${remote}`);
  }

  async pull(remote: string = 'origin', branch?: string): Promise<void> {
    const branchPart = branch ? ` ${branch}` : '';
    const result = await terminalTool.execute(`git pull${branchPart}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git pull failed: ${result.stderr}`);
    }

    this.logger.info(`Pulled from ${remote}`);
  }

  async log(options: GitLogOptions = {}): Promise<GitCommit[]> {
    const maxCount = options.maxCount || 10;
    const filePart = options.file ? ` -- ${options.file}` : '';
    
    const result = await terminalTool.execute(
      `git log --oneline -${maxCount}${filePart}`,
      { shell: true }
    );

    if (result.exitCode !== 0) {
      throw new Error(`git log failed: ${result.stderr}`);
    }

    const commits: GitCommit[] = [];
    const lines = result.stdout.split('\n').filter(Boolean);

    for (const line of lines) {
      const hash = line.substring(0, 7);
      const message = line.substring(8);
      
      commits.push({
        hash,
        message,
        author: 'unknown',
        date: new Date(),
      });
    }

    return commits;
  }

  async diff(file?: string): Promise<string> {
    const filePart = file ? ` -- ${file}` : '';
    const result = await terminalTool.execute(`git diff${filePart}`, { shell: true });
    
    if (result.exitCode !== 0) {
      throw new Error(`git diff failed: ${result.stderr}`);
    }
    
    return result.stdout;
  }

  async diffCached(file?: string): Promise<string> {
    const filePart = file ? ` -- ${file}` : '';
    const result = await terminalTool.execute(`git diff --cached${filePart}`, { shell: true });
    
    if (result.exitCode !== 0) {
      throw new Error(`git diff --cached failed: ${result.stderr}`);
    }
    
    return result.stdout;
  }

  async branch(name?: string, create: boolean = false): Promise<string[]> {
    if (name && create) {
      const result = await terminalTool.execute(`git branch ${name}`, { shell: true });
      if (result.exitCode !== 0) {
        throw new Error(`git branch failed: ${result.stderr}`);
      }
    }

    const listResult = await terminalTool.execute('git branch --list', { shell: true });
    return listResult.stdout.split('\n').filter(Boolean).map((b) => b.trim().replace(/^\*/, ''));
  }

  async checkout(branch: string, create: boolean = false): Promise<void> {
    const flag = create ? '-b' : '';
    const result = await terminalTool.execute(`git checkout ${flag} ${branch}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git checkout failed: ${result.stderr}`);
    }

    this.logger.info(`Checked out branch: ${branch}`);
  }

  async fetch(remote: string = 'origin'): Promise<void> {
    const result = await terminalTool.execute(`git fetch ${remote}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git fetch failed: ${result.stderr}`);
    }

    this.logger.info(`Fetched from ${remote}`);
  }

  async merge(branch: string, message?: string): Promise<void> {
    const msgPart = message ? ` -m "${message}"` : '';
    const result = await terminalTool.execute(`git merge ${branch}${msgPart}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git merge failed: ${result.stderr}`);
    }

    this.logger.info(`Merged branch: ${branch}`);
  }

  async reset(mode: 'soft' | 'mixed' | 'hard' = 'mixed', target: string = 'HEAD'): Promise<void> {
    const result = await terminalTool.execute(`git reset --${mode} ${target}`, { shell: true });

    if (result.exitCode !== 0) {
      throw new Error(`git reset failed: ${result.stderr}`);
    }

    this.logger.info(`Reset ${mode} to ${target}`);
  }
}

export const gitTool = new GitTool();