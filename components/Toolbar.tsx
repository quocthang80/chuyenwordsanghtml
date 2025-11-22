import React from 'react';
import { 
  Bold, 
  Italic, 
  Underline, 
  Strikethrough,
  Subscript,
  Superscript,
  List, 
  ListOrdered, 
  Heading1, 
  Heading2, 
  Undo, 
  Redo,
  RemoveFormatting,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Indent,
  Outdent,
  Link as LinkIcon,
  Image as ImageIcon,
  Palette,
  Highlighter,
  MousePointerClick,
  SquareChevronDown,
  Quote,
  Minus,
  Table as TableIcon
} from 'lucide-react';

const Toolbar: React.FC = () => {
  const executeCommand = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
  };

  const addLink = () => {
    const url = window.prompt('Enter the URL:', 'https://');
    if (url) {
      executeCommand('createLink', url);
    }
  };

  const addImage = () => {
    const url = window.prompt('Enter Image URL:', 'https://');
    if (url) {
      executeCommand('insertImage', url);
    }
  };

  // Insert a styled "Call to Action" button
  const insertButton = () => {
    const text = window.prompt('Button Text:', 'Click Here');
    const url = window.prompt('Button Link:', 'https://');
    if (text && url) {
      const html = `<a href="${url}" class="interactive-btn" contenteditable="false">${text}</a>&nbsp;`;
      executeCommand('insertHTML', html);
    }
  };

  // Insert an interactive Accordion (Details/Summary)
  const insertAccordion = () => {
    const title = window.prompt('Accordion Title:', 'More Details');
    if (title) {
      const html = `
        <details class="interactive-details">
          <summary>${title}</summary>
          <p>Edit this hidden content...</p>
        </details>
        <p><br/></p>
      `;
      executeCommand('insertHTML', html);
    }
  };

  // Insert a simple table
  const insertTable = () => {
    const rowsInput = window.prompt('Number of rows:', '3');
    const colsInput = window.prompt('Number of columns:', '3');
    
    const rows = parseInt(rowsInput || '0');
    const cols = parseInt(colsInput || '0');

    if (rows > 0 && cols > 0) {
      let html = '<table style="width: 100%; border-collapse: collapse; margin: 1em 0;"><tbody>';
      for (let i = 0; i < rows; i++) {
        html += '<tr>';
        for (let j = 0; j < cols; j++) {
          html += '<td style="border: 1px solid #cbd5e1; padding: 0.5rem;">Cell</td>';
        }
        html += '</tr>';
      }
      html += '</tbody></table><p><br/></p>';
      executeCommand('insertHTML', html);
    }
  };

  const Button: React.FC<{ 
    onClick: () => void; 
    icon: React.ReactNode; 
    title: string 
  }> = ({ onClick, icon, title }) => (
    <button
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      title={title}
      className="p-1.5 md:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
      type="button"
    >
      {icon}
    </button>
  );

  const ColorPicker: React.FC<{
    icon: React.ReactNode;
    title: string;
    command: string;
  }> = ({ icon, title, command }) => (
    <div className="relative flex items-center justify-center p-1.5 md:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors cursor-pointer group">
      {icon}
      <input 
        type="color" 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        title={title}
        onChange={(e) => executeCommand(command, e.target.value)}
      />
    </div>
  );

  return (
    <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 p-2 bg-white border-b border-slate-200 shadow-sm select-none">
      {/* History */}
      <div className="flex items-center space-x-0.5 border-r border-slate-200 pr-1 mr-1">
        <Button onClick={() => executeCommand('undo')} icon={<Undo size={18} />} title="Undo" />
        <Button onClick={() => executeCommand('redo')} icon={<Redo size={18} />} title="Redo" />
      </div>
      
      {/* Headings */}
      <div className="flex items-center space-x-0.5 border-r border-slate-200 pr-1 mr-1">
        <Button onClick={() => executeCommand('formatBlock', 'H1')} icon={<Heading1 size={18} />} title="Heading 1" />
        <Button onClick={() => executeCommand('formatBlock', 'H2')} icon={<Heading2 size={18} />} title="Heading 2" />
      </div>

      {/* Text Formatting */}
      <div className="flex items-center space-x-0.5 border-r border-slate-200 pr-1 mr-1">
        <Button onClick={() => executeCommand('bold')} icon={<Bold size={18} />} title="Bold" />
        <Button onClick={() => executeCommand('italic')} icon={<Italic size={18} />} title="Italic" />
        <Button onClick={() => executeCommand('underline')} icon={<Underline size={18} />} title="Underline" />
        <Button onClick={() => executeCommand('strikeThrough')} icon={<Strikethrough size={18} />} title="Strikethrough" />
        <Button onClick={() => executeCommand('subscript')} icon={<Subscript size={18} />} title="Subscript" />
        <Button onClick={() => executeCommand('superscript')} icon={<Superscript size={18} />} title="Superscript" />
      </div>

      {/* Colors */}
      <div className="flex items-center space-x-0.5 border-r border-slate-200 pr-1 mr-1">
        <ColorPicker command="foreColor" icon={<Palette size={18} />} title="Text Color" />
        <ColorPicker command="hiliteColor" icon={<Highlighter size={18} />} title="Highlight Color" />
      </div>

      {/* Alignment & Indentation */}
      <div className="flex items-center space-x-0.5 border-r border-slate-200 pr-1 mr-1">
        <Button onClick={() => executeCommand('justifyLeft')} icon={<AlignLeft size={18} />} title="Align Left" />
        <Button onClick={() => executeCommand('justifyCenter')} icon={<AlignCenter size={18} />} title="Align Center" />
        <Button onClick={() => executeCommand('justifyRight')} icon={<AlignRight size={18} />} title="Align Right" />
        <Button onClick={() => executeCommand('indent')} icon={<Indent size={18} />} title="Indent" />
        <Button onClick={() => executeCommand('outdent')} icon={<Outdent size={18} />} title="Outdent" />
      </div>

      {/* Lists & Structure */}
      <div className="flex items-center space-x-0.5 border-r border-slate-200 pr-1 mr-1">
        <Button onClick={() => executeCommand('insertUnorderedList')} icon={<List size={18} />} title="Bullet List" />
        <Button onClick={() => executeCommand('insertOrderedList')} icon={<ListOrdered size={18} />} title="Numbered List" />
        <Button onClick={() => executeCommand('formatBlock', 'BLOCKQUOTE')} icon={<Quote size={18} />} title="Blockquote" />
        <Button onClick={insertTable} icon={<TableIcon size={18} />} title="Insert Table" />
        <Button onClick={() => executeCommand('insertHorizontalRule')} icon={<Minus size={18} />} title="Horizontal Rule" />
      </div>

      {/* Inserts */}
      <div className="flex items-center space-x-0.5">
         <Button onClick={addLink} icon={<LinkIcon size={18} />} title="Insert Link" />
         <Button onClick={addImage} icon={<ImageIcon size={18} />} title="Insert Image" />
         <Button onClick={insertButton} icon={<MousePointerClick size={18} />} title="Insert Button" />
         <Button onClick={insertAccordion} icon={<SquareChevronDown size={18} />} title="Insert Accordion" />
         <Button onClick={() => executeCommand('removeFormat')} icon={<RemoveFormatting size={18} />} title="Remove Formatting" />
      </div>
    </div>
  );
};

export default Toolbar;