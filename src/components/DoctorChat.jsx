import React, { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { Send, MessageCircle, X, Minus, Maximize2, Minimize2 } from 'lucide-react';

const API_URL = 'http://localhost:5001/api/chat';

const DoctorChat = () => {
  /* ── state ─────────────────────────────────────────────── */
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! I'm MyDr AI Assistant. Ask me about your symptoms or your assessment results.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef(null);

  /* ── drag state ────────────────────────────────────────── */
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  /* ── auto-scroll ───────────────────────────────────────── */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  /* ── drag handlers (header bar) ────────────────────────── */
  const onPointerDown = useCallback(
    (e) => {
      if (e.target.closest('button')) return;
      if (isFullScreen) return;
      isDragging.current = true;
      dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [position, isFullScreen]
  );

  const onPointerMove = useCallback((e) => {
    if (!isDragging.current) return;
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  }, []);

  const onPointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  /* ── send message ──────────────────────────────────────── */
  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = { role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.text,
      }));

      const response = await axios.post(API_URL, {
        message: trimmed,
        history,
      });

      const reply =
        response.data?.data?.reply ||
        'I could not generate a response at this time.';

      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
      if (!isOpen || isMinimized) setUnread((u) => u + 1);
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        'The AI Assistant is currently unavailable. Please try again shortly.';
      setMessages((prev) => [...prev, { role: 'assistant', text: msg }]);
    } finally {
      setIsTyping(false);
    }
  };

  /* ── helpers ───────────────────────────────────────────── */
  const toggleOpen = () => {
    setIsOpen((o) => !o);
    setIsMinimized(false);
    setUnread(0);
  };

  const toggleMinimize = () => setIsMinimized((m) => !m);

  const toggleFullScreen = () => {
    setIsFullScreen((f) => !f);
    setIsMinimized(false);
    setPosition({ x: 0, y: 0 });
  };

  const closeChat = () => {
    setIsOpen(false);
    setIsMinimized(false);
    setIsFullScreen(false);
    setPosition({ x: 0, y: 0 });
  };

  /* ═══════════════════════════════════════════════════════ */
  /*                         RENDER                         */
  /* ═══════════════════════════════════════════════════════ */

  // ── Floating bubble (chat closed) ─────────────────────
  if (!isOpen) {
    return (
      <button
        onClick={toggleOpen}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-trustBlue-600 to-trustBlue-700 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center group"
        aria-label="Open AI Doctor Chat"
      >
        <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
            {unread}
          </span>
        )}
      </button>
    );
  }

  // ── Chat window (open) ────────────────────────────────
  return (
    <div
      style={
        isFullScreen
          ? { position: 'fixed', inset: '16px', zIndex: 50 }
          : {
              position: 'fixed',
              bottom: `${24 - position.y}px`,
              right: `${24 - position.x}px`,
              zIndex: 50,
            }
      }
      className={`${
        isFullScreen
          ? 'w-auto h-auto'
          : isMinimized
            ? 'w-[370px] max-w-[92vw] h-auto'
            : 'w-[370px] max-w-[92vw] h-[520px]'
      } bg-white shadow-2xl rounded-2xl border border-slate-200 flex flex-col overflow-hidden transition-all duration-200`}
    >
      {/* ── Header (draggable) ───────────────────────────── */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className={`flex items-center justify-between px-4 py-2.5 border-b border-slate-200 bg-gradient-to-r from-trustBlue-600 to-trustBlue-700 text-white select-none rounded-t-2xl ${
          isFullScreen ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        <div className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4" />
          <div>
            <h3 className="text-sm font-semibold leading-tight">MyDr AI Assistant</h3>
            <div className="flex items-center gap-1.5 text-[11px] text-trustBlue-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Online
            </div>
          </div>
        </div>

        {/* window controls */}
        <div className="flex items-center gap-1">
          {/* minimize */}
          <button
            onClick={toggleMinimize}
            className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-white/20 transition"
            title={isMinimized ? 'Expand' : 'Minimize'}
          >
            <Minus className="h-4 w-4" />
          </button>
          {/* fullscreen toggle */}
          <button
            onClick={toggleFullScreen}
            className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-white/20 transition"
            title={isFullScreen ? 'Exit full screen' : 'Full screen'}
          >
            {isFullScreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
          {/* close */}
          <button
            onClick={closeChat}
            className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-red-400/40 transition"
            title="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ── Body (hidden when minimized) ─────────────────── */}
      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-white">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-lg text-sm whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-trustBlue-600 text-white rounded-br-none'
                      : 'bg-slate-100 text-slate-800 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-100 text-slate-600 text-sm px-3 py-2 rounded-lg rounded-bl-none flex items-center gap-1.5">
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0ms]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about symptoms or predictions..."
                className="flex-1 input-field text-sm"
                aria-label="Ask MyDr AI"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="h-10 w-10 flex items-center justify-center bg-trustBlue-600 text-white rounded-lg hover:bg-trustBlue-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
};

export default DoctorChat;
