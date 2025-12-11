import React, { useState } from 'react';
import { useStore } from '../store';
import { getNodeTemplate, getNodeTemplatesByType } from '../utils/nodeTemplates';

export function NodeInspector() {
  const selectedNode = useStore((s) => s.selectedNode);
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const setInitialData = useStore((s) => s.setInitialData);
  const [showTemplates, setShowTemplates] = useState(false);

  if (!selectedNode) return null;

  const updateLabel = (label: string) => {
    const updatedNodes = nodes.map((node) =>
      node.id === selectedNode.id ? { ...node, data: { ...node.data, label } } : node
    );
    setInitialData(updatedNodes, edges);
  };

  const updateParam = (paramKey: string, value: string) => {
    const updatedNodes = nodes.map((node) =>
      node.id === selectedNode.id 
        ? { 
            ...node, 
            data: { 
              ...node.data, 
              params: {
                ...(node.data?.params || {}),
                [paramKey]: value
              }
            } 
          } 
        : node
    );
    setInitialData(updatedNodes, edges);
  };

  const addParam = () => {
    const paramKey = `param_${Date.now()}`;
    updateParam(paramKey, '');
  };

  const removeParam = (paramKey: string) => {
    const updatedNodes = nodes.map((node) => {
      if (node.id === selectedNode.id) {
        const params = (node.data?.params || {}) as Record<string, string>;
        const { [paramKey]: _, ...restParams } = params;
        return {
          ...node,
          data: { ...node.data, params: restParams }
        };
      }
      return node;
    });
    setInitialData(updatedNodes, edges);
  };

  const applyTemplate = (templateId: string) => {
    const template = getNodeTemplate(templateId);
    if (!template) return;

    const updatedNodes = nodes.map((node) => {
      if (node.id === selectedNode.id) {
        return {
          ...node,
          data: {
            ...node.data,
            label: template.defaultLabel,
            icon: template.icon,
            description: template.description,
            params: template.defaultParams,
            type: template.type
          }
        };
      }
      return node;
    });
    setInitialData(updatedNodes, edges);
    setShowTemplates(false);
  };

  const typeConfig = {
    trigger: { color: 'from-blue-900 to-blue-950', label: 'Trigger' },
    controller: { color: 'from-purple-900 to-purple-950', label: 'Controller' },
    activity: { color: 'from-teal-900 to-teal-950', label: 'Activity' },
    action: { color: 'from-teal-900 to-teal-950', label: 'Activity' }
  };

  const config = typeConfig[selectedNode.data?.type as keyof typeof typeConfig] || typeConfig.activity;
  const templates = getNodeTemplatesByType(selectedNode.data?.type as any);

  return (
    <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-b from-slate-800 to-slate-950 border-l border-slate-700 p-6 shadow-xl overflow-y-auto">
      {/* Header */}
      <div className="mb-6 pb-4 border-b border-slate-700">
        <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-widest">Node Properties</h3>
        <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${config.color}`}>
          {config.label}
        </div>
      </div>
      
      {/* Main Content Section */}
      <div className="mb-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">Label</label>
          <input
            type="text"
            className="w-full px-3 py-2 rounded-lg border border-slate-600 bg-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={(selectedNode.data?.label as string) || ''}
            onChange={(e) => updateLabel(e.target.value)}
            placeholder="Enter node label"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">Description</label>
          <textarea
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-600 bg-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all"
            rows={3}
            value={(selectedNode.data?.description as string) || ''}
            onChange={(e) => {
              const updatedNodes = nodes.map((node) =>
                node.id === selectedNode.id ? { ...node, data: { ...node.data, description: e.target.value } } : node
              );
              setInitialData(updatedNodes, edges);
            }}
            placeholder="Optional description"
          />
        </div>

        <div className="p-3 rounded-lg bg-slate-700/40 border border-slate-600">
          <div className="space-y-2 text-xs">
            <div><span className="text-slate-400">ID:</span> <code className="ml-2 font-mono text-blue-400">{selectedNode.id.substring(0, 12)}...</code></div>
            <div><span className="text-slate-400">Type:</span> <span className="ml-2 font-medium text-slate-200 capitalize">{String(selectedNode.data?.type)}</span></div>
            <div><span className="text-slate-400">Position:</span> <code className="ml-2 font-mono text-green-400">({Math.round(selectedNode.position.x)}, {Math.round(selectedNode.position.y)})</code></div>
          </div>
        </div>
      </div>

      {templates.length > 0 && (
        <div className="mb-6">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-lg transition-all"
          >
            {showTemplates ? '▼ Quick Templates' : '▶ Quick Templates'}
          </button>
          {showTemplates && (
            <div className="mt-3 space-y-2">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => applyTemplate(template.id)}
                  className="w-full p-3 text-left text-sm rounded-lg border border-slate-600 bg-slate-700/40 hover:bg-slate-600 transition-all"
                >
                  <div className="font-medium text-white">{template.icon} {template.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{template.description}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {selectedNode.data?.type !== 'trigger' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Parameters</h4>
            <button
              onClick={addParam}
              className="px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg transition-all"
            >
              + Add
            </button>
          </div>
          
          {selectedNode.data?.params && Object.keys(selectedNode.data.params).length > 0 ? (
            <div className="space-y-2">
              {Object.entries(selectedNode.data.params).map(([key, value]) => (
                <div key={key} className="p-3 rounded-lg bg-slate-700/40 border border-slate-600">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-slate-300 uppercase tracking-wide">{key}</label>
                    <button
                      onClick={() => removeParam(key)}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      ✕ Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    className="w-full px-2 py-1.5 text-sm rounded border border-slate-500 bg-slate-700 text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-green-500 transition-all"
                    value={String(value)}
                    onChange={(e) => updateParam(key, e.target.value)}
                    placeholder="Enter value"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-slate-700/20 border border-slate-600 border-dashed">
              <p className="text-xs text-slate-400 text-center">No parameters added yet</p>
            </div>
          )}
        </div>
      )}

      {selectedNode.data?.type === 'trigger' && (
        <div className="mt-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
          <p className="text-xs text-blue-300"><strong>ℹ️ Trigger Node</strong><br/>Starting point for workflows. Cannot have incoming connections.</p>
        </div>
      )}
    </div>
  );
}