import React from "react";
import { Handle, Position } from "@xyflow/react";
import { NodeDisplay } from "./NodeDisplay";

export function ActivityNode({ data, isSelected }: any) {
  return (
    <div>
      <Handle type="target" position={Position.Top} className="!bg-teal-300" />
      <NodeDisplay type="activity" label={data?.label} isSelected={isSelected} />
      <Handle type="source" position={Position.Bottom} className="!bg-teal-300" />
    </div>
  );
}
