import React from 'react';

interface HeaderProps {
  nodesCount: number;
  isLoading: boolean;
}

export function Header({ nodesCount, isLoading }: HeaderProps) {
  return (
    <div className="h-14 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 flex items-center justify-between px-6 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
          W
        </div>
        <div>
          <h1 className="text-sm font-bold text-white">Revenue Management</h1>
          <p className="text-xs text-slate-400">Workflow Automation</p>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-3">
        <div className="px-3 py-1.5 rounded-full bg-slate-700/50 text-xs text-slate-300">
          {nodesCount} nodes
        </div>
        {isLoading && (
          <div className="text-xs text-amber-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            Syncing...
          </div>
        )}
      </div>
    </div>
  );
}
