import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { SendIcon } from './Icons';

interface ChatSupportProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  onClose: () => void;
}

const ChatSupport: React.FC<ChatSupportProps> = ({ messages, onSendMessage, onClose }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center p-4">
      <div 
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl flex flex-col relative"
        style={{ height: '70vh' }}
      >
        <header className="flex items-center justify-between p-4 border-b border-zinc-200">
          <h2 className="text-lg font-bold">TripGo AI Support</h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-black">&times;</button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${
                  msg.sender === 'user' 
                    ? 'bg-black text-white' 
                    : 'bg-zinc-100 text-black'
                }`}
              >
                {msg.loading ? (
                    <div className="flex items-center space-x-2">
                        <span className="h-2 w-2 bg-zinc-400 rounded-full animate-pulse delay-0"></span>
                        <span className="h-2 w-2 bg-zinc-400 rounded-full animate-pulse delay-150"></span>
                        <span className="h-2 w-2 bg-zinc-400 rounded-full animate-pulse delay-300"></span>
                    </div>
                ) : (
                  <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        
        <footer className="p-4 border-t border-zinc-200">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question..."
              className="w-full pl-4 pr-12 py-3 bg-zinc-50 border border-zinc-300 rounded-xl shadow-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black sm:text-sm transition-colors"
            />
            <button 
                onClick={handleSend} 
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black text-white hover:bg-zinc-800 disabled:bg-zinc-400"
                disabled={!input.trim()}
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ChatSupport;
