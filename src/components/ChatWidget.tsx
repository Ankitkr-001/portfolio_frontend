import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { sendMessage } from '../api/chat';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hi! I'm your AI assistant. Ask me anything about my experience and skills!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const data = await sendMessage(input);
      setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { role: 'ai', content: "Sorry, I'm having trouble connecting to the server. Is the backend running?" }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        className="cw-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="cw-panel glass"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          >
            {/* Header */}
            <div className="cw-header">
              <div className="cw-header-title">AI Assistant</div>
              <div className="cw-header-subtitle">Ask about my skills &amp; experience</div>
            </div>

            {/* Messages */}
            <div className="cw-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`cw-msg cw-msg--${msg.role}`}>
                  <div className="cw-bubble">{msg.content}</div>
                </div>
              ))}
              {isLoading && (
                <div className="cw-msg cw-msg--ai">
                  <div className="cw-bubble cw-loading">
                    <span className="cw-dot" />
                    <span className="cw-dot" />
                    <span className="cw-dot" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="cw-input-area">
              <input
                type="text"
                className="cw-input"
                placeholder="Ask about my skills..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                aria-label="Type a message"
              />
              <button
                className="cw-send"
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        /* ── Toggle Button ── */
        .cw-toggle {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 1001;
          border: 1px solid var(--accent-1, #f97316);
          background: var(--bg-elevated, #1a1a1a);
          color: var(--accent-1, #f97316);
          box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
                      box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .cw-toggle:hover {
          transform: scale(1.1);
          box-shadow: 0 0 30px rgba(249, 115, 22, 0.5);
        }

        /* ── Panel ── */
        .cw-panel {
          position: fixed;
          bottom: 5.5rem;
          right: 2rem;
          width: 380px;
          height: 520px;
          border-radius: 20px;
          overflow: hidden;
          z-index: 1000;
          display: flex;
          flex-direction: column;
        }

        /* ── Header ── */
        .cw-header {
          padding: 1rem 1.25rem;
          background: rgba(249, 115, 22, 0.08);
          border-bottom: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
        }

        .cw-header-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--accent-1, #f97316);
        }

        .cw-header-subtitle {
          font-size: 0.75rem;
          color: var(--text-dim, #52525b);
          margin-top: 0.15rem;
        }

        /* ── Messages ── */
        .cw-messages {
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .cw-messages::-webkit-scrollbar {
          width: 4px;
        }

        .cw-messages::-webkit-scrollbar-track {
          background: transparent;
        }

        .cw-messages::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
        }

        .cw-msg {
          display: flex;
          flex-direction: column;
        }

        .cw-msg--user {
          align-items: flex-end;
        }

        .cw-msg--ai {
          align-items: flex-start;
        }

        .cw-bubble {
          max-width: 85%;
          padding: 0.7rem 1rem;
          font-size: 0.9rem;
          line-height: 1.45;
          word-wrap: break-word;
        }

        .cw-msg--user .cw-bubble {
          background: linear-gradient(135deg, #f97316, #f59e0b, #ef4444);
          color: #ffffff;
          border-radius: 14px 14px 4px 14px;
        }

        .cw-msg--ai .cw-bubble {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary, #fafafa);
          border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
          border-radius: 14px 14px 14px 4px;
        }

        /* ── Loading Dots ── */
        .cw-loading {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 0.85rem 1.2rem;
        }

        .cw-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-1, #f97316);
          animation: cwPulse 1.4s ease-in-out infinite;
        }

        .cw-dot:nth-child(2) {
          animation-delay: 0.2s;
        }

        .cw-dot:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes cwPulse {
          0%, 80%, 100% {
            opacity: 0.25;
            transform: scale(0.8);
          }
          40% {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* ── Input Area ── */
        .cw-input-area {
          padding: 1rem;
          display: flex;
          gap: 0.5rem;
          border-top: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
        }

        .cw-input {
          flex: 1;
          padding: 0.6rem 1rem;
          border-radius: 10px;
          border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
          background: var(--glass-bg, rgba(17, 17, 17, 0.7));
          color: #ffffff;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .cw-input::placeholder {
          color: var(--text-dim, #52525b);
        }

        .cw-input:focus {
          border-color: var(--accent-1, #f97316);
        }

        .cw-send {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #f97316, #f59e0b, #ef4444);
          color: #ffffff;
          cursor: pointer;
          transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .cw-send:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        /* ── Mobile ── */
        @media (max-width: 480px) {
          .cw-panel {
            width: calc(100% - 2rem);
            right: 1rem;
          }
        }
      `}</style>
    </>
  );
};

export default ChatWidget;
