import React from "react";
import { Handle, Position } from "@xyflow/react";
import { NodeDisplay } from "./NodeDisplay";

export function TriggerNode({ data, isSelected }: any) {
  return (
    <div>
      <Handle type="target" position={Position.Top} className="!bg-blue-300" />
      <NodeDisplay type="trigger" label={data?.label} isSelected={isSelected} />
      <Handle type="source" position={Position.Bottom} className="!bg-blue-300" />
    </div>
  );
}
