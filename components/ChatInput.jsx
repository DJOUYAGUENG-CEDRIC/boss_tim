'use client';

import { useState } from 'react';

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  );
}

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 px-3 py-3">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Écrivez votre message..."
        disabled={disabled}
        className="flex-1 rounded-full px-4 py-2.5 text-sm outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          background: '#fffaf0',
          color: '#3d2b1a',
          border: '1px solid #e3c095',
        }}
        onFocus={(e) => { e.target.style.borderColor = '#d9a331'; e.target.style.boxShadow = '0 0 0 2px rgba(217,163,49,0.25)'; }}
        onBlur={(e) => { e.target.style.borderColor = '#e3c095'; e.target.style.boxShadow = 'none'; }}
        autoComplete="off"
      />
      <button
        type="submit"
        disabled={!value.trim() || disabled}
        className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow text-white"
        style={{
          background: value.trim() && !disabled ? 'linear-gradient(135deg, #4fae52, #2c6b2f)' : '#e3c095',
          cursor: value.trim() && !disabled ? 'pointer' : 'not-allowed',
        }}
        aria-label="Envoyer"
      >
        <SendIcon />
      </button>
    </form>
  );
}
