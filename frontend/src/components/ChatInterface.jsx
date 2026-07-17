import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import AgentPipeline from './AgentPipeline';
import CodeBlock from './CodeBlock';
import { Send, Sparkles } from 'lucide-react';

export default function ChatInterface() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const extractCode = (text) => {
    const match = text?.match(/```(\w+)?\n([\s\S]*?)```/);
    return match ? { lang: match[1] || 'javascript', code: match[2] } : { lang: 'text', code: text || '' };
  };

 const handleSubmit = async () => {
    if (!input.trim() || loading) return;
    const message = input;
    setLoading(true);
    setResult(null);
    setInput('');
    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const { lang, code } = extractCode(result?.finalCode);

  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen flex flex-col">
      <header className="flex items-center gap-2 mb-6">
        <Sparkles className="text-indigo-400" size={26} />
        <h1 className="text-2xl font-bold">CodeMentor AI</h1>
        <span className="text-sm text-gray-500 ml-2">Multi-Agent Developer Assistant</span>
      </header>

      {(loading || result) && (
        <AgentPipeline
          current={loading ? 'coder' : null}
          done={result ? ['planner', 'coder', 'reviewer', 'explainer'] : []}
        />
      )}

      <div className="flex-1 overflow-y-auto space-y-6 mb-4">
        {result && (
          <div className="bg-panel border border-gray-800 rounded-xl p-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-indigo-400 mb-1">Plan</h3>
              <p className="text-sm text-gray-300 whitespace-pre-line">{result.plan}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-indigo-400 mb-1">Code</h3>
              <CodeBlock code={code} language={lang} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-indigo-400 mb-1">Explanation</h3>
              <div className="text-sm text-gray-300">
                <ReactMarkdown>{result.explanation}</ReactMarkdown>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 sticky bottom-6">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="Ask CodeMentor to build something..."
          className="flex-1 bg-panel border border-gray-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-xl px-4 py-3"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}