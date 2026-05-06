import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface NegotiationRequest {
  id: string;
  initiator: string;
  type: 'task_ownership' | 'execution_order' | 'resource_priority' | 'conflict_resolution';
  target: string;
  proposal: Record<string, unknown>;
  timestamp: number;
  status: 'pending' | 'accepted' | 'rejected' | 'countered';
}

export interface NegotiationResponse {
  requestorId: string;
  responderId: string;
  decision: 'accept' | 'reject' | 'counter';
  counterProposal?: Record<string, unknown>;
  reason?: string;
  timestamp: number;
}

export interface NegotiationResult {
  requestId: string;
  resolved: boolean;
  decision: 'accepted' | 'rejected' | 'compromised';
  finalAgreement: Record<string, unknown>;
  rounds: number;
  participants: string[];
}

export interface AgentCapability {
  role: Role;
  priority: number;
  currentLoad: number;
  maxLoad: number;
  specialization: string[];
}

export class AgentNegotiator extends EventEmitter {
  private logger: Logger;
  private activeRequests: Map<string, NegotiationRequest>;
  private responses: Map<string, NegotiationResponse[]>;
  private agentCapabilities: Map<string, AgentCapability>;
  private maxRounds: number;

  constructor(maxRounds: number = 3) {
    super();
    this.logger = new Logger();
    this.activeRequests = new Map();
    this.responses = new Map();
    this.agentCapabilities = new Map();
    this.maxRounds = maxRounds;
  }

  registerAgent(agentId: string, capability: AgentCapability): void {
    this.agentCapabilities.set(agentId, { ...capability, specialization: [...capability.specialization] });
  }

  initiateNegotiation(
    initiator: string,
    type: NegotiationRequest['type'],
    target: string,
    proposal: Record<string, unknown>
  ): NegotiationRequest {
    const request: NegotiationRequest = {
      id: `neg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      initiator,
      type,
      target,
      proposal,
      timestamp: Date.now(),
      status: 'pending',
    };

    this.activeRequests.set(request.id, request);
    this.responses.set(request.id, []);

    this.logger.info(`[${initiator}] Negotiation initiated: ${type} -> ${target}`);
    this.emit('negotiation:initiated', request);

    return request;
  }

  respondToNegotiation(
    requestId: string,
    responderId: string,
    decision: NegotiationResponse['decision'],
    counterProposal?: Record<string, unknown>,
    reason?: string
  ): void {
    const request = this.activeRequests.get(requestId);
    if (!request) {
      this.logger.warn(`Negotiation not found: ${requestId}`);
      return;
    }

    const response: NegotiationResponse = {
      requestorId: request.initiator,
      responderId,
      decision,
      counterProposal,
      reason,
      timestamp: Date.now(),
    };

    const responses = this.responses.get(requestId) || [];
    responses.push(response);
    this.responses.set(requestId, responses);

    if (decision === 'accept') {
      request.status = 'accepted';
      this.logger.info(`[${responderId}] Accepted negotiation: ${requestId}`);
    } else if (decision === 'reject') {
      request.status = 'rejected';
      this.logger.info(`[${responderId}] Rejected negotiation: ${requestId}`);
    } else if (decision === 'counter') {
      request.status = 'countered';
      this.logger.info(`[${responderId}] Countered negotiation: ${requestId}`);
    }

    this.emit('negotiation:response', { requestId, response });
  }

  resolveNegotiation(requestId: string): NegotiationResult | null {
    const request = this.activeRequests.get(requestId);
    if (!request) return null;

    const responses = this.responses.get(requestId) || [];

    if (responses.length === 0) {
      const result: NegotiationResult = {
        requestId,
        resolved: true,
        decision: 'accepted',
        finalAgreement: { ...request.proposal },
        rounds: 0,
        participants: [request.initiator],
      };

      this.logger.info(`Negotiation auto-resolved (no responses): ${requestId}`);
      return result;
    }

    const allAccepted = responses.every((r) => r.decision === 'accept');
    const anyRejected = responses.some((r) => r.decision === 'reject');
    const anyCountered = responses.some((r) => r.decision === 'counter');

    let result: NegotiationResult;

    if (allAccepted) {
      result = {
        requestId,
        resolved: true,
        decision: 'accepted',
        finalAgreement: { ...request.proposal },
        rounds: responses.length,
        participants: [request.initiator, ...responses.map((r) => r.responderId)],
      };
    } else if (anyRejected) {
      result = {
        requestId,
        resolved: true,
        decision: 'rejected',
        finalAgreement: {},
        rounds: responses.length,
        participants: [request.initiator, ...responses.map((r) => r.responderId)],
      };
    } else if (anyCountered) {
      const counterResponses = responses.filter((r) => r.decision === 'counter');
      const lastCounter = counterResponses[counterResponses.length - 1];

      result = {
        requestId,
        resolved: true,
        decision: 'compromised',
        finalAgreement: lastCounter.counterProposal || {},
        rounds: responses.length,
        participants: [request.initiator, ...responses.map((r) => r.responderId)],
      };
    } else {
      result = {
        requestId,
        resolved: true,
        decision: 'rejected',
        finalAgreement: {},
        rounds: responses.length,
        participants: [request.initiator, ...responses.map((r) => r.responderId)],
      };
    }

    this.activeRequests.delete(requestId);
    this.logger.info(`Negotiation resolved: ${requestId} -> ${result.decision}`);
    this.emit('negotiation:resolved', result);

    return result;
  }

  negotiateTaskOwnership(
    claimant: string,
    taskId: string,
    competitors: string[]
  ): NegotiationResult {
    const request = this.initiateNegotiation(
      claimant,
      'task_ownership',
      taskId,
      { taskId, claimedBy: claimant, reason: 'task_capability_match' }
    );

    for (const competitor of competitors) {
      const competitorCap = this.agentCapabilities.get(competitor);
      const claimantCap = this.agentCapabilities.get(claimant);

      if (competitorCap && claimantCap) {
        const claimantPriority = this.calculatePriority(claimantCap, taskId);
        const competitorPriority = this.calculatePriority(competitorCap, taskId);

        if (claimantPriority >= competitorPriority) {
          this.respondToNegotiation(request.id, competitor, 'accept');
        } else {
          this.respondToNegotiation(
            request.id,
            competitor,
            'counter',
            { taskId, claimedBy: competitor, reason: 'higher_capability_match' },
            `Agent ${competitor} has higher priority for ${taskId}`
          );
        }
      } else {
        this.respondToNegotiation(request.id, competitor, 'accept');
      }
    }

    return this.resolveNegotiation(request.id)!;
  }

  negotiateExecutionOrder(
    initiator: string,
    taskId: string,
    proposedOrder: string[],
    otherAgents: string[]
  ): NegotiationResult {
    const request = this.initiateNegotiation(
      initiator,
      'execution_order',
      taskId,
      { taskId, proposedOrder }
    );

    for (const agent of otherAgents) {
      this.respondToNegotiation(request.id, agent, 'accept');
    }

    return this.resolveNegotiation(request.id)!;
  }

  negotiateResourcePriority(
    initiator: string,
    resourceId: string,
    priority: number,
    competitors: string[]
  ): NegotiationResult {
    const request = this.initiateNegotiation(
      initiator,
      'resource_priority',
      resourceId,
      { resourceId, priority, requestedBy: initiator }
    );

    for (const competitor of competitors) {
      const competitorCap = this.agentCapabilities.get(competitor);
      if (competitorCap && competitorCap.priority > priority) {
        this.respondToNegotiation(
          request.id,
          competitor,
          'counter',
          { resourceId, priority: competitorCap.priority, requestedBy: competitor },
          `Agent ${competitor} has higher priority (${competitorCap.priority})`
        );
      } else {
        this.respondToNegotiation(request.id, competitor, 'accept');
      }
    }

    return this.resolveNegotiation(request.id)!;
  }

  private calculatePriority(capability: AgentCapability, taskId: string): number {
    let priority = capability.priority;

    if (capability.currentLoad >= capability.maxLoad) {
      priority *= 0.5;
    }

    const taskLower = taskId.toLowerCase();
    for (const spec of capability.specialization) {
      if (taskLower.includes(spec.toLowerCase())) {
        priority *= 1.5;
      }
    }

    return priority;
  }

  getActiveRequests(): NegotiationRequest[] {
    return Array.from(this.activeRequests.values());
  }

  clear(): void {
    this.activeRequests.clear();
    this.responses.clear();
  }
}
