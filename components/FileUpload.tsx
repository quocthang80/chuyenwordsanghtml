import React, { useRef, useState } from 'react';
import { UploadCloud, FileType, Code } from 'lucide-react';
import { ProcessingStatus } from '../types';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  status: ProcessingStatus;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, status }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSelect(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSelect(e.target.files[0]);
    }
  };

  const validateAndSelect = (file: File) => {
    const validMimeTypes = [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
      'text/html', // .html
    ];

    const fileName = file.name.toLowerCase();
    const isValidExtension = fileName.endsWith('.docx') || fileName.endsWith('.html') || fileName.endsWith('.htm');

    if (validMimeTypes.includes(file.type) || isValidExtension) {
      onFileSelect(file);
    } else {
      alert('Please upload a valid .docx or .html file.');
    }
  };

  const isProcessing = status === ProcessingStatus.PROCESSING;

  return (
    <div className="w-full max-w-2xl mx-auto mt-10">
      <div
        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-all duration-300 ease-in-out
          ${isDragOver ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-white hover:border-slate-400'}
          ${isProcessing ? 'opacity-50 cursor-wait' : 'cursor-pointer'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isProcessing && inputRef.current?.click()}
      >
        <input
          type="file"
          ref={inputRef}
          className="hidden"
          accept=".docx,.html,.htm"
          onChange={handleInputChange}
          disabled={isProcessing}
        />
        
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center p-4">
            {isProcessing ? (
                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            ) : (
                <div className="bg-blue-100 p-4 rounded-full mb-4 text-blue-600">
                    <UploadCloud size={40} />
                </div>
            )}
          
          <p className="mb-2 text-lg font-medium text-slate-700">
            {isProcessing ? 'Processing document...' : 'Click to upload or drag and drop'}
          </p>
          <p className="text-sm text-slate-500 mb-6">
            Supports .docx (Word) and .html (Web Files)
          </p>

          <div className="flex justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1"><FileType size={14}/> DOCX</span>
            <span className="flex items-center gap-1"><Code size={14}/> HTML</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;