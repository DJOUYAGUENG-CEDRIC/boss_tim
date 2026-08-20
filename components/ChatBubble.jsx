'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const mdComponents = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  ),
};

export default function ChatBubble({ sender, text, children }) {
  const isUser = sender === 'user';

  let content;
  if (isUser) {
    content = <p>{text ?? children}</p>;
  } else if (text) {
    content = (
      <div className="markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
          {text}
        </ReactMarkdown>
      </div>
    );
  } else {
    content = children;
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className="max-w-[80%] px-4 py-2.5 rounded-2xl text-sm shadow-sm"
        style={
          isUser
            ? {
                background: 'linear-gradient(135deg, #4fae52, #2c6b2f)',
                color: '#ffffff',
                borderBottomRightRadius: '4px',
                lineHeight: '1.5',
                boxShadow: '0 2px 0 rgba(0,0,0,0.08)',
              }
            : {
                background: '#fffaf0',
                color: '#3d2b1a',
                border: '1px solid #e3c095',
                borderBottomLeftRadius: '4px',
              }
        }
      >
        {content}
      </div>
    </div>
  );
}
