'use client'

import { useChat } from 'ai/react';
import { marked } from 'marked';
import React, { useRef, useEffect } from 'react';

// Subcomponent: TitleBar
const TitleBar = ({ title, onClear }) => (
  <div className="bg-[#000080] p-[3px] flex justify-between items-center select-none">
    <div className="flex items-center gap-2 ml-1">
      <span className="text-white font-bold text-sm tracking-wide" style={{ textShadow: '1px 1px #000' }}>
        {title}
      </span>
    </div>
    <div className="flex gap-1">
      <button
        onClick={onClear}
        className="w-5 h-5 bg-[#c0c0c0] w95-outset flex items-center justify-center text-xs font-bold active:w95-inset"
      >
        ✕
      </button>
    </div>
  </div>
);

// Subcomponent: Message
const Message = ({ m, onCopy }) => {
  const isUser = m.role === 'user';
  return (
    <div className={`flex flex-col mb-6 ${isUser ? 'items-end' : 'items-start'}`}>
      <div className={`max-w-[85%] p-3 w95-outset ${isUser ? 'bg-[#dfdfdf]' : 'bg-[#c0c0c0]'}`}>
        <div className="flex justify-between items-center mb-2 border-b border-gray-400 pb-1">
          <span className="font-bold text-[11px] uppercase tracking-tighter">
            {isUser ? 'User Terminal' : 'AI Kernel'}
          </span>
          {!isUser && (
            <button
              onClick={() => onCopy(m.content)}
              className="text-[9px] bg-[#c0c0c0] px-1 w95-outset active:w95-inset"
            >
              COPY.EXE
            </button>
          )}
        </div>
        <div
          className="text-sm leading-tight break-words font-mono"
          dangerouslySetInnerHTML={{ __html: isUser ? m.content : marked(m.content) }}
        />
      </div>
    </div>
  );
};

export default function ChatWindow() {
  const { messages, input, handleInputChange, handleSubmit, setMessages } = useChat({
    api: '/api/completion'
  });
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
  };

  return (
    <div className="w-full h-full flex flex-col p-1">
      {/* Menu bar simulation */}
      <div className="flex gap-4 px-2 py-1 text-[12px] border-b border-gray-400 select-none bg-[#c0c0c0]">
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-default">File</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-default">Edit</span>
        <span className="hover:bg-[#000080] hover:text-white px-1 cursor-default" onClick={() => setMessages([])}>Clear</span>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-white m-1 p-4 w95-inset custom-scrollbar"
      >
        {messages.length === 0 && (
          <div className="text-gray-400 font-mono text-center mt-20 italic">
            Waiting for command input...
          </div>
        )}
        {messages.map((m, index) => (
          <Message key={index} m={m} onCopy={handleCopy} />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-2 flex gap-2 items-center bg-[#c0c0c0]">
        <div className="flex-1 w95-inset bg-white px-2 py-1">
          <input
            value={input}
            onChange={handleInputChange}
            className="w-full bg-transparent outline-none font-mono text-sm"
            placeholder="C:\USER> _"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-1 bg-[#c0c0c0] w95-outset font-bold text-sm active:w95-inset"
        >
          EXECUTE
        </button>
      </form>
    </div>
  );
}
