import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import CodeBlock from './CodeBlock';

export default function StreamingMessage({ content, isStreaming }) {
  const [displayed, setDisplayed] = useState(isStreaming ? '' : content);
  const [done, setDone] = useState(!isStreaming);

  useEffect(() => {
    if (!isStreaming) {
      setDisplayed(content);
      setDone(true);
      return;
    }
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i += 3;
      if (i >= content.length) {
        setDisplayed(content);
        setDone(true);
        clearInterval(interval);
      } else {
        setDisplayed(content.slice(0, i));
      }
    }, 15);
    return () => clearInterval(interval);
  }, [content, isStreaming]);

  return (
    <div className="markdown-body text-white/80 text-sm leading-relaxed">
      <ReactMarkdown
        components={{
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            if (match) {
              return <CodeBlock language={match[1]}>{String(children).replace(/\n$/, '')}</CodeBlock>;
            }
            return <code className="bg-white/10 px-1.5 py-0.5 rounded text-[#00F5FF] text-xs" {...props}>{children}</code>;
          },
        }}
      >
        {displayed}
      </ReactMarkdown>
      {isStreaming && !done && (
        <span className="inline-block w-2 h-4 bg-[#00F5FF] ml-0.5 align-middle animate-cursor-blink" />
      )}
    </div>
  );
}