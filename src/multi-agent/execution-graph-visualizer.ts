import type { TaskNode, DependencyEdge } from './dependency-graph-engine.js';
import type { Conflict } from './conflict-detector.js';

export interface GraphNode {
  id: string;
  label: string;
  status: string;
  role: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  label: string;
  type: string;
}

export interface ExecutionGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  metadata: {
    totalNodes: number;
    totalEdges: number;
    rootNodes: string[];
    leafNodes: string[];
  };
}

export interface DependencyGraphVisualization {
  dot: string;
  mermaid: string;
}

export interface RetryPropagationVisualization {
  dot: string;
  mermaid: string;
  affectedNodes: string[];
}

export interface ConflictPathVisualization {
  dot: string;
  mermaid: string;
  conflictNodes: string[];
}

export class ExecutionGraphVisualizer {
  generateDependencyGraph(nodes: TaskNode[], edges: DependencyEdge[]): ExecutionGraph {
    const graphNodes: GraphNode[] = nodes.map((node) => ({
      id: node.id,
      label: node.name,
      status: node.status,
      role: node.role,
    }));

    const graphEdges: GraphEdge[] = edges.map((edge) => ({
      from: edge.from,
      to: edge.to,
      label: edge.type,
      type: edge.type,
    }));

    const rootNodes = nodes
      .filter((n) => n.dependencies.length === 0)
      .map((n) => n.id);

    const hasOutgoing = new Set<string>();
    for (const edge of edges) {
      hasOutgoing.add(edge.from);
    }

    const leafNodes = nodes
      .filter((n) => !hasOutgoing.has(n.id))
      .map((n) => n.id);

    return {
      nodes: graphNodes,
      edges: graphEdges,
      metadata: {
        totalNodes: nodes.length,
        totalEdges: edges.length,
        rootNodes,
        leafNodes,
      },
    };
  }

  toDot(graph: ExecutionGraph): string {
    const lines = ['digraph ExecutionGraph {'];
    lines.push('  rankdir=LR;');
    lines.push('  node [shape=box, style=filled];');
    lines.push('');

    const statusColors: Record<string, string> = {
      pending: '#ffffcc',
      ready: '#ccffcc',
      executing: '#ccccff',
      completed: '#99ff99',
      failed: '#ff9999',
    };

    for (const node of graph.nodes) {
      const color = statusColors[node.status] || '#ffffff';
      lines.push(
        `  "${node.id}" [label="${node.label}\\n(${node.role})", fillcolor="${color}"];`
      );
    }

    lines.push('');

    for (const edge of graph.edges) {
      const style = edge.type === 'hard' ? 'solid' : 'dashed';
      lines.push(`  "${edge.from}" -> "${edge.to}" [style=${style}];`);
    }

    lines.push('}');

    return lines.join('\n');
  }

  toMermaid(graph: ExecutionGraph): string {
    const lines = ['graph LR'];

    const statusIcons: Record<string, string> = {
      pending: '⏳',
      ready: '✅',
      executing: '🔄',
      completed: '✔️',
      failed: '❌',
    };

    for (const node of graph.nodes) {
      const icon = statusIcons[node.status] || '❓';
      lines.push(
        `  ${node.id.replace(/[^a-zA-Z0-9_]/g, '_')}["${icon} ${node.label} (${node.role})"]`
      );
    }

    lines.push('');

    for (const edge of graph.edges) {
      const fromId = edge.from.replace(/[^a-zA-Z0-9_]/g, '_');
      const toId = edge.to.replace(/[^a-zA-Z0-9_]/g, '_');
      const lineStyle = edge.type === 'hard' ? '-->' : '-.->';
      lines.push(`  ${fromId} ${lineStyle} ${toId}`);
    }

    return lines.join('\n');
  }

  generateRetryVisualization(
    graph: ExecutionGraph,
    retryNodes: Map<string, number>
  ): RetryPropagationVisualization {
    const affectedNodes: string[] = [];

    for (const [nodeId, retryCount] of retryNodes) {
      if (retryCount > 0) {
        affectedNodes.push(nodeId);

        for (const edge of graph.edges) {
          if (edge.from === nodeId && !affectedNodes.includes(edge.to)) {
            affectedNodes.push(edge.to);
          }
        }
      }
    }

    const dotLines = ['digraph RetryPropagation {'];
    dotLines.push('  rankdir=LR;');
    dotLines.push('  node [shape=box, style=filled];');
    dotLines.push('');

    for (const node of graph.nodes) {
      const isAffected = affectedNodes.includes(node.id);
      const retryCount = retryNodes.get(node.id) || 0;

      if (isAffected && retryCount > 0) {
        dotLines.push(
          `  "${node.id}" [label="${node.label}\\n(Retries: ${retryCount})", fillcolor="#ffcc66"];`
        );
      } else {
        dotLines.push(`  "${node.id}" [label="${node.label}", fillcolor="#ffffff"];`);
      }
    }

    dotLines.push('');

    for (const edge of graph.edges) {
      const isAffected =
        affectedNodes.includes(edge.from) && affectedNodes.includes(edge.to);
      const style = isAffected ? 'bold,color=red' : 'solid';
      dotLines.push(`  "${edge.from}" -> "${edge.to}" [${style}];`);
    }

    dotLines.push('}');

    return {
      dot: dotLines.join('\n'),
      mermaid: this.generateMermaidForRetry(graph, affectedNodes, retryNodes),
      affectedNodes,
    };
  }

  private generateMermaidForRetry(
    graph: ExecutionGraph,
    affectedNodes: string[],
    retryNodes: Map<string, number>
  ): string {
    const lines = ['graph LR'];

    for (const node of graph.nodes) {
      const nodeId = node.id.replace(/[^a-zA-Z0-9_]/g, '_');
      const retryCount = retryNodes.get(node.id) || 0;
      const icon = retryCount > 0 ? `🔁${retryCount}` : '✅';
      lines.push(`  ${nodeId}["${icon} ${node.label}"]`);
    }

    lines.push('');

    for (const edge of graph.edges) {
      const fromId = edge.from.replace(/[^a-zA-Z0-9_]/g, '_');
      const toId = edge.to.replace(/[^a-zA-Z0-9_]/g, '_');
      const isAffected =
        affectedNodes.includes(edge.from) && affectedNodes.includes(edge.to);
      const lineStyle = isAffected ? '==>' : '-->';
      lines.push(`  ${fromId} ${lineStyle} ${toId}`);
    }

    return lines.join('\n');
  }

  generateConflictVisualization(
    graph: ExecutionGraph,
    conflicts: Conflict[]
  ): ConflictPathVisualization {
    const conflictNodes = new Set<string>();

    for (const conflict of conflicts) {
      conflictNodes.add(conflict.source);
      conflictNodes.add(conflict.target);
    }

    const dotLines = ['digraph ConflictPaths {'];
    dotLines.push('  rankdir=LR;');
    dotLines.push('  node [shape=box, style=filled];');
    dotLines.push('');

    for (const node of graph.nodes) {
      const isConflict = conflictNodes.has(node.id);
      const fillcolor = isConflict ? '#ff6666' : '#ffffff';
      dotLines.push(
        `  "${node.id}" [label="${node.label}\\n(${node.role})", fillcolor="${fillcolor}"];`
      );
    }

    dotLines.push('');

    for (const edge of graph.edges) {
      const isConflict =
        conflictNodes.has(edge.from) && conflictNodes.has(edge.to);
      const style = isConflict ? 'bold,color=red,penwidth=2' : 'solid';
      dotLines.push(`  "${edge.from}" -> "${edge.to}" [${style}];`);
    }

    dotLines.push('}');

    return {
      dot: dotLines.join('\n'),
      mermaid: this.generateMermaidForConflicts(graph, Array.from(conflictNodes)),
      conflictNodes: Array.from(conflictNodes),
    };
  }

  private generateMermaidForConflicts(graph: ExecutionGraph, conflictNodes: string[]): string {
    const lines = ['graph LR'];

    for (const node of graph.nodes) {
      const nodeId = node.id.replace(/[^a-zA-Z0-9_]/g, '_');
      const isConflict = conflictNodes.includes(node.id);
      const icon = isConflict ? '⚠️' : '✅';
      lines.push(`  ${nodeId}["${icon} ${node.label} (${node.role})"]`);
    }

    lines.push('');

    for (const edge of graph.edges) {
      const fromId = edge.from.replace(/[^a-zA-Z0-9_]/g, '_');
      const toId = edge.to.replace(/[^a-zA-Z0-9_]/g, '_');
      const isConflict = conflictNodes.includes(edge.from) && conflictNodes.includes(edge.to);
      const lineStyle = isConflict ? '==>' : '-->';
      lines.push(`  ${fromId} ${lineStyle} ${toId}`);
    }

    return lines.join('\n');
  }

  generateExecutionOrderVisualization(
    executionOrder: string[],
    parallelGroups: string[][]
  ): DependencyGraphVisualization {
    const nodes: GraphNode[] = [];
    const edges: GraphEdge[] = [];

    for (let i = 0; i < parallelGroups.length; i++) {
      for (const nodeId of parallelGroups[i]) {
        nodes.push({
          id: nodeId,
          label: `Level ${i}: ${nodeId}`,
          status: 'pending',
          role: '',
        });

        if (i > 0) {
          for (const prevNode of parallelGroups[i - 1]) {
            edges.push({
              from: prevNode,
              to: nodeId,
              label: 'depends',
              type: 'hard',
            });
          }
        }
      }
    }

    const graph: ExecutionGraph = {
      nodes,
      edges,
      metadata: {
        totalNodes: nodes.length,
        totalEdges: edges.length,
        rootNodes: parallelGroups[0] || [],
        leafNodes: parallelGroups[parallelGroups.length - 1] || [],
      },
    };

    return {
      dot: this.toDot(graph),
      mermaid: this.toMermaid(graph),
    };
  }
}
