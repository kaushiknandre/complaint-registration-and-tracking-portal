import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { io } from 'socket.io-client';

export default function ChatWidget() {
  const { darkMode } = useTheme();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! 👋 Welcome to Complaint Portal support. How can I help you today?',
      time: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open && !socketRef.current) {
      socketRef.current = io(window.location.origin, { transports: ['websocket', 'polling'] });
      socketRef.current.on('connect', () => {
        console.log('[Chat] Connected');
      });
    }
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [open]);

  const quickReplies = [
    'How to register a complaint?',
    'How to track my complaint?',
    'Contact support',
    'What are complaint categories?',
  ];

  const getBotResponse = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('register') || lower.includes('submit') || lower.includes('new complaint'))
      return 'To register a complaint, log in to your account and click "New Complaint" from the dashboard. Fill in the details and submit! 📝';
    if (lower.includes('track'))
      return 'You can track your complaint using the Track page. Just enter your Complaint ID (e.g., CMP-2026-00001) and see real-time status updates! 🔍';
    if (lower.includes('contact') || lower.includes('support'))
      return 'You can reach our support team at support@complaintportal.com or call 1800-XXX-XXXX. We are available 24/7! 📞';
    if (lower.includes('categor'))
      return 'We support categories like Infrastructure, Water Supply, Electricity, Roads, Sanitation, Public Safety, Noise Complaint, Environmental, Government Services, and Other. 📋';
    if (lower.includes('status'))
      return 'Complaint statuses include: Pending → Under Review → In Progress → Resolved. A complaint may also be Rejected if found invalid. 📊';
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey'))
      return `Hi ${user?.name || 'there'}! How can I assist you today? 😊`;
    return "Thanks for your message! Our support team will get back to you soon. Meanwhile, check our FAQ page for common questions. 🙏";
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text.trim(),
      time: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: getBotResponse(text),
          time: new Date(),
        },
      ]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`mb-4 w-[360px] max-w-[calc(100vw-3rem)] rounded-2xl shadow-2xl overflow-hidden ${
              darkMode ? 'bg-dark-800 border border-white/10' : 'bg-white border border-gray-200'
            }`}
          >
            {/* Header */}
            <div className="gradient-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-white" />
                <div>
                  <p className="text-white font-semibold text-sm">Live Support</p>
                  <p className="text-white/70 text-xs">Usually replies instantly</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                      msg.sender === 'user'
                        ? 'bg-primary-500 text-white rounded-br-md'
                        : darkMode
                        ? 'bg-dark-600 text-gray-200 rounded-bl-md'
                        : 'bg-gray-100 text-gray-800 rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pb-2 flex gap-1.5 flex-wrap">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className={`text-xs px-2.5 py-1 rounded-full transition-all ${
                    darkMode
                      ? 'bg-dark-600 text-gray-300 hover:bg-primary-500/20 hover:text-primary-400'
                      : 'bg-gray-100 text-gray-600 hover:bg-primary-100 hover:text-primary-600'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className={`p-3 border-t ${darkMode ? 'border-white/10' : 'border-gray-200'}`}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className={`flex-1 px-3 py-2 rounded-xl text-sm outline-none ${
                    darkMode
                      ? 'bg-dark-600 text-white placeholder-gray-500'
                      : 'bg-gray-100 text-gray-900 placeholder-gray-400'
                  }`}
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full gradient-primary text-white shadow-lg hover:shadow-primary-500/30 flex items-center justify-center transition-shadow"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>
    </div>
  );
}
