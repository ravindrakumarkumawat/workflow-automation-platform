import React, { useState } from 'react';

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
  }
];

export function Sidebar() {
  const [dragging, setDragging] = useState<string | null>(null);

  const handleDragStart = (event: React.DragEvent, type: string) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.effectAllowed = 'move';
    setDragging(type);
  };

  const handleDragEnd = () => {
    setDragging(null);
  };

  return (
    <div className="w-72 bg-gradient-to-b from-slate-900 to-slate-950 p-6 border-r border-slate-700 flex flex-col h-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-white tracking-tight">Nodes</h2>
        <p className="text-xs text-slate-400 mt-1">Drag to canvas to add</p>
      </div>

      {/* Node Types Grid */}
      <div className="space-y-3 flex-1 overflow-y-auto">
        {NODE_TYPES.map((nodeType) => (
          <div
            key={nodeType.id}
            className={`
              group p-4 rounded-lg border-2 cursor-grab active:cursor-grabbing
              transition-all duration-200 transform
              ${nodeType.borderColor}
              bg-gradient-to-br ${nodeType.bgGradient}
              ${dragging === nodeType.id 
                ? 'opacity-40 scale-95' 
                : 'hover:shadow-lg hover:-translate-y-0.5 hover:shadow-blue-500/20'
              }
            `}
            onDragStart={(e) => handleDragStart(e, nodeType.id)}
            onDragEnd={handleDragEnd}
            draggable
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{nodeType.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white text-sm">{nodeType.label}</div>
                <div className="text-xs text-white/60 mt-0.5">{nodeType.description}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Section */}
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