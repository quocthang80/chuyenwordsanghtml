import React, { useState, useCallback } from 'react';
import FileUpload from './components/FileUpload';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { DocumentData, ProcessingStatus } from './types';
import { convertDocxToHtml, downloadHtmlFile } from './services/documentService';
import { FileDown, RefreshCw, AlertCircle, Info, Eye, PenTool, Columns, Layout } from 'lucide-react';

type ViewMode = 'edit' | 'split' | 'preview';

const App: React.FC = () => {
  const [status, setStatus] = useState<ProcessingStatus>(ProcessingStatus.IDLE);
  const [documentData, setDocumentData] = useState<DocumentData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('edit');
  // Used to force a fresh editor instance when a new file is uploaded
  const [fileId, setFileId] = useState<number>(0);

  const handleFileSelect = async (file: File) => {
    setStatus(ProcessingStatus.PROCESSING);
    setErrorMsg(null);
    setViewMode('edit');

    try {
      let result = { value: '', messages: [] as any[] };
      let type: 'docx' | 'html' | null = null;

      if (file.name.toLowerCase().endsWith('.docx') || file.type.includes('wordprocessingml')) {
        type = 'docx';
        const arrayBuffer = await file.arrayBuffer();
        result = await convertDocxToHtml(arrayBuffer);
      } else if (file.name.toLowerCase().endsWith('.html') || file.name.toLowerCase().endsWith('.htm') || file.type === 'text/html') {
        type = 'html';
        const textContent = await file.text();
        
        // Parse HTML to extract just the body content to ensure we don't nest <html> or <head> tags
        const parser = new DOMParser();
        const doc = parser.parseFromString(textContent, 'text/html');
        
        // If the file is a full HTML doc, take the body. If it's a fragment, just use the text.
        // DOMParser will create a wrapper body even for fragments.
        result = { value: doc.body.innerHTML, messages: [] };
      } else {
        throw new Error('Unsupported file format. Please upload a .docx or .html file.');
      }

      setDocumentData({
        fileName: file.name,
        htmlContent: result.value,
        originalType: type,
        messages: result.messages
      });
      setFileId(Date.now()); // Generate new ID for key
      setStatus(ProcessingStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setStatus(ProcessingStatus.ERROR);
      setErrorMsg(err.message || 'An unexpected error occurred during processing.');
    }
  };

  const handleContentChange = useCallback((newContent: string) => {
    setDocumentData(prev => prev ? { ...prev, htmlContent: newContent } : null);
  }, []);

  const handleExport = () => {
    if (documentData) {
      downloadHtmlFile(documentData.htmlContent, documentData.fileName);
    }
  };

  const handleReset = () => {
    setDocumentData(null);
    setStatus(ProcessingStatus.IDLE);
    setErrorMsg(null);
    setViewMode('edit');
  };

  // Filter for relevant messages to show user
  const warnings = documentData?.messages?.filter(m => m.type === 'warning' || m.type === 'error') || [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">D</div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">DocuMorph</h1>
        </div>
        
        {status === ProcessingStatus.SUCCESS && (
          <div className="flex items-center gap-3">
            {/* View Mode Toggle Group */}
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 mr-2 hidden md:flex">
              <button
                onClick={() => setViewMode('edit')}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  viewMode === 'edit' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
                title="Editor Only"
              >
                <PenTool size={14} /> Edit
              </button>
              <button
                onClick={() => setViewMode('split')}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  viewMode === 'split' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
                title="Split View"
              >
                <Columns size={14} /> Split
              </button>
              <button
                onClick={() => setViewMode('preview')}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  viewMode === 'preview' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
                title="Preview Only"
              >
                <Eye size={14} /> Preview
              </button>
            </div>
            
            {/* Mobile View Toggle (Simplified) */}
            <button 
              onClick={() => setViewMode(viewMode === 'preview' ? 'edit' : 'preview')}
              className="md:hidden flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg"
            >
              {viewMode === 'preview' ? <PenTool size={16} /> : <Eye size={16} />}
              {viewMode === 'preview' ? 'Edit' : 'Preview'}
            </button>

            <div className="h-6 w-px bg-slate-300 mx-1"></div>

            <button 
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <RefreshCw size={16} />
              New
            </button>
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md hover:shadow-lg transition-all transform active:scale-95"
            >
              <FileDown size={16} />
              Export
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 md:p-6 max-w-[1920px] mx-auto w-full">
        {status === ProcessingStatus.ERROR && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-3 animate-fade-in">
            <AlertCircle size={20} />
            <p>{errorMsg}</p>
            <button onClick={handleReset} className="ml-auto text-sm underline hover:text-red-900">Try Again</button>
          </div>
        )}

        {status === ProcessingStatus.SUCCESS && documentData ? (
          <div className="flex-1 h-[calc(100vh-8rem)] flex flex-col">
             <div className="mb-2 flex justify-between items-baseline">
                <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                  <Layout size={14} />
                  {viewMode === 'edit' && 'Editor'}
                  {viewMode === 'preview' && 'Preview Mode'}
                  {viewMode === 'split' && 'Split View'}
                  <span className="text-slate-400 font-normal normal-case">({documentData.fileName})</span>
                </h2>
             </div>
             
             {viewMode !== 'preview' && warnings.length > 0 && (
               <div className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800 flex items-start gap-2">
                  <Info size={16} className="mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Conversion Notes:</p>
                    <ul className="list-disc list-inside mt-1 space-y-0.5">
                      {warnings.map((msg, i) => (
                        <li key={i}>{msg.message}</li>
                      ))}
                    </ul>
                  </div>
               </div>
             )}

             <div className={`flex-1 flex gap-4 ${viewMode === 'split' ? 'flex-row' : 'flex-col'}`}>
                {/* Editor Pane */}
                {(viewMode === 'edit' || viewMode === 'split') && (
                  <div className={`${viewMode === 'split' ? 'w-1/2' : 'w-full'} h-full transition-all duration-300`}>
                     <Editor 
                        key={fileId} /* Force fresh instance on new file */
                        initialContent={documentData.htmlContent} 
                        onChange={handleContentChange} 
                     />
                  </div>
                )}

                {/* Preview Pane */}
                {(viewMode === 'preview' || viewMode === 'split') && (
                  <div className={`${viewMode === 'split' ? 'w-1/2' : 'w-full'} h-full transition-all duration-300`}>
                     <Preview 
                       content={documentData.htmlContent} 
                       onClose={() => setViewMode('edit')}
                       isSplitView={viewMode === 'split'}
                     />
                  </div>
                )}
             </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="max-w-3xl text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">
                Edit Documents & <span className="text-blue-600">HTML Files</span>
              </h2>
              <p className="text-lg text-slate-600">
                Upload Word documents or existing HTML files. Edit directly in your browser with rich text tools and export instantly.
              </p>
            </div>
            <FileUpload onFileSelect={handleFileSelect} status={status} />
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
              <FeatureCard 
                title="Multiple Formats"
                desc="Convert DOCX files or upload existing HTML files to edit them instantly."
              />
               <FeatureCard 
                title="Rich Text Editing"
                desc="Modify text, headings, colors, tables, and interactive elements visually."
              />
               <FeatureCard 
                title="Split View"
                desc="See your changes in real-time with our side-by-side editor and preview mode."
              />
            </div>
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} DocuMorph. Client-side processing powered by Mammoth.</p>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{title: string, desc: string}> = ({ title, desc }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm">{desc}</p>
  </div>
);

export default App;