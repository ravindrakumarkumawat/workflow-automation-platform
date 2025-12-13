import React from "react";
import { Handle, Position } from "@xyflow/react";

export function ControllerNode({ data }: any) {
  return (
    <div className="
      px-4 py-3 rounded-xl border border-purple-500/40
      bg-purple-700/20 backdrop-blur-md text-white shadow-lg
      hover:shadow-purple-500/40 hover:-translate-y-1 transition-all
      min-w-[220px]
    ">
      <div className="font-bold text-sm flex items-center gap-2">
        <span className="text-purple-300 text-lg">🔀</span>
        {data.label}
      </div>

      <p className="text-xs text-purple-200 mt-1">
        Decision / branching node
      </p>

      <Handle type="target" position={Position.Top} className="!bg-purple-300" />

      {/* YES / NO outputs */}
      <Handle
        id="yes"
        type="source"
        position={Position.Bottom}
        style={{ left: "30%" }}
        className="!bg-green-300"
      />
      <Handle
        id="no"
        type="source"
        position={Position.Bottom}
        style={{ left: "70%" }}
        className="!bg-red-300"
      />
    </div>
  );
}
