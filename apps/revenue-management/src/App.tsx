import React, { useEffect, useRef, useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { Canvas } from './components/Canvas';
import { Sidebar } from './components/Sidebar';
import { NodeInspector } from './components/NodeInspector';
import { useStore } from './store';
import { fetchWorkflow, saveWorkflow } from './services/workflowService';
import { exportWorkflow, exportAsYAML, importWorkflow } from './utils/exportImport';
import { validateWorkflow } from './utils/validation';
import toast, { Toaster } from 'react-hot-toast';

export default function App() {
  const persistedId = typeof window !== 'undefined' ? localStorage.getItem('workflow_id') || '' : '';
  const DEFAULT_WORKFLOW_ID = 'twflow_b210db0a85';
  const [workflowId, setWorkflowId] = useState<string>(persistedId || DEFAULT_WORKFLOW_ID);
  const selectedNode = useStore((s) => s.selectedNode);
  const loadWorkflowFromApi = useStore((s) => s.loadWorkflowFromApi);
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const [loading, setLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  if (typeof window !== 'undefined' && !persistedId && workflowId) {
    try {
      localStorage.setItem('workflow_id', workflowId);
    } catch (e) {}
  }

  const load = async (id: string) => {
    setLoading(true);
    try {
      const apiResponse = await fetchWorkflow(id);
      loadWorkflowFromApi(apiResponse);
      toast.success("Workflow loaded");
    } catch (error: any) {
      toast.error(error.message || "Failed to load workflow");
    } finally {
      setLoading(false);
    }
  };

  if (workflowId) {
    load(workflowId);
  }
}, [workflowId]);
  const handleSave = async () => {
    if (!workflowId) {
      toast.error('Set a Workflow ID before saving');
      return;
    }

    const validation = validateWorkflow({ id: workflowId, nodes: nodes as any, edges: edges as any });
    if (!validation.valid) {
      validation.errors.forEach(err => toast.error(err));
      return;
    }

    setLoading(true);
    try {
      await saveWorkflow(workflowId);
      toast.success('Workflow saved successfully!');
    } catch (e: any) {
      toast.error(e.message || 'Failed to save workflow.');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!workflowId) {
      toast.error('Set a Workflow ID before exporting');
      setShowMenu(false);
      return;
    }

    exportWorkflow({ id: workflowId, nodes: nodes as any, edges: edges as any });
    toast.success('Workflow exported as JSON');
    setShowMenu(false);
  };

  const handleExportYAML = () => {
    if (!workflowId) {
      toast.error('Set a Workflow ID before exporting');
      setShowMenu(false);
      return;
    }

    exportAsYAML({ id: workflowId, nodes: nodes as any, edges: edges as any });
    toast.success('Workflow exported as YAML');
    setShowMenu(false);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
    setShowMenu(false);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const workflow = await importWorkflow(file);

      const validation = validateWorkflow(workflow as any);
      if (!validation.valid) {
        validation.errors.forEach(err => toast.error(err));
        return;
      }

      loadWorkflowFromApi(workflow);

      toast.success("Workflow imported successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to import workflow");
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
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
      
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-14 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 flex items-center justify-between px-6 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              W
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">Revenue Management</h1>
              <p className="text-xs text-slate-400">Workflow Automation</p>
            </div>
          </div>
          
          {/* Header Actions */}
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-full bg-slate-700/50 text-xs text-slate-300">
              {nodes.length} nodes
            </div>
            {loading && (
              <div className="text-xs text-amber-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                Syncing...
              </div>
            )}
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 relative overflow-hidden">
          <ReactFlowProvider>
            <Canvas />
            {selectedNode && <NodeInspector />}
          </ReactFlowProvider>
        </div>

        {/* Footer/Action Bar */}
        <div className="h-16 bg-gradient-to-r from-slate-800 to-slate-900 border-t border-slate-700 flex items-center justify-between px-6 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-400">
              <span className="font-medium text-white">{edges.length}</span> connections
            </div>
            <div className="w-px h-6 bg-slate-700"></div>
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <div className="text-xs text-slate-400">ID:</div>
              <input
                value={workflowId}
                onChange={(e) => setWorkflowId(e.target.value)}
                onBlur={(e) => localStorage.setItem('workflow_id', e.target.value)}
                placeholder="Enter workflow id"
                className="bg-slate-800/50 border border-slate-700 rounded-md px-2 py-1 text-xs text-slate-300 w-56"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Menu */}
            <div className="relative">
              {showMenu && (
                <div className="absolute bottom-full right-0 mb-2 bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden min-w-[200px] z-50">
                  <button
                    onClick={handleExport}
                    className="w-full px-4 py-2.5 text-left hover:bg-slate-700/50 text-sm text-slate-200 border-b border-slate-700 flex items-center gap-2 transition-colors"
                  >
                    <span>📥</span> Export (JSON)
                  </button>
                  <button
                    onClick={handleExportYAML}
                    className="w-full px-4 py-2.5 text-left hover:bg-slate-700/50 text-sm text-slate-200 border-b border-slate-700 flex items-center gap-2 transition-colors"
                  >
                    <span>📥</span> Export (YAML)
                  </button>
                  <button
                    onClick={handleImportClick}
                    className="w-full px-4 py-2.5 text-left hover:bg-slate-700/50 text-sm text-slate-200 flex items-center gap-2 transition-colors"
                  >
                    <span>📤</span> Import Workflow
                  </button>
                </div>
              )}
              
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition-colors flex items-center gap-2"
                disabled={loading}
                title="Export/Import"
              >
                <span>⚙️</span> Tools
              </button>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white text-sm font-medium shadow-lg hover:shadow-blue-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              disabled={loading}
            >
              <span>{loading ? '⏳' : '💾'}</span>
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.yaml,.yml"
        onChange={handleFileImport}
        className="hidden"
      />
    </div>
  );
}