import { EventEmitter } from 'events';
import { Logger } from '../utils/logger.js';
import type { Role } from '../roles/planner/types.js';

export interface TaskNode {
  id: string;
  name: string;
  description: string;
  role: Role;
  estimatedDuration: number;
  dependencies: string[];
  status: 'pending' | 'ready' | 'executing' | 'completed' | 'failed';
  output?: unknown;
  error?: string;
  retryCount: number;
  metadata: Record<string, unknown>;
}

export interface DependencyEdge {
  from: string;
  to: string;
  type: 'hard' | 'soft';
}

export interface CriticalPath {
  nodes: string[];
  totalDuration: number;
}

export interface GraphAnalysis {
  isCyclic: boolean;
  cycles: string[][];
  parallelizableBranches: string[][];
  criticalPath: CriticalPath;
  totalNodes: number;
  rootNodes: string[];
  leafNodes: string[];
  maxDepth: number;
}

export class DependencyGraphEngine extends EventEmitter {
  private nodes: Map<string, TaskNode>;
  private edges: Map<string, DependencyEdge[]>;
  private logger: Logger;

  constructor() {
    super();
    this.nodes = new Map();
    this.edges = new Map();
    this.logger = new Logger();
  }

  addNode(node: TaskNode): void {
    this.nodes.set(node.id, { ...node, dependencies: [...node.dependencies], metadata: { ...node.metadata } });

    if (!this.edges.has(node.id)) {
      this.edges.set(node.id, []);
    }

    for (const depId of node.dependencies) {
      if (!this.edges.has(depId)) {
        this.edges.set(depId, []);
      }

      const edge: DependencyEdge = { from: depId, to: node.id, type: 'hard' };
      this.edges.get(depId)!.push(edge);
    }

    this.logger.debug(`Added node: ${node.id} with ${node.dependencies.length} dependencies`);
    this.emit('node:added', node);
  }

  removeNode(nodeId: string): boolean {
    if (!this.nodes.has(nodeId)) return false;

    this.nodes.delete(nodeId);

    for (const [id, edgeList] of this.edges) {
      this.edges.set(
        id,
        edgeList.filter((e) => e.from !== nodeId && e.to !== nodeId)
      );
    }

    this.edges.delete(nodeId);
    this.logger.debug(`Removed node: ${nodeId}`);
    return true;
  }

  updateNodeStatus(nodeId: string, status: TaskNode['status'], output?: unknown, error?: string): void {
    const node = this.nodes.get(nodeId);
    if (!node) return;

    node.status = status;
    if (output !== undefined) node.output = output;
    if (error !== undefined) node.error = error;

    this.propagateStatusChange(nodeId);
    this.emit('node:status', { nodeId, status });
  }

  incrementRetryCount(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (node) {
      node.retryCount++;
      this.emit('node:retry', { nodeId, retryCount: node.retryCount });
    }
  }

  getNode(nodeId: string): TaskNode | undefined {
    return this.nodes.get(nodeId);
  }

  getAllNodes(): TaskNode[] {
    return Array.from(this.nodes.values());
  }

  getReadyNodes(): TaskNode[] {
    const ready: TaskNode[] = [];

    for (const node of this.nodes.values()) {
      if (node.status === 'pending') {
        const allDepsMet = node.dependencies.every((depId) => {
          const dep = this.nodes.get(depId);
          return dep && dep.status === 'completed';
        });

        if (allDepsMet) {
          node.status = 'ready';
          ready.push(node);
        }
      }
    }

    return ready;
  }

  getDownstreamNodes(nodeId: string): string[] {
    const downstream: string[] = [];
    const visited = new Set<string>();

    const traverse = (id: string) => {
      if (visited.has(id)) return;
      visited.add(id);

      const edgeList = this.edges.get(id) || [];
      for (const edge of edgeList) {
        downstream.push(edge.to);
        traverse(edge.to);
      }
    };

    traverse(nodeId);
    return downstream;
  }

  getUpstreamNodes(nodeId: string): string[] {
    const node = this.nodes.get(nodeId);
    if (!node) return [];

    const upstream: string[] = [];
    const visited = new Set<string>();

    const traverse = (id: string) => {
      if (visited.has(id)) return;
      visited.add(id);

      const depNode = this.nodes.get(id);
      if (depNode) {
        for (const depId of depNode.dependencies) {
          upstream.push(depId);
          traverse(depId);
        }
      }
    };

    traverse(nodeId);
    return upstream;
  }

  analyze(): GraphAnalysis {
    const isCyclic = this.detectCycles();
    const cycles = this.getAllCycles();
    const parallelizableBranches = this.findParallelizableBranches();
    const criticalPath = this.findCriticalPath();
    const rootNodes = this.findRootNodes();
    const leafNodes = this.findLeafNodes();
    const maxDepth = this.calculateMaxDepth();

    return {
      isCyclic,
      cycles,
      parallelizableBranches,
      criticalPath,
      totalNodes: this.nodes.size,
      rootNodes,
      leafNodes,
      maxDepth,
    };
  }

  detectCycles(): boolean {
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const hasCycle = (nodeId: string): boolean => {
      if (recursionStack.has(nodeId)) return true;
      if (visited.has(nodeId)) return false;

      visited.add(nodeId);
      recursionStack.add(nodeId);

      const edgeList = this.edges.get(nodeId) || [];
      for (const edge of edgeList) {
        if (hasCycle(edge.to)) return true;
      }

      recursionStack.delete(nodeId);
      return false;
    };

    for (const nodeId of this.nodes.keys()) {
      if (hasCycle(nodeId)) return true;
    }

    return false;
  }

  private getAllCycles(): string[][] {
    const cycles: string[][] = [];
    const visited = new Set<string>();
    const path: string[] = [];
    const pathSet = new Set<string>();

    const findCycles = (nodeId: string) => {
      if (pathSet.has(nodeId)) {
        const cycleStart = path.indexOf(nodeId);
        const cycle = path.slice(cycleStart).concat([nodeId]);
        cycles.push(cycle);
        return;
      }

      if (visited.has(nodeId)) return;

      path.push(nodeId);
      pathSet.add(nodeId);

      const edgeList = this.edges.get(nodeId) || [];
      for (const edge of edgeList) {
        findCycles(edge.to);
      }

      path.pop();
      pathSet.delete(nodeId);
      visited.add(nodeId);
    };

    for (const nodeId of this.nodes.keys()) {
      if (!visited.has(nodeId)) {
        findCycles(nodeId);
      }
    }

    return cycles;
  }

  breakCycles(): DependencyEdge[] {
    const removed: DependencyEdge[] = [];
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const breakCycle = (nodeId: string) => {
      if (recursionStack.has(nodeId)) {
        const edgeList = this.edges.get(nodeId) || [];
        for (let i = edgeList.length - 1; i >= 0; i--) {
          const edge = edgeList[i];
          if (this.isInRecursionPath(edge.to, recursionStack)) {
            edgeList.splice(i, 1);
            removed.push(edge);
            this.logger.warn(`Broke cycle edge: ${edge.from} -> ${edge.to}`);
          }
        }
        return;
      }

      if (visited.has(nodeId)) return;

      recursionStack.add(nodeId);

      const edgeList = this.edges.get(nodeId) || [];
      for (const edge of edgeList) {
        breakCycle(edge.to);
      }

      recursionStack.delete(nodeId);
      visited.add(nodeId);
    };

    for (const nodeId of this.nodes.keys()) {
      breakCycle(nodeId);
    }

    return removed;
  }

  private isInRecursionPath(nodeId: string, stack: Set<string>): boolean {
    return stack.has(nodeId);
  }

  findParallelizableBranches(): string[][] {
    const levels: Map<string, number> = new Map();

    const getLevel = (nodeId: string): number => {
      if (levels.has(nodeId)) return levels.get(nodeId)!;

      const node = this.nodes.get(nodeId);
      if (!node || node.dependencies.length === 0) {
        levels.set(nodeId, 0);
        return 0;
      }

      let maxDepLevel = -1;
      for (const depId of node.dependencies) {
        maxDepLevel = Math.max(maxDepLevel, getLevel(depId));
      }

      const level = maxDepLevel + 1;
      levels.set(nodeId, level);
      return level;
    };

    for (const nodeId of this.nodes.keys()) {
      getLevel(nodeId);
    }

    const branches: Map<number, string[]> = new Map();

    for (const [nodeId, level] of levels) {
      if (!branches.has(level)) {
        branches.set(level, []);
      }
      branches.get(level)!.push(nodeId);
    }

    return Array.from(branches.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, nodes]) => nodes);
  }

  findCriticalPath(): CriticalPath {
    const longestPath: Map<string, { duration: number; path: string[] }> = new Map();

    const calculateLongestPath = (nodeId: string): { duration: number; path: string[] } => {
      if (longestPath.has(nodeId)) {
        return longestPath.get(nodeId)!;
      }

      const node = this.nodes.get(nodeId);
      if (!node) {
        return { duration: 0, path: [] };
      }

      if (node.dependencies.length === 0) {
        const result = { duration: node.estimatedDuration, path: [nodeId] };
        longestPath.set(nodeId, result);
        return result;
      }

      let maxDuration = 0;
      let maxPath: string[] = [];

      for (const depId of node.dependencies) {
        const depResult = calculateLongestPath(depId);
        if (depResult.duration > maxDuration) {
          maxDuration = depResult.duration;
          maxPath = depResult.path;
        }
      }

      const result = {
        duration: maxDuration + node.estimatedDuration,
        path: [...maxPath, nodeId],
      };
      longestPath.set(nodeId, result);
      return result;
    };

    let criticalPath: CriticalPath = { nodes: [], totalDuration: 0 };

    for (const nodeId of this.nodes.keys()) {
      const result = calculateLongestPath(nodeId);
      if (result.duration > criticalPath.totalDuration) {
        criticalPath = { nodes: result.path, totalDuration: result.duration };
      }
    }

    return criticalPath;
  }

  private findRootNodes(): string[] {
    const roots: string[] = [];

    for (const [nodeId, node] of this.nodes) {
      if (node.dependencies.length === 0) {
        roots.push(nodeId);
      }
    }

    return roots;
  }

  private findLeafNodes(): string[] {
    const hasOutgoing = new Set<string>();

    for (const edgeList of this.edges.values()) {
      for (const edge of edgeList) {
        hasOutgoing.add(edge.from);
      }
    }

    const leaves: string[] = [];
    for (const nodeId of this.nodes.keys()) {
      if (!hasOutgoing.has(nodeId)) {
        leaves.push(nodeId);
      }
    }

    return leaves;
  }

  private calculateMaxDepth(): number {
    const depths: Map<string, number> = new Map();

    const getDepth = (nodeId: string): number => {
      if (depths.has(nodeId)) return depths.get(nodeId)!;

      const node = this.nodes.get(nodeId);
      if (!node || node.dependencies.length === 0) {
        depths.set(nodeId, 1);
        return 1;
      }

      let maxDepth = 0;
      for (const depId of node.dependencies) {
        maxDepth = Math.max(maxDepth, getDepth(depId));
      }

      const depth = maxDepth + 1;
      depths.set(nodeId, depth);
      return depth;
    };

    let overallMaxDepth = 0;
    for (const nodeId of this.nodes.keys()) {
      overallMaxDepth = Math.max(overallMaxDepth, getDepth(nodeId));
    }

    return overallMaxDepth;
  }

  private propagateStatusChange(nodeId: string): void {
    const downstream = this.getDownstreamNodes(nodeId);

    for (const downstreamId of downstream) {
      const downstreamNode = this.nodes.get(downstreamId);
      if (downstreamNode && downstreamNode.status === 'pending') {
        const allDepsMet = downstreamNode.dependencies.every((depId) => {
          const dep = this.nodes.get(depId);
          return dep && dep.status === 'completed';
        });

        if (allDepsMet) {
          downstreamNode.status = 'ready';
          this.emit('node:ready', { nodeId: downstreamId });
        }
      }
    }
  }

  exportGraph(): { nodes: TaskNode[]; edges: DependencyEdge[] } {
    const allEdges: DependencyEdge[] = [];
    for (const edgeList of this.edges.values()) {
      allEdges.push(...edgeList);
    }

    return {
      nodes: Array.from(this.nodes.values()),
      edges: allEdges,
    };
  }

  clear(): void {
    this.nodes.clear();
    this.edges.clear();
    this.logger.info('Dependency graph cleared');
  }
}
