import { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';

export default function CodeBlock({ language, children }) {
  const [copied, setCopied] = useState(false);
  const code = String(children);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extensions = { javascript: 'js', python: 'py', html: 'html', css: 'css', java: 'java', cpp: 'cpp', c: 'c', typescript: 'ts', jsx: 'jsx', tsx: 'tsx', json: 'json', bash: 'sh', shell: 'sh', sql: 'sql', go: 'go', rust: 'rs', php: 'php', ruby: 'rb' };
    const ext = extensions[language] || 'txt';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-white/10 bg-[#0D0D1A]">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
        <span className="font-mono text-xs text-[#00F5FF]/70 uppercase">{language || 'code'}</span>
        <div className="flex gap-3">
          <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-white/50 hover:text-[#00F5FF] transition-colors">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button onClick={handleDownload} className="flex items-center gap-1 text-xs text-white/50 hover:text-[#00F5FF] transition-colors">
            <Download className="w-3.5 h-3.5" />
            Download
          </button>
        </div>
      </div>
      <pre className="p-4 overflow-x-auto"><code className="font-mono text-sm text-white/80 whitespace-pre">{code}</code></pre>
    </div>
  );
}