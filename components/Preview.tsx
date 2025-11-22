import React from 'react';
import { X } from 'lucide-react';

interface PreviewProps {
  content: string;
  onClose: () => void;
  isSplitView?: boolean;
}

const Preview: React.FC<PreviewProps> = ({ content, onClose, isSplitView = false }) => {
  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden animate-in fade-in duration-300">
      {/* Mock Browser Header */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center justify-between select-none">
        <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400 border border-red-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-green-400 border border-green-500/20"></div>
            </div>
            <div className="bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-500 w-full max-w-[200px] text-center truncate">
                preview-mode.html
            </div>
        </div>
        
        {!isSplitView && (
          <button 
              onClick={onClose} 
              className="text-slate-400 hover:text-slate-700 hover:bg-slate-200 p-1 rounded transition-colors"
              title="Close Preview"
          >
              <X size={18} />
          </button>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto bg-white p-6 md:p-12 relative">
        <div 
          className="prose-custom max-w-[800px] mx-auto"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  );
};

export default Preview;