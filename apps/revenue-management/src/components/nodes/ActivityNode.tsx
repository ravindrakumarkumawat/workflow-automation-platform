import React from "react";
import { Handle, Position } from "@xyflow/react";

export function ActivityNode({ data }: any) {
  return (
    <div className="
      px-4 py-3 rounded-xl border border-teal-500/40
      bg-teal-700/20 backdrop-blur-md text-white shadow-lg
      hover:shadow-teal-500/40 hover:-translate-y-1 transition-all
      min-w-[200px]
    ">
      <div className="font-bold text-sm flex items-center gap-2">
        <span className="text-teal-300 text-lg">⚡</span>
        {data.label}
      </div>

      <p className="text-xs text-teal-200 mt-1">
        Executes workflow step
      </p>

      <Handle type="target" position={Position.Top} className="!bg-teal-300" />
      <Handle type="source" position={Position.Bottom} className="!bg-teal-300" />
    </div>
  );
}
