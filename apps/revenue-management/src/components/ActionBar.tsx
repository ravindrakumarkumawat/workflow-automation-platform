import React, { useRef } from 'react';
import { ToolsMenu } from './ToolsMenu';

interface ActionBarProps {
  edgesCount: number;
  workflowId: string;
  isLoading: boolean;
  onWorkflowIdChange: (id: string) => void;
  onWorkflowIdBlur: (id: string) => void;
  onSave: () => void;
  onExportJSON: () => void;
  onExportYAML: () => void;
  onImport: (file: File) => void;
}

export function ActionBar({
  edgesCount,
  workflowId,
  isLoading,
  onWorkflowIdChange,
  onWorkflowIdBlur,
  onSave,
  onExportJSON,
  onExportYAML,
  onImport,
}: ActionBarProps) {
  const [showMenu, setShowMenu] = React.useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
    setShowMenu(false);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    onImport(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <div className="h-16 bg-gradient-to-r from-slate-800 to-slate-900 border-t border-slate-700 flex items-center justify-between px-6 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="text-sm text-slate-400">
            <span className="font-medium text-white">{edgesCount}</span> connections
          </div>
          <div className="w-px h-6 bg-slate-700"></div>
          <div className="text-xs text-slate-500 flex items-center gap-2">
            <div className="text-xs text-slate-400">ID:</div>
            <input
              value={workflowId}
              onChange={(e) => onWorkflowIdChange(e.target.value)}
              onBlur={(e) => onWorkflowIdBlur(e.target.value)}
              placeholder="Enter workflow id"
              className="bg-slate-800/50 border border-slate-700 rounded-md px-2 py-1 text-xs text-slate-300 w-56"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <ToolsMenu
              isOpen={showMenu}
              onExportJSON={onExportJSON}
              onExportYAML={onExportYAML}
              onImport={handleImportClick}
            />

            <button
              onClick={() => setShowMenu(!showMenu)}
              className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition-colors flex items-center gap-2"
              disabled={isLoading}
              title="Export/Import"
            >
              <span>⚙️</span> Tools
            </button>
          </div>

          <button
            onClick={onSave}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white text-sm font-medium shadow-lg hover:shadow-blue-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            disabled={isLoading}
          >
            <span>{isLoading ? '⏳' : '💾'}</span>
            {isLoading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.yaml,.yml"
        onChange={handleFileImport}
        className="hidden"
      />
    </>
  );
}
