import React from 'react';

export function Swimlanes() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none">
      <div className="h-1/3 border-b border-slate-700/50 flex items-center pl-6">
        <span className="text-xs font-semibold text-blue-400">
          TRIGGER LAYER
        </span>
      </div>

      <div className="h-1/3 border-b border-slate-700/50 flex items-center pl-6">
        <span className="text-xs font-semibold text-purple-400">
          LOGIC LAYER
        </span>
      </div>

      <div className="h-1/3 flex items-center pl-6">
        <span className="text-xs font-semibold text-teal-400">
          ACTION LAYER
        </span>
      </div>
    </div>
  );
}
