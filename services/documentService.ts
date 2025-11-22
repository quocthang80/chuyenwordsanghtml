import mammoth from 'mammoth';

/**
 * Converts a DOCX ArrayBuffer to HTML using Mammoth.js
 */
export const convertDocxToHtml = async (arrayBuffer: ArrayBuffer): Promise<{ value: string, messages: any[] }> => {
  try {
    console.log('Starting DOCX conversion...');
    // Mammoth options can be customized here if needed
    const result = await mammoth.convertToHtml({ arrayBuffer });
    
    if (result.messages && result.messages.length > 0) {
      console.warn('Mammoth messages:', result.messages);
    }
    
    console.log('Conversion result length:', result.value.length);
    return {
      value: result.value,
      messages: result.messages
    };
  } catch (error) {
    console.error('Error converting DOCX:', error);
    throw new Error('Failed to convert DOCX file. Please ensure it is a valid Word document.');
  }
};

export const downloadHtmlFile = (content: string, fileName: string) => {
  const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${fileName}</title>
    <style>
        body { font-family: system-ui, -apple-system, sans-serif; max-width: 800px; margin: 2rem auto; line-height: 1.6; padding: 0 1rem; color: #333; }
        img { max-width: 100%; height: auto; margin: 1rem 0; display: block; border-radius: 4px; }
        table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
        th, td { border: 1px solid #ddd; padding: 8px; }
        blockquote { border-left: 4px solid #ccc; padding-left: 1rem; margin-left: 0; color: #555; font-style: italic; }
        a { color: #2563eb; }
        
        /* Interactive Elements Styles */
        .interactive-btn {
            display: inline-block;
            padding: 0.5rem 1rem;
            background-color: #2563eb;
            color: white !important;
            text-decoration: none;
            border-radius: 0.375rem;
            font-weight: 500;
            transition: background-color 0.2s;
            margin: 0.5rem 0;
        }
        .interactive-btn:hover {
            background-color: #1d4ed8;
        }

        details.interactive-details {
            border: 1px solid #e2e8f0;
            border-radius: 0.5rem;
            padding: 0.5rem;
            margin: 1rem 0;
            background-color: #f8fafc;
        }
        details.interactive-details[open] {
            background-color: #fff;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
        details.interactive-details summary {
            cursor: pointer;
            font-weight: 600;
            color: #2563eb;
            padding: 0.25rem;
        }
        details.interactive-details summary:hover {
            color: #1d4ed8;
        }
        details.interactive-details p {
            margin-top: 0.5rem;
            padding: 0 0.5rem;
            color: #475569;
        }
    </style>
</head>
<body>
    ${content}
</body>
</html>`;

  const blob = new Blob([fullHtml], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName.replace(/\.docx$/i, '') + '.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};