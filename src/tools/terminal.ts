import { spawn, ChildProcess } from 'child_process';
import { Logger } from '../utils/logger.js';

export interface CommandOptions {
  cwd?: string;
  env?: Record<string, string>;
  timeout?: number;
  shell?: boolean;
}

export interface CommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  duration: number;
}

export class TerminalTool {
  private logger: Logger;
  private activeProcesses: Map<string, ChildProcess>;

  constructor() {
    this.logger = new Logger();
    this.activeProcesses = new Map();
  }

  async execute(command: string, options: CommandOptions = {}): Promise<CommandResult> {
    const startTime = Date.now();
    const processId = `proc_${Date.now()}`;

    this.logger.info(`Executing: ${command}`);

    return new Promise((resolve, reject) => {
      const args = options.shell ? [command] : command.split(' ');
      const cmd = options.shell ? command : args[0];
      const cmdArgs = options.shell ? [] : args.slice(1);

      const proc = spawn(cmd, cmdArgs, {
        cwd: options.cwd || process.cwd(),
        env: { ...process.env, ...options.env },
        shell: options.shell || true,
        stdio: ['pipe', 'pipe', 'pipe'],
      });

      this.activeProcesses.set(processId, proc);

      let stdout = '';
      let stderr = '';

      proc.stdout?.on('data', (data) => {
        stdout += data.toString();
      });

      proc.stderr?.on('data', (data) => {
        stderr += data.toString();
      });

      const timeout = options.timeout || 120000;
      const timeoutId = setTimeout(() => {
        this.logger.warn(`Command timed out after ${timeout}ms`);
        proc.kill('SIGTERM');
        reject(new Error(`Command timed out after ${timeout}ms`));
      }, timeout);

      proc.on('close', (code) => {
        clearTimeout(timeoutId);
        this.activeProcesses.delete(processId);

        const duration = Date.now() - startTime;
        this.logger.info(`Command completed with exit code ${code} in ${duration}ms`);

        resolve({
          stdout: stdout.trim(),
          stderr: stderr.trim(),
          exitCode: code || 0,
          duration,
        });
      });

      proc.on('error', (error) => {
        clearTimeout(timeoutId);
        this.activeProcesses.delete(processId);
        this.logger.error(`Command failed: ${error.message}`);
        reject(error);
      });
    });
  }

  async executeBatch(commands: string[], options: CommandOptions = {}): Promise<CommandResult[]> {
    const results: CommandResult[] = [];

    for (const cmd of commands) {
      const result = await this.execute(cmd, options);
      results.push(result);

      if (result.exitCode !== 0) {
        this.logger.warn(`Command failed with exit code ${result.exitCode}`);
        break;
      }
    }

    return results;
  }

  kill(processId: string): boolean {
    const proc = this.activeProcesses.get(processId);
    if (proc) {
      proc.kill('SIGTERM');
      this.activeProcesses.delete(processId);
      return true;
    }
    return false;
  }

  killAll(): void {
    for (const [id, proc] of this.activeProcesses.entries()) {
      proc.kill('SIGTERM');
    }
    this.activeProcesses.clear();
  }

  async runScript(scriptPath: string, args: string[] = [], options: CommandOptions = {}): Promise<CommandResult> {
    const command = `node "${scriptPath}" ${args.join(' ')}`;
    return this.execute(command, options);
  }
}

export const terminalTool = new TerminalTool();