import React from 'react';

interface ToolsMenuProps {
  isOpen: boolean;
  onExportJSON: () => void;
  onExportYAML: () => void;
  onImport: () => void;
}

export function ToolsMenu({ isOpen, onExportJSON, onExportYAML, onImport }: ToolsMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="absolute bottom-full right-0 mb-2 bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden min-w-[200px] z-50">
      <button
        onClick={onExportJSON}
        className="w-full px-4 py-2.5 text-left hover:bg-slate-700/50 text-sm text-slate-200 border-b border-slate-700 flex items-center gap-2 transition-colors"
      >
        <span>📥</span> Export (JSON)
      </button>
      <button
        onClick={onExportYAML}
        className="w-full px-4 py-2.5 text-left hover:bg-slate-700/50 text-sm text-slate-200 border-b border-slate-700 flex items-center gap-2 transition-colors"
      >
        <span>📥</span> Export (YAML)
      </button>
      <button
        onClick={onImport}
        className="w-full px-4 py-2.5 text-left hover:bg-slate-700/50 text-sm text-slate-200 flex items-center gap-2 transition-colors"
      >
        <span>📤</span> Import Workflow
      </button>
    </div>
  );
}
