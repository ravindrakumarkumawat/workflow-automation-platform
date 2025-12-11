import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

interface NodeData {
  label?: string;
  type?: string;
  description?: string;
  icon?: string;
  params?: Record<string, string>;
  status?: 'idle' | 'running' | 'success' | 'error';
  errorMessage?: string;
}

export function WorkflowNode({ data, selected }: NodeProps<any>) {
  const typeData = (data as NodeData) || {};
  
  const typeConfig: Record<string, { 
    bg: string; 
    border: string; 
    icon: string;
    label: string;
  }> = {
    trigger: { 
      bg: '#0d47a1',
      border: '#1565c0',
      icon: '▶',
      label: 'Trigger'
    },
    controller: { 
      bg: '#6200ea',
      border: '#7c3aed',
      icon: '⚙',
      label: 'Controller'
    },
    activity: { 
      bg: '#00897b',
      border: '#00bcd4',
      icon: '📦',
      label: 'Activity'
    }
  };

  const config = typeConfig[typeData.type || 'activity'] || typeConfig.activity;
  const icon = typeData.icon || config.icon;

  const statusConfig = {
    idle: { pulse: false, ring: '', shadow: '' },
    running: { pulse: true, ring: 'ring-2 ring-yellow-400', shadow: 'shadow-lg shadow-yellow-500/50' },
    success: { pulse: false, ring: 'ring-2 ring-green-400', shadow: 'shadow-lg shadow-green-500/50' },
    error: { pulse: false, ring: 'ring-2 ring-red-400', shadow: 'shadow-lg shadow-red-500/50' }
  };

  const status = statusConfig[typeData.status || 'idle'];

  return (
    <div
      className={`
        relative px-4 py-3 rounded-lg border-2 shadow-md min-w-[160px] max-w-[220px]
        transition-all duration-200
        ${selected ? 'ring-2 ring-blue-400 shadow-lg shadow-blue-500/50' : ''}
        ${status.ring} ${status.shadow}
        ${status.pulse ? 'animate-pulse' : ''}
        cursor-pointer
      `}
      style={{
        backgroundColor: config.bg,
        borderColor: config.border,
        borderWidth: '2px'
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-blue-400 !border-blue-600 !w-3 !h-3"
      />

      <div className="flex items-start gap-2.5">
        <span className="text-lg leading-none flex-shrink-0 font-semibold">{icon}</span>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-white/70 mb-1 uppercase tracking-wider">
            {config.label}
          </div>
          <div className="text-sm font-semibold text-white truncate">
            {typeData.label || 'New Node'}
          </div>
          {typeData.description && (
            <div className="text-xs text-white/60 mt-1.5 line-clamp-2">
              {typeData.description}
            </div>
          )}
          {typeData.status === 'error' && typeData.errorMessage && (
            <div className="text-xs text-red-300 mt-1.5 line-clamp-1 font-medium">
              ⚠️ {typeData.errorMessage}
            </div>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-green-400 !border-green-600 !w-3 !h-3"
      />
    </div>
  );
}
