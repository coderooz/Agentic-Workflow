import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { z } from 'zod';
import { Logger } from '../utils/logger.js';
import { MCOrchestrator } from '../orchestrator/mc-orchestrator.js';
import { SessionStore, type Session, type SessionMetadata } from '../mcp/session-store.js';
import { RobustParser } from '../utils/robust-parser.js';
import { ProjectSpecSchema, CreateProjectRequestSchema, type ProjectSpec, type ProjectStatus } from '../schemas/project.spec.js';
import { TaskQueue, type QueueTask, type TaskPriority, type TaskState } from '../queue/index.js';
import { OrchestratorQueue } from '../queue/orchestrator-queue.js';
import * as fs from 'fs/promises';
import * as path from 'path';

export interface ServerConfig {
  port: number;
  ollamaUrl: string;
  sessionStorageDir: string;
  outputDir: string;
}

const CreateRequestSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(['website', 'api', 'library', 'cli']).default('website'),
  language: z.string().default('typescript'),
  framework: z.string().optional(),
  features: z.array(z.string()).default([]),
});

export class APIServer {
  private app: express.Application;
  private config: ServerConfig;
  private logger: Logger;
  private orchestrator: MCOrchestrator | null;
  private sessionStore: SessionStore;
  private parser: RobustParser;
  private projects: Map<string, ProjectSpec>;
  private orchestratorQueue: OrchestratorQueue;

  constructor(config: Partial<ServerConfig> = {}) {
    this.config = {
      port: config.port || 3000,
      ollamaUrl: config.ollamaUrl || 'http://localhost:11434',
      sessionStorageDir: config.sessionStorageDir || './sessions',
      outputDir: config.outputDir || './output',
    };

    this.app = express();
    this.logger = new Logger();
    this.orchestrator = null;
    this.sessionStore = new SessionStore({ storageDir: this.config.sessionStorageDir });
    this.parser = new RobustParser();
    this.projects = new Map();
    this.orchestratorQueue = new OrchestratorQueue();

    this.setupMiddleware();
    this.setupRoutes();
  }

  async initializeQueue(): Promise<void> {
    await this.orchestratorQueue.initialize();
    this.logger.info('Queue system initialized in API server');
  }

  private setupMiddleware(): void {
    this.app.use(cors());
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
  }

  private setupRoutes(): void {
    // Health check
    this.app.get('/health', (req, res) => {
      res.json({ status: 'ok', timestamp: Date.now() });
    });

    // Create project
    this.app.post('/api/projects', async (req, res, next) => {
      try {
        const input = CreateRequestSchema.parse(req.body);
        
        this.logger.info(`Creating project: ${input.name}`);
        
        const spec = ProjectSpecSchema.parse({
          name: input.name,
          description: input.description,
          type: input.type,
          techStack: {
            language: input.language,
            framework: input.framework,
          },
          features: input.features,
          outputDir: path.join(this.config.outputDir, input.name),
        });

        const task = this.buildTaskFromSpec(spec);
        
        if (!this.orchestrator) {
          throw new Error('Orchestrator not initialized');
        }

        const session = await this.sessionStore.createSession(task);
        
        this.projects.set(session.id, spec);
        
        // Start async
        this.runProject(session.id, spec, task).catch(e => {
          this.logger.error(`Project failed: ${e}`);
        });

        res.status(201).json({
          sessionId: session.id,
          name: spec.name,
          status: 'pending',
          message: 'Project queued',
        });
      } catch (e) {
        next(e);
      }
    });

    // List projects
    this.app.get('/api/projects', async (req, res) => {
      const sessions = await this.sessionStore.listSessions();
      res.json(sessions.map(s => ({
        sessionId: s.id,
        name: s.task.substring(0, 50),
        status: s.status,
        createdAt: s.createdAt,
        updatedAt: s.updatedAt,
      })));
    });

    // Get project status
    this.app.get('/api/projects/:sessionId', async (req, res, next) => {
      try {
        const session = await this.sessionStore.getSession(req.params.sessionId);
        if (!session) {
          res.status(404).json({ error: 'Project not found' });
          return;
        }

        const spec = this.projects.get(session.id);
        res.json({
          sessionId: session.id,
          name: spec?.name || session.task,
          status: this.getProjectStatus(session),
          currentStage: session.currentStage,
          completedStages: session.completedStages,
          error: session.error,
        });
      } catch (e) {
        next(e);
      }
    });

    // Get project files
    this.app.get('/api/projects/:sessionId/files', async (req, res, next) => {
      try {
        const session = await this.sessionStore.getSession(req.params.sessionId);
        if (!session) {
          res.status(404).json({ error: 'Project not found' });
          return;
        }

        const files: Array<{ path: string; content: string }> = [];
        
        const creatorOutput = session.context.creator?.output as Record<string, unknown> | undefined;
        if (creatorOutput?.files) {
          for (const file of creatorOutput.files as Array<{ path: string; content?: string }>) {
            files.push({
              path: file.path,
              content: file.content || '',
            });
          }
        }

        res.json(files);
      } catch (e) {
        next(e);
      }
    });

    // Get file content
    this.app.get('/api/projects/:sessionId/files/*', async (req, res, next) => {
      try {
        const session = await this.sessionStore.getSession(req.params.sessionId);
        if (!session) {
          res.status(404).json({ error: 'Project not found' });
          return;
        }

        const filePath = req.params[0];
        const creatorOutput = session.context.creator?.output as Record<string, unknown> | undefined;
        
        if (creatorOutput?.files) {
          const file = (creatorOutput.files as Array<{ path: string; content?: string }>)
            .find(f => f.path === filePath);
          
          if (file) {
            res.type('text/plain').send(file.content || '');
            return;
          }
        }

        res.status(404).json({ error: 'File not found' });
      } catch (e) {
        next(e);
      }
    });

    // Delete project
    this.app.delete('/api/projects/:sessionId', async (req, res, next) => {
      try {
        const deleted = await this.sessionStore.deleteSession(req.params.sessionId);
        if (deleted) {
          this.projects.delete(req.params.sessionId);
          res.json({ success: true });
        } else {
          res.status(404).json({ error: 'Project not found' });
        }
      } catch (e) {
        next(e);
      }
    });

    // Queue stats
    this.app.get('/api/queue/stats', async (req, res, next) => {
      try {
        const stats = await this.orchestratorQueue.getTaskStats();
        res.json(stats);
      } catch (e) {
        next(e);
      }
    });

    // Enqueue task
    this.app.post('/api/queue/tasks', async (req, res, next) => {
      try {
        const { task, priority = 1, metadata } = req.body;
        if (!task) {
          res.status(400).json({ error: 'Task is required' });
          return;
        }

        const queueTask = await this.orchestratorQueue.submitTask(task, priority as TaskPriority, metadata);
        res.status(201).json(queueTask);
      } catch (e) {
        next(e);
      }
    });

    // Get task
    this.app.get('/api/queue/tasks/:taskId', async (req, res, next) => {
      try {
        const task = await this.orchestratorQueue.getTask(req.params.taskId);
        if (!task) {
          res.status(404).json({ error: 'Task not found' });
          return;
        }
        res.json(task);
      } catch (e) {
        next(e);
      }
    });

    // List tasks
    this.app.get('/api/queue/tasks', async (req, res, next) => {
      try {
        const tasks = await this.orchestratorQueue.getAllTasks();
        res.json(tasks);
      } catch (e) {
        next(e);
      }
    });

    // Cancel task
    this.app.delete('/api/queue/tasks/:taskId', async (req, res, next) => {
      try {
        const success = await this.orchestratorQueue.cancelTask(req.params.taskId);
        if (success) {
          res.json({ success: true });
        } else {
          res.status(404).json({ error: 'Task not found' });
        }
      } catch (e) {
        next(e);
      }
    });

    // Start scheduler
    this.app.post('/api/queue/start', async (req, res) => {
      this.orchestratorQueue.startScheduler();
      res.json({ status: 'started' });
    });

    // Stop scheduler
    this.app.post('/api/queue/stop', async (req, res) => {
      this.orchestratorQueue.stopScheduler();
      res.json({ status: 'stopped' });
    });

    // Error handler
    this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      this.logger.error(`API error: ${err.message}`);
      res.status(500).json({ error: err.message });
    });
  }

  private buildTaskFromSpec(spec: ProjectSpec): string {
    const parts = [
      `Create a ${spec.type} project: ${spec.name}`,
    ];

    if (spec.description) {
      parts.push(spec.description);
    }

    if (spec.techStack.framework) {
      parts.push(`Using: ${spec.techStack.framework}`);
    }

    if (spec.features.length > 0) {
      parts.push(`Features: ${spec.features.join(', ')}`);
    }

    return parts.join('. ') + '.';
  }

  private getProjectStatus(session: Session): ProjectStatus['status'] {
    if (session.error) return 'failed';
    if (session.currentStage === 'complete') return 'completed';
    if (session.completedStages.length > 0) return 'running';
    return 'pending';
  }

  private async runProject(sessionId: string, spec: ProjectSpec, task: string): Promise<void> {
    try {
      if (!this.orchestrator) return;

      const state = await this.orchestrator.run({ task, sessionId });
      
      const creatorOutput = state.context.creator?.output as Record<string, unknown> | undefined;
      if (creatorOutput?.files) {
        const outDir = spec.outputDir;
        await fs.mkdir(outDir, { recursive: true });

        for (const file of creatorOutput.files as Array<{ path: string; content?: string; operation: string }>) {
          if (file.operation === 'create' && file.content) {
            const filePath = path.join(outDir, file.path);
            await fs.mkdir(path.dirname(filePath), { recursive: true });
            await fs.writeFile(filePath, file.content, 'utf-8');
            this.logger.info(`Written: ${file.path}`);
          }
        }
      }

      this.logger.info(`Project ${sessionId} completed`);
    } catch (e) {
      this.logger.error(`Project ${sessionId} failed: ${e}`);
    }
  }

  async start(): Promise<void> {
    await this.sessionStore.initialize();
    
    this.orchestrator = new MCOrchestrator({
      maxRetries: 3,
      timeout: 120000,
      ollamaUrl: this.config.ollamaUrl,
      sessionStorageDir: this.config.sessionStorageDir,
    });

    await this.orchestrator.initialize();

    await this.initializeQueue();

    return new Promise((resolve) => {
      this.app.listen(this.config.port, () => {
        this.logger.info(`API Server listening on port ${this.config.port}`);
        resolve();
      });
    });
  }
}