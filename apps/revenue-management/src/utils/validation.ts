import { WorkflowNode, WorkflowEdge, Workflow } from '../types/workflow';

export const validateWorkflow = (workflow: Workflow): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Check at least one trigger node exists
  const triggerNodes = workflow.nodes.filter(n => n.data?.type === 'trigger');
  if (triggerNodes.length === 0) {
    errors.push('At least one trigger node is required');
  }

  // Check only one trigger node (optional but recommended)
  if (triggerNodes.length > 1) {
    errors.push('Multiple trigger nodes detected - consider using only one trigger');
  }

  // Check trigger nodes don't have incoming edges
  const triggerIds = triggerNodes.map(n => n.id);
  const triggerWithIncoming = workflow.edges.filter(e => triggerIds.includes(e.target));
  if (triggerWithIncoming.length > 0) {
    errors.push('Trigger nodes cannot have incoming edges');
  }

  // Check all edges reference existing nodes
  const nodeIds = new Set(workflow.nodes.map(n => n.id));
  const invalidEdges = workflow.edges.filter(e => !nodeIds.has(e.source) || !nodeIds.has(e.target));
  if (invalidEdges.length > 0) {
    errors.push(`Found ${invalidEdges.length} edge(s) referencing non-existent nodes`);
  }

  // Check for disconnected nodes (except triggers)
  const connectedNodeIds = new Set<string>();
  triggerNodes.forEach(n => connectedNodeIds.add(n.id));
  
  workflow.edges.forEach(e => {
    connectedNodeIds.add(e.source);
    connectedNodeIds.add(e.target);
  });

  const disconnectedNodes = workflow.nodes.filter(n => !connectedNodeIds.has(n.id));
  if (disconnectedNodes.length > 0) {
    errors.push(`Found ${disconnectedNodes.length} disconnected node(s)`);
  }

  // Check for duplicate node IDs
  const nodeIdCounts = new Map<string, number>();
  workflow.nodes.forEach(n => {
    nodeIdCounts.set(n.id, (nodeIdCounts.get(n.id) || 0) + 1);
  });
  const duplicates = Array.from(nodeIdCounts.entries())
    .filter(([_, count]) => count > 1)
    .map(([id]) => id);
  if (duplicates.length > 0) {
    errors.push(`Found duplicate node IDs: ${duplicates.join(', ')}`);
  }

  // Check for duplicate edge IDs
  const edgeIds = workflow.edges.map(e => e.id);
  const duplicateEdges = edgeIds.filter((id, idx) => edgeIds.indexOf(id) !== idx);
  if (duplicateEdges.length > 0) {
    errors.push(`Found duplicate edge IDs: ${duplicateEdges.join(', ')}`);
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

export const getWorkflowStats = (workflow: Workflow): {
  totalNodes: number;
  triggers: number;
  controllers: number;
  activities: number;
  totalEdges: number;
  disconnectedNodes: number;
} => {
  const triggerCount = workflow.nodes.filter(n => n.data?.type === 'trigger').length;
  const controllerCount = workflow.nodes.filter(n => n.data?.type === 'controller').length;
  const activityCount = workflow.nodes.filter(n => n.data?.type === 'activity').length;

  const connectedNodeIds = new Set<string>();
  workflow.nodes.filter(n => n.data?.type === 'trigger').forEach(n => connectedNodeIds.add(n.id));
  workflow.edges.forEach(e => {
    connectedNodeIds.add(e.source);
    connectedNodeIds.add(e.target);
  });
  const disconnectedCount = workflow.nodes.length - connectedNodeIds.size;

  return {
    totalNodes: workflow.nodes.length,
    triggers: triggerCount,
    controllers: controllerCount,
    activities: activityCount,
    totalEdges: workflow.edges.length,
    disconnectedNodes: disconnectedCount
  };
};

export const sanitizeWorkflow = (workflow: Workflow): Workflow => {
  // Remove invalid edges
  const nodeIds = new Set(workflow.nodes.map(n => n.id));
  const validEdges = workflow.edges.filter(e => nodeIds.has(e.source) && nodeIds.has(e.target));

  return {
    ...workflow,
    edges: validEdges
  };
};
