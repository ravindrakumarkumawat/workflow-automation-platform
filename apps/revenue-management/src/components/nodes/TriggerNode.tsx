import React from "react";
import { Handle, Position } from "@xyflow/react";

export function TriggerNode({ data }: any) {
  return (
    <div className="
      px-4 py-3 rounded-xl border border-blue-500/40
      bg-blue-600/20 backdrop-blur-md text-white shadow-lg
      hover:shadow-blue-500/40 hover:-translate-y-1 transition-all
      min-w-[180px]
    ">
      <div className="font-bold text-sm flex items-center gap-2">
        <span className="text-blue-300 text-lg">🚀</span>
        {data.label}
      </div>

      <p className="text-xs text-blue-200 mt-1">
        Workflow trigger node
      </p>

      <Handle type="source" position={Position.Bottom} className="!bg-blue-300" />
    </div>
  );
}
