import React, { useState } from 'react';
import { useStore } from '../store';
import { getNodeTemplate, getNodeTemplatesByType } from '../utils/nodeTemplates';
import { useNodeSchema } from '../hooks/useNodeSchema';

export function NodeInspector() {
  const selectedNode = useStore((s) => s.selectedNode);
  const updateNodes = useStore((s) => s.updateNodes);
  const [showTemplates, setShowTemplates] = useState(false);

  if (!selectedNode) return null;

  const nodeId = selectedNode.id;
  const nodeType = selectedNode.data?.type;

  // ---------------------------
  // 🔥 Update Label
  // ---------------------------
  const updateLabel = (label: string) => {
    updateNodes((nodes) =>
      nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, label } } : node
      )
    );
  };

  // ---------------------------
  // 🔥 Update Param
  // ---------------------------
  const updateParam = (key: string, value: any) => {
    updateNodes((nodes) =>
      nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                params: { ...(node.data?.params || {}), [key]: value },
              },
            }
          : node
      )
    );
  };

  // ---------------------------
  // 🔥 Add dynamic param
  // ---------------------------
  const addParam = () => {
    const key = `param_${Date.now()}`;
    updateParam(key, "");
  };

  // ---------------------------
  // 🔥 Remove param
  // ---------------------------
  const removeParam = (key: string) => {
    updateNodes((nodes) =>
      nodes.map((node) =>
        node.id !== nodeId
          ? node
          : {
              ...node,
              data: {
                ...node.data,
                params: Object.fromEntries(
                  Object.entries(node.data?.params || {}).filter(([k]) => k !== key)
                ),
              },
            }
      )
    );
  };

  // ---------------------------
  // 🔥 Apply Template (fixed)
  // ---------------------------
  const applyTemplate = (templateId: string) => {
    const template = getNodeTemplate(templateId);
    if (!template) return;

    updateNodes((nodes) =>
      nodes.map((node) =>
        node.id !== nodeId
          ? node
          : {
              ...node,
              type: template.type, // 🔥 ensure UI nodeType maps correctly
              data: {
                ...node.data,
                label: template.defaultLabel,
                icon: template.icon,
                description: template.description,
                params: template.defaultParams,
                type: template.type, // 🔥 keep consistent
                templateName: template.name,
              },
            }
      )
    );

    setShowTemplates(false);
  };

  // ---------------------------
  // 🔥 UI type configs
  // ---------------------------
  const typeConfig = {
    trigger: { color: 'from-blue-900 to-blue-950', label: 'Trigger' },
    controller: { color: 'from-purple-900 to-purple-950', label: 'Controller' },
    activity: { color: 'from-teal-900 to-teal-950', label: 'Activity' },
  };

  const config = typeConfig[nodeType] || typeConfig["activity"];

  const templates = getNodeTemplatesByType(nodeType);

  // ---------------------------
  // 🔥 Dynamic schema loading
  // ---------------------------
  const templateName = selectedNode.data?.templateName || null;
  const { schema: nodeSchema, loading: schemaLoading } = useNodeSchema(templateName);

  return (
    <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-b from-slate-800 to-slate-950 border-l border-slate-700 p-6 shadow-xl overflow-y-auto">
      
      {/* Header */}
      <div className="mb-6 pb-4 border-b border-slate-700">
        <h3 className="text-sm font-bold text-white mb-2 uppercase">Node Properties</h3>
        <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${config.color}`}>
          {config.label}
        </div>
      </div>

      {/* Label */}
      <div className="mb-4">
        <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase">Label</label>
        <input
          className="w-full px-3 py-2 rounded-lg border border-slate-600 bg-slate-700 text-white text-sm"
          value={selectedNode.data?.label || ""}
          onChange={(e) => updateLabel(e.target.value)}
        />
      </div>

      {/* Description */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase">Description</label>
        <textarea
          rows={3}
          className="w-full px-3 py-2 rounded-lg border border-slate-600 bg-slate-700 text-white text-sm"
          value={selectedNode.data?.description || ""}
          onChange={(e) =>
            updateNodes((nodes) =>
              nodes.map((node) =>
                node.id === nodeId
                  ? { ...node, data: { ...node.data, description: e.target.value } }
                  : node
              )
            )
          }
        />
      </div>

      {/* Quick Templates */}
      {templates.length > 0 && (
        <div className="mb-6">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="w-full px-4 py-2 text-sm font-semibold bg-blue-700 text-white rounded-lg"
          >
            {showTemplates ? "▼ Quick Templates" : "▶ Quick Templates"}
          </button>

          {showTemplates && (
            <div className="mt-3 space-y-2">
              {templates.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => applyTemplate(tpl.id)}
                  className="w-full p-3 rounded-lg border border-slate-600 bg-slate-700 hover:bg-slate-600"
                >
                  <div className="text-white font-medium">{tpl.icon} {tpl.name}</div>
                  <div className="text-xs text-slate-400">{tpl.description}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Parameters */}
      {nodeType !== "trigger" && (
        <div className="space-y-4">
          <div className="flex justify-between">
            <h4 className="text-xs font-bold text-white uppercase">Parameters</h4>

            <button
              onClick={addParam}
              className="px-2 py-1 text-xs bg-green-700 text-white rounded-lg"
            >
              + Add
            </button>
          </div>

          {/* Schema-based params */}
          {schemaLoading ? (
            <p className="text-xs text-slate-400">Loading...</p>
          ) : nodeSchema?.schema ? (
            Object.entries(nodeSchema.schema).map(([key, field]) => {
              const value = selectedNode.data?.params?.[key] ?? "";

              return (
                <div key={key} className="p-3 bg-slate-700 border border-slate-600 rounded-lg">
                  <label className="text-xs font-semibold text-slate-300">{key}</label>

                  {field.enum ? (
                    <select
                      value={value}
                      onChange={(e) => updateParam(key, e.target.value)}
                      className="w-full mt-1 px-2 py-1 bg-slate-700 border border-slate-500 text-white text-sm rounded"
                    >
                      <option value="">Select</option>
                      {field.enum.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : field.type === "boolean" ? (
                    <label className="flex items-center mt-2">
                      <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) => updateParam(key, e.target.checked)}
                      />
                      <span className="ml-2 text-sm text-slate-300">Enabled</span>
                    </label>
                  ) : (
                    <input
                      type={field.type === "number" ? "number" : "text"}
                      value={value}
                      onChange={(e) => updateParam(key, e.target.value)}
                      className="w-full mt-1 px-2 py-1 bg-slate-700 border border-slate-500 text-white text-sm rounded"
                    />
                  )}
                </div>
              );
            })
          ) : (
            // Manual params fallback
            Object.entries(selectedNode.data?.params || {}).map(([key, value]) => (
              <div key={key} className="p-3 bg-slate-700 border border-slate-600 rounded-lg">
                <div className="flex justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-300">{key}</label>
                  <button
                    onClick={() => removeParam(key)}
                    className="text-xs text-red-400"
                  >
                    ✕
                  </button>
                </div>

                <input
                  className="w-full px-2 py-1 bg-slate-700 border border-slate-500 text-white rounded"
                  value={value}
                  onChange={(e) => updateParam(key, e.target.value)}
                />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
