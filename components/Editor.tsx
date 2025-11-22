import React, { useEffect, useRef } from 'react';
import Toolbar from './Toolbar';

interface EditorProps {
  initialContent: string;
  onChange: (content: string) => void;
}

const Editor: React.FC<EditorProps> = ({ initialContent, onChange }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  // Handle incoming content changes from parent (e.g. on mount or external reset)
  useEffect(() => {
    if (contentRef.current) {
      // CRITICAL FIX:
      // If the editor is currently focused, it means the USER is typing.
      // We MUST NOT overwrite the innerHTML with the prop value, otherwise
      // the cursor position will be lost/reset to the start.
      // We trust the local DOM state while the user is interacting with it.
      if (document.activeElement === contentRef.current) {
        return;
      }

      // If we are not focused, sync the content (e.g. initial load, or switching views)
      // Only update if content is actually different to avoid unnecessary DOM reflows
      if (contentRef.current.innerHTML !== initialContent) {
         // Handle empty state specifically for UX
         if (!initialContent || initialContent.trim() === '') {
            contentRef.current.innerHTML = '<p>Start typing here...</p>';
         } else {
            contentRef.current.innerHTML = initialContent;
         }
      }
    }
  }, [initialContent]);

  const handleInput = () => {
    if (contentRef.current) {
      // Emit changes up to the parent
      onChange(contentRef.current.innerHTML);
    }
  };

  // Allow clicking anywhere in the gray area to focus the editor
  const handleContainerClick = (e: React.MouseEvent) => {
    if (contentRef.current && e.target !== contentRef.current) {
      contentRef.current.focus();
    }
  };

  return (
    <div className="flex flex-col w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-slate-200">
      <Toolbar />
      <div 
        className="flex-1 relative overflow-y-auto bg-slate-100 cursor-text"
        onClick={handleContainerClick}
      >
        <div 
          ref={contentRef}
          className="editor-content prose-custom min-h-[calc(100%-2rem)] outline-none bg-white mx-auto shadow-sm my-8 p-12 w-full max-w-[850px] text-slate-900"
          contentEditable
          onInput={handleInput}
          suppressContentEditableWarning={true}
          style={{ color: '#0f172a' }}
        />
      </div>
    </div>
  );
};

export default Editor;