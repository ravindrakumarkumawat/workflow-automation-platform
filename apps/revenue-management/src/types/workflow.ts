import { Node, Edge } from '@xyflow/react';

export type NodeType = 'trigger' | 'controller' | 'activity';

export interface NodeData {
  label: string;
  type: NodeType;
  description?: string;
  params?: Record<string, string>;
  config?: Record<string, any>;
  icon?: string;
  status?: 'idle' | 'running' | 'success' | 'error';
  errorMessage?: string;
}

export interface WorkflowNode extends Node {
  // Ensure compatibility with React Flow Node `data` index signature
  data: NodeData & Record<string, unknown>;
}

export interface WorkflowEdge extends Edge {
  data?: {
    label?: string;
    condition?: string;
  };
}

export interface Workflow {
  id: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt?: string;
  updatedAt?: string;
}

export interface NodeTemplate {
  id: string;
  name: string;
  type: NodeType;
  description: string;
  icon: string;
  defaultLabel: string;
  defaultParams: Record<string, string>;
  color: string;
  documentation?: string;
}
