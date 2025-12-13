import { Node, Edge } from '@xyflow/react';
import { create } from 'zustand';
import { applyAutoLayout } from "./utils/autoLayout";

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;

  loadWorkflowFromApi: (apiData: any) => void;
  updateNodes: (updater: ((nodes: Node[]) => Node[]) | Node[]) => void;
  updateEdges: (updater: ((edges: Edge[]) => Edge[]) | Edge[]) => void;
  setWorkflow: (nodes: Node[], edges: Edge[]) => void;
  setSelectedNode: (node: Node | null) => void;
}

export const useStore = create<WorkflowState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  loadWorkflowFromApi: (apiData) =>
    set(() => {
      const def = apiData.definition;

      const rawNodes = Object.values(def.nodes || {});
      const rawEdges = def.edges || [];

      // Normalize nodes for Canvas
      const nodes: Node[] = rawNodes.map((n: any) => {
        const nodeType = n.nodeType?.toLowerCase() || "activity";

        return {
          id: n.nodeId,
          type: nodeType, // <-- IMPORTANT: matches nodeTypes in Canvas
          position: { x: 0, y: 0 },

          data: {
            label: n.nodeName,
            type: nodeType,
            params: n.nodeParams || {},
            inputs: n.nodeInputs || {},
            activityName: n.activityName,
            timeout: n.startToCloseTimeoutInMinutes,
            raw: n
          }
        };
      });

      // Normalize edges (ensure ReactFlow-safe IDs)
      const edges: Edge[] = rawEdges.map((e: any, idx: number) => ({
        id: `rf-${e.fromNodeId}-${e.toNodeId}-${idx}`,
        source: e.fromNodeId,
        target: e.toNodeId,
        type: "default",
      }));

      // Apply auto layout
      const layout = applyAutoLayout(nodes, edges);

      return {
        nodes: layout.nodes,
        edges: layout.edges
      };
    }),

  updateNodes: (updater) =>
    set((state) => ({
      nodes: typeof updater === "function" ? updater(state.nodes) : updater
    })),

  updateEdges: (updater) =>
    set((state) => ({
      edges: typeof updater === "function" ? updater(state.edges) : updater
    })),

  setWorkflow: (nodes, edges) => set({ nodes, edges }),
  setSelectedNode: (node) => set({ selectedNode: node }),
}));

export const getState = useStore.getState;
