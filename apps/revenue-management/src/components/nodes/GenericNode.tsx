import React from 'react';
import { Handle, Position } from 'reactflow';
import { NodeDisplay } from './NodeDisplay';
import { NodeType, NODE_CONFIG } from './nodeConfig';

interface GenericNodeProps {
  data: {
    label: string;
    type: NodeType;
  };
  isConnectable: boolean;
  selected: boolean;
}

export const GenericNode: React.FC<GenericNodeProps> = ({
  data,
  isConnectable,
  selected,
}) => {
  const config = NODE_CONFIG[data.type];

  return (
    <div className="relative">
      {config.handles.top && (
        <Handle
          type="target"
          position={Position.Top}
          isConnectable={isConnectable}
        />
      )}
      {config.handles.left && (
        <Handle
          type="target"
          position={Position.Left}
          isConnectable={isConnectable}
        />
      )}

      <NodeDisplay
        type={data.type}
        label={data.label}
        isSelected={selected}
      />

      {config.handles.right && (
        <Handle
          type="source"
          position={Position.Right}
          isConnectable={isConnectable}
        />
      )}
      {config.handles.bottom && (
        <Handle
          type="source"
          position={Position.Bottom}
          isConnectable={isConnectable}
        />
      )}
    </div>
  );
};
