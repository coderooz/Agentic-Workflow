import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';

export interface SharedContext {
  key: string;
  value: unknown;
  updatedBy: string;
  updatedAt: number;
}

export interface AgentMessage {
  id: string;
  from: string;
  to?: string;
  type: 'result' | 'status' | 'request' | 'broadcast';
  payload: unknown;
  timestamp: number;
}

export class CommunicationBus extends EventEmitter {
  private logger: Logger;
  private sharedContext: Map<string, SharedContext>;
  private messageQueue: AgentMessage[];
  private maxQueueSize: number;

  constructor(maxQueueSize: number = 100) {
    super();

    this.maxQueueSize = maxQueueSize;
    this.sharedContext = new Map();
    this.messageQueue = [];
    this.logger = new Logger();
  }

  setSharedValue(key: string, value: unknown, updatedBy: string): void {
    const context: SharedContext = {
      key,
      value,
      updatedBy,
      updatedAt: Date.now(),
    };

    this.sharedContext.set(key, context);
    this.logger.info(`[CommunicationBus] ${updatedBy} set: ${key}`);
    
    this.emit('context:updated', { key, value, updatedBy });
  }

  getSharedValue<T>(key: string): T | null {
    const context = this.sharedContext.get(key);
    return (context?.value as T) || null;
  }

  getAllSharedValues(): Record<string, unknown> {
    const result: Record<string, unknown> = {};
    
    for (const [key, context] of this.sharedContext) {
      result[key] = context.value;
    }
    
    return result;
  }

  sendMessage(from: string, to: string | undefined, type: AgentMessage['type'], payload: unknown): string {
    const message: AgentMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      from,
      to,
      type,
      payload,
      timestamp: Date.now(),
    };

    this.messageQueue.push(message);

    if (this.messageQueue.length > this.maxQueueSize) {
      this.messageQueue.shift();
    }

    if (to) {
      this.logger.info(`[CommunicationBus] ${from} → ${to}: ${type}`);
      this.emit('message:sent', message);
    } else {
      this.logger.info(`[CommunicationBus] ${from} broadcast: ${type}`);
      this.emit('message:broadcast', message);
    }

    return message.id;
  }

  broadcastMessage(from: string, type: AgentMessage['type'], payload: unknown): string {
    return this.sendMessage(from, undefined, type, payload);
  }

  getMessages(from?: string, to?: string): AgentMessage[] {
    let messages = [...this.messageQueue];

    if (from) {
      messages = messages.filter(m => m.from === from);
    }
    if (to) {
      messages = messages.filter(m => m.to === to);
    }

    return messages;
  }

  clearMessages(): void {
    const count = this.messageQueue.length;
    this.messageQueue = [];
    this.logger.info(`[CommunicationBus] Cleared ${count} messages`);
  }

  export(): { context: SharedContext[]; messages: AgentMessage[] } {
    return {
      context: Array.from(this.sharedContext.values()),
      messages: [...this.messageQueue],
    };
  }
}

export const communicationBus = new CommunicationBus();