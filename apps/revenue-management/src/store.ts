
import { Node, Edge } from '@xyflow/react';
import { create } from 'zustand';
// import { loadWorkflow, saveWorkflow } from './services/api'
// import toast from 'react-hot-toast'

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;
  setInitialData: (nodes: Node[], edges: Edge[]) => void;
  setSelectedNode: (node: Node | null) => void;
}

export const useStore = create<WorkflowState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  setInitialData: (nodes, edges) => set({ nodes, edges }),
  setSelectedNode: (node) => set({ selectedNode: node })
}));

export const getState = useStore.getState;

//

type WFState = {
  nodes: Node[]
  edges: Edge[]
  selected: Node | null
  setNodes: (updater: (n: Node[]) => Node[]) => void
  setEdges: (updater: (e: Edge[]) => Edge[]) => void
  addNode: (type: string) => void
  updateNodeLabel: (id: string, label: string) => void
  load: () => Promise<void>
  save: () => Promise<void>
}

export const useWorkflowStore = create<WFState>((set, get) => ({
  nodes: [],
  edges: [],
  selected: null,
  setNodes: (updater) => set({ nodes: updater(get().nodes) }),
  setEdges: (updater) => set({ edges: updater(get().edges) }),
  addNode: (type) => {
    throw new Error('Failed to addNode workflow')
  },
  updateNodeLabel: (id, label) => {
    throw new Error('Failed to updateNodeLabel workflow')
  },
  load: async () => {
    throw new Error('Failed to load workflow')
  },
  save: async () => {
   throw new Error('Failed to save workflow')
  }
}))
