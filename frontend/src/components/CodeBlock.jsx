import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function CodeBlock({ code, language = 'javascript' }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="relative rounded-lg overflow-hidden border border-gray-800 my-2">
      <button onClick={handleCopy} className="absolute top-2 right-2 z-10 p-1.5 bg-gray-800 hover:bg-gray-700 rounded-md">
        {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
      </button>
      <SyntaxHighlighter language={language} style={oneDark} customStyle={{ margin: 0, padding: '1rem' }}>
        {code}
      </SyntaxHighlighter>
    </div>
  );
}