import React from 'react';
import { NODE_CONFIG, NodeType, COLOR_MAPPING } from './nodeConfig';

interface NodeDisplayProps {
  type: NodeType;
  label?: string;
  isSelected?: boolean;
  className?: string;
}

export const NodeDisplay: React.FC<NodeDisplayProps> = ({
  type,
  label,
  isSelected = false,
  className = '',
}) => {
  const config = NODE_CONFIG[type];
  const colors = COLOR_MAPPING[type];

  return (
    <div
      className={`
        px-4 py-3 rounded-xl border backdrop-blur-md text-white shadow-lg
        transition-all hover:shadow-lg hover:-translate-y-1
        ${colors.border} ${colors.bg} hover:${colors.shadow}
        ${isSelected ? 'ring-2 ring-offset-2 ring-white' : ''}
        ${className}
      `}
    >
      <div className="font-bold text-sm flex items-center gap-2">
        <span className={`${colors.icon} text-lg`}>{config.icon}</span>
        {label || config.label}
      </div>
      <p className={`text-xs ${colors.text} mt-1`}>
        {type === 'trigger' && 'Workflow trigger event'}
        {type === 'controller' && 'Route & decide logic'}
        {type === 'activity' && 'Executes workflow step'}
      </p>
    </div>
  );
};
