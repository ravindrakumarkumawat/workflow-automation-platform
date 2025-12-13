import React, { useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { Canvas } from './components/Canvas';
import { Sidebar } from './components/Sidebar';
import { NodeInspector } from './components/NodeInspector';
import { Header } from './components/Header';
import { ActionBar } from './components/ActionBar';
import { useStore } from './store';
import { saveWorkflow } from './services/workflowService';
import { exportWorkflow, exportAsYAML, importWorkflow } from './utils/exportImport';
import { validateWorkflow } from './utils/validation';
import { useWorkflowLoader } from './hooks/useWorkflowLoader';
import toast, { Toaster } from 'react-hot-toast';

export default function App() {
  const persistedId = typeof window !== 'undefined' ? localStorage.getItem('workflow_id') || '' : '';
  const DEFAULT_WORKFLOW_ID = 'twflow_b210db0a85';
  const [workflowId, setWorkflowId] = useState<string>(persistedId || DEFAULT_WORKFLOW_ID);
  const [saveLoading, setSaveLoading] = useState(false);

  const selectedNode = useStore((s) => s.selectedNode);
  const loadWorkflowFromApi = useStore((s) => s.loadWorkflowFromApi);
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);

  const { loading: loaderLoading } = useWorkflowLoader(workflowId);
  const isLoading = loaderLoading || saveLoading;

  const handleSave = async () => {
    if (!workflowId) {
      toast.error('Set a Workflow ID before saving', { position: 'top-center' });
      return;
    }

    const validation = validateWorkflow({ id: workflowId, nodes: nodes as any, edges: edges as any });
    if (!validation.valid) {
      validation.errors.forEach(err => toast.error(err, { position: 'top-center' }));
      return;
    }

    setSaveLoading(true);
    try {
      await saveWorkflow(workflowId);
      toast.success('Workflow saved successfully!');
    } catch (e: any) {
      toast.error(e.message || 'Failed to save workflow.', { position: 'top-center' });
    } finally {
      setSaveLoading(false);
    }
  };

  const handleExportJSON = () => {
    if (!workflowId) {
      toast.error('Set a Workflow ID before exporting', { position: 'top-center' });
      return;
    }

    exportWorkflow({ id: workflowId, nodes: nodes as any, edges: edges as any });
    toast.success('Workflow exported as JSON');
  };

  const handleExportYAML = () => {
    if (!workflowId) {
      toast.error('Set a Workflow ID before exporting', { position: 'top-center' });
      return;
    }

    exportAsYAML({ id: workflowId, nodes: nodes as any, edges: edges as any });
    toast.success('Workflow exported as YAML');
  };

  const handleFileImport = async (file: File) => {
    try {
      const workflow = await importWorkflow(file);

      const validation = validateWorkflow(workflow as any);
      if (!validation.valid) {
        validation.errors.forEach(err => toast.error(err, { position: 'top-center' }));
        return;
      }

      loadWorkflowFromApi(workflow);
      toast.success('Workflow imported successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to import workflow', { position: 'top-center' });
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-950">
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1e293b',
          color: '#ffffff',
          border: '1px solid #475569',
          borderRadius: '8px',
        }
      }} />

      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header nodesCount={nodes.length} isLoading={isLoading} />

        <div className="flex-1 relative overflow-hidden">
          <ReactFlowProvider>
            <Canvas />
            {selectedNode && <NodeInspector />}
          </ReactFlowProvider>
        </div>

        <ActionBar
          edgesCount={edges.length}
          workflowId={workflowId}
          isLoading={isLoading}
          onWorkflowIdChange={setWorkflowId}
          onWorkflowIdBlur={(id) => {
            if (typeof window !== 'undefined') {
              localStorage.setItem('workflow_id', id);
            }
          }}
          onSave={handleSave}
          onExportJSON={handleExportJSON}
          onExportYAML={handleExportYAML}
          onImport={handleFileImport}
        />
      </div>
    </div>
  );
}
