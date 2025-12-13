import React, { useMemo, useState } from 'react';
import { useNodeTypes } from '../hooks/useNodeTypes';

/**
 * Visual category definitions (same as your original NODE_TYPES)
 */
const NODE_TYPES = [
  {
    id: 'trigger',
    label: 'Trigger',
    description: 'Starting point of workflow',
    icon: '▶',
    bgGradient: 'from-blue-600 to-blue-700',
    borderColor: 'border-blue-500',
  },
  {
    id: 'controller',
    label: 'Controller',
    description: 'Route & decide logic',
    icon: '⚙',
    bgGradient: 'from-purple-600 to-purple-700',
    borderColor: 'border-purple-500',
  },
  {
    id: 'activity',
    label: 'Activity',
    description: 'Execute action',
    icon: '📦',
    bgGradient: 'from-teal-600 to-teal-700',
    borderColor: 'border-teal-500',
  },
] as const;

/**
 * Map API group keys -> our visual category id.
 * API returns keys like "activities", "controllers", "triggers".
 */
const API_KEY_TO_ID: Record<string, string> = {
  activities: 'activity',
  controllers: 'controller',
  triggers: 'trigger',
};

export function Sidebar() {
  const { nodeTypes, loading, error } = useNodeTypes();
  const [dragging, setDragging] = useState<string | null>(null);

  const TYPE_STYLES = useMemo(
    () =>
      NODE_TYPES.reduce<Record<string, typeof NODE_TYPES[number]>>((acc, cur) => {
        acc[cur.id] = cur;
        return acc;
      }, {}),
    []
  );

  const styledGroups = useMemo(() => {
    if (!nodeTypes || typeof nodeTypes !== 'object') return [];

    return Object.entries(nodeTypes)
      .filter(([key]) => key !== 'total_count')
      .map(([apiKey, value]: [string, any]) => {
        const id = API_KEY_TO_ID[apiKey] || apiKey; // fallback to raw key if unknown
        const style = TYPE_STYLES[id];

        const items: Array<{ name: string; label: string; description?: string; type: string }> =
          (value?.items || []).map((name: string) => ({
            name,
            label: name
              .replace(/_/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase()), // "hello_world_activity" -> "Hello World Activity"
            description: undefined,
            type: id,
          }));

        return {
          apiKey,
          type: id,
          label: style?.label ?? id,
          description: style?.description ?? '',
          icon: style?.icon ?? '',
          bgGradient: style?.bgGradient ?? 'from-slate-700 to-slate-800',
          borderColor: style?.borderColor ?? 'border-slate-600',
          items,
        };
      }).reverse();
  }, [nodeTypes, TYPE_STYLES]);

  const handleDragStart = (event: React.DragEvent, node: { name: string; label: string; type: string }) => {
    // Keep backward compatibility: Canvas expects category in application/reactflow
    event.dataTransfer.setData('application/reactflow', node.type);
    // Also include the full node template so Canvas can read defaults/schema if needed later
    try {
      event.dataTransfer.setData('application/node-template', JSON.stringify(node));
    } catch (e) {
      // ignore serialization errors
    }
    event.dataTransfer.effectAllowed = 'move';
    setDragging(node.name || node.type);
  };

  const handleDragEnd = () => setDragging(null);

  // Loading / Error UIs (keeps your look)
  if (loading) {
    return (
      <div className="w-72 bg-gradient-to-b from-slate-900 to-slate-950 p-6 border-r border-slate-700 flex flex-col h-full">
        <div className="mb-8">
          <h2 className="text-lg font-bold text-white tracking-tight">Nodes</h2>
          <p className="text-xs text-slate-400 mt-1">Loading node types…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-72 bg-gradient-to-b from-slate-900 to-slate-950 p-6 border-r border-slate-700 flex flex-col h-full">
        <div className="mb-8">
          <h2 className="text-lg font-bold text-white tracking-tight">Nodes</h2>
          <p className="text-xs text-red-400 mt-1">Failed to load node types</p>
        </div>
      </div>
    );
  }
  return (
    <div className="w-72 bg-gradient-to-b from-slate-900 to-slate-950 p-6 border-r border-slate-700 flex flex-col h-full">
      <div className="mb-8">
        <h2 className="text-lg font-bold text-white tracking-tight">Nodes</h2>
        <p className="text-xs text-slate-400 mt-1">Drag to canvas to add</p>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto">
        {styledGroups.map((group) => (
          <div key={group.type} className="mb-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase mb-3">{group.label}</h3>

            <div className="space-y-2">
              {group.items.map((tpl) => (
                <div
                  key={tpl.name}
                  draggable
                  onDragStart={(e) => handleDragStart(e, tpl)}
                  onDragEnd={handleDragEnd}
                  className={`p-3 rounded cursor-move transition-all
                    bg-gradient-to-br ${group.bgGradient} ${group.borderColor} border
                    ${dragging === tpl.name ? 'opacity-40 scale-95' : 'hover:shadow-lg hover:-translate-y-0.5 hover:border-slate-500'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{group.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">{tpl.label}</p>
                      {group.description && <p className="text-xs text-slate-400 mt-1">{group.description}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-slate-700">
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
          <h3 className="text-xs font-bold text-white mb-3 uppercase tracking-widest">Quick Tips</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex gap-2">
              <span className="text-blue-400 flex-shrink-0">•</span>
              <span>Every workflow needs a Trigger</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 flex-shrink-0">•</span>
              <span>Connect nodes with edges</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 flex-shrink-0">•</span>
              <span>Press Delete to remove nodes</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
