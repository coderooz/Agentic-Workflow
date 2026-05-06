import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface RoleOutput {
  output: unknown;
  timestamp: number;
}

export interface SessionContext {
  planner?: RoleOutput;
  analyzer?: RoleOutput;
  creator?: RoleOutput;
  tester?: RoleOutput;
  inspector?: RoleOutput;
  documenter?: RoleOutput;
}

export interface Session {
  id: string;
  task: string;
  createdAt: number;
  updatedAt: number;
  currentStage: string;
  completedStages: string[];
  failedStages: string[];
  context: SessionContext;
  metadata: Record<string, unknown>;
  error?: string;
}

export interface SessionMetadata {
  id: string;
  task: string;
  currentStage: string;
  createdAt: number;
  updatedAt: number;
  status: 'active' | 'completed' | 'failed' | 'paused';
}

export interface SessionStoreOptions {
  storageDir?: string;
  maxSessions?: number;
}

const ALL_ROLES: Role[] = ['planner', 'analyzer', 'creator', 'tester', 'inspector', 'documenter'];

export class SessionStore {
  private storageDir: string;
  private maxSessions: number;
  private logger: Logger;
  private sessions: Map<string, Session>;
  private metadataCache: SessionMetadata[];

  constructor(options: SessionStoreOptions = {}) {
    this.storageDir = options.storageDir || './sessions';
    this.maxSessions = options.maxSessions || 100;
    this.logger = new Logger();
    this.sessions = new Map();
    this.metadataCache = [];
  }

  async initialize(): Promise<void> {
    await fs.mkdir(this.storageDir, { recursive: true });
    await this.loadMetadata();
    this.logger.info(`Session store initialized at ${this.storageDir}`);
  }

  async createSession(task: string): Promise<Session> {
    const id = this.generateSessionId();
    const now = Date.now();

    const session: Session = {
      id,
      task,
      createdAt: now,
      updatedAt: now,
      currentStage: 'planning',
      completedStages: [],
      failedStages: [],
      context: {},
      metadata: {},
    };

    this.sessions.set(id, session);
    await this.saveSession(session);
    await this.updateMetadataCache(session);

    this.logger.info(`Created session: ${id}`);
    return session;
  }

  async getSession(id: string): Promise<Session | null> {
    if (this.sessions.has(id)) {
      return this.sessions.get(id)!;
    }

    const session = await this.loadSession(id);
    if (session) {
      this.sessions.set(id, session);
    }
    return session || null;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session | null> {
    const session = await this.getSession(id);
    if (!session) {
      return null;
    }

    const updated = {
      ...session,
      ...updates,
      context: {
        ...session.context,
        ...(updates.context || {}),
      },
      updatedAt: Date.now(),
    };

    this.sessions.set(id, updated);
    await this.saveSession(updated);
    await this.updateMetadataCache(updated);

    return updated;
  }

  async addRoleOutput(
    sessionId: string,
    role: Role,
    output: unknown
  ): Promise<Session | null> {
    const session = await this.getSession(sessionId);
    if (!session) {
      return null;
    }

    const now = Date.now();
    session.context[role] = {
      output,
      timestamp: now,
    };
    session.updatedAt = now;

    this.sessions.set(sessionId, session);
    await this.saveSession(session);
    await this.updateMetadataCache(session);

    this.logger.info(`Added ${role} output to session: ${sessionId}`);
    return session;
  }

  async getRoleOutput(sessionId: string, role: Role): Promise<unknown> {
    const session = await this.getSession(sessionId);
    if (!session) {
      return null;
    }
    return session.context[role]?.output ?? null;
  }

  async completeStage(
    sessionId: string,
    stage: string,
    failed: boolean = false
  ): Promise<Session | null> {
    const session = await this.getSession(sessionId);
    if (!session) {
      return null;
    }

    if (failed) {
      session.failedStages.push(stage);
    } else {
      session.completedStages.push(stage);
    }

    const stages = ['planning', 'analysis', 'development', 'testing', 'validation', 'documentation'];
    const stageIndex = stages.indexOf(stage);
    session.currentStage = stageIndex < stages.length - 1
      ? stages[stageIndex + 1]
      : 'complete';

    session.updatedAt = Date.now();

    await this.saveSession(session);
    await this.updateMetadataCache(session);

    return session;
  }

  async listSessions(): Promise<SessionMetadata[]> {
    return [...this.metadataCache];
  }

  async deleteSession(id: string): Promise<boolean> {
    const filePath = this.getSessionPath(id);
    try {
      await fs.unlink(filePath);
      this.sessions.delete(id);
      this.metadataCache = this.metadataCache.filter((m) => m.id !== id);
      this.logger.info(`Deleted session: ${id}`);
      return true;
    } catch {
      return false;
    }
  }

  async cleanup(): Promise<void> {
    if (this.metadataCache.length <= this.maxSessions) {
      return;
    }

    const toDelete = this.metadataCache
      .filter((m) => m.status === 'completed' || m.status === 'failed')
      .sort((a, b) => a.updatedAt - b.updatedAt)
      .slice(0, this.metadataCache.length - this.maxSessions);

    for (const meta of toDelete) {
      await this.deleteSession(meta.id);
    }

    this.logger.info(`Cleaned up ${toDelete.length} old sessions`);
  }

  private getSessionPath(id: string): string {
    return path.join(this.storageDir, `${id}.json`);
  }

  private async saveSession(session: Session): Promise<void> {
    const filePath = this.getSessionPath(session.id);
    await fs.writeFile(filePath, JSON.stringify(session, null, 2), 'utf-8');
  }

  private async loadSession(id: string): Promise<Session | null> {
    const filePath = this.getSessionPath(id);
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const raw = JSON.parse(content) as Record<string, unknown>;
      return this.migrateSession(raw);
    } catch {
      return null;
    }
  }

  private migrateSession(raw: Record<string, unknown>): Session {
    const roles = ALL_ROLES;
    let migrated = false;

    const context: SessionContext = {};

    for (const role of roles) {
      if (raw.context && (raw.context as Record<string, unknown>)[role]) {
        const roleData = (raw.context as Record<string, unknown>)[role] as Record<string, unknown>;
        if (roleData.output !== undefined) {
          context[role] = {
            output: roleData.output,
            timestamp: (roleData.timestamp as number) || Date.now(),
          };
          migrated = true;
        }
      } else if (raw[role] !== undefined) {
        const roleValue = raw[role];
        if (roleValue && typeof roleValue === 'object' && 'output' in roleValue && 'role' in roleValue) {
          context[role] = {
            output: (roleValue as { output: unknown }).output,
            timestamp: Date.now(),
          };
        } else {
          context[role] = {
            output: roleValue,
            timestamp: Date.now(),
          };
        }
        migrated = true;
      }
    }

    if (migrated) {
      this.logger.info(`[Migration] Normalized session format for: ${raw.id}`);
    }

    const session: Session = {
      id: raw.id as string,
      task: raw.task as string,
      createdAt: raw.createdAt as number,
      updatedAt: raw.updatedAt as number,
      currentStage: raw.currentStage as string,
      completedStages: (raw.completedStages as string[]) || [],
      failedStages: (raw.failedStages as string[]) || [],
      context,
      metadata: (raw.metadata as Record<string, unknown>) || {},
      error: raw.error as string | undefined,
    };

    return session;
  }

  private async loadMetadata(): Promise<void> {
    try {
      const files = await fs.readdir(this.storageDir);
      const sessions: SessionMetadata[] = [];

      for (const file of files) {
        if (!file.endsWith('.json')) continue;
        const session = await this.loadSession(file.replace('.json', ''));
        if (session) {
          sessions.push({
            id: session.id,
            task: session.task,
            currentStage: session.currentStage,
            createdAt: session.createdAt,
            updatedAt: session.updatedAt,
            status: this.getSessionStatus(session),
          });
        }
      }

      sessions.sort((a, b) => b.updatedAt - a.updatedAt);
      this.metadataCache = sessions;
    } catch {
      this.metadataCache = [];
    }
  }

  private async updateMetadataCache(session: Session): Promise<void> {
    const metadata: SessionMetadata = {
      id: session.id,
      task: session.task,
      currentStage: session.currentStage,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      status: this.getSessionStatus(session),
    };

    const index = this.metadataCache.findIndex((m) => m.id === session.id);
    if (index >= 0) {
      this.metadataCache[index] = metadata;
    } else {
      this.metadataCache.push(metadata);
    }

    this.metadataCache.sort((a, b) => b.updatedAt - a.updatedAt);

    await this.saveMetadataCache();
  }

  private async saveMetadataCache(): Promise<void> {
    const metadataPath = path.join(this.storageDir, 'index.json');
    await fs.writeFile(
      metadataPath,
      JSON.stringify(this.metadataCache, null, 2),
      'utf-8'
    );
  }

  private getSessionStatus(session: Session): SessionMetadata['status'] {
    if (session.error) return 'failed';
    if (session.currentStage === 'complete') return 'completed';
    if (session.failedStages.length > 0) return 'paused';
    return 'active';
  }

  private generateSessionId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `sess_${timestamp}_${random}`;
  }
}
