import React from "react";
import { Handle, Position } from "@xyflow/react";
import { NodeDisplay } from "./NodeDisplay";

export function ControllerNode({ data, isSelected }: any) {
  return (
    <div>
      <Handle type="target" position={Position.Top} className="!bg-purple-300" />
      <NodeDisplay type="controller" label={data?.label} isSelected={isSelected} />
      <Handle type="source" position={Position.Bottom} className="!bg-purple-300" />
    </div>
  );
}
