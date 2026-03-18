import { useState, useRef, useEffect } from 'react';
import { marked } from 'marked';

interface Message {
  role: 'user' | 'ai';
  content: string;
  id: string;
}

export const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      content: "Hi! I'm Adhil's AI assistant✨. Ask me anything about his projects, skills, or experience!",
      id: 'welcome'
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Add user message to UI
    const userMessage: Message = {
      role: 'user',
      content: input,
      id: `user-${Date.now()}`
    };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Build a trimmed page context (keeps payload small)
      const pageText = document.body.innerText.replace(/\s+/g, " ").substring(0, 3000);

      const prompt =
        `You are an AI assistant for Adhil NA's portfolio website.\n` +
        `Use ONLY the following context to answer the user's question.\n` +
        `If the information isn't found, reply: "I don't have that info, but you can email Adhil directly!"\n\n` +
        `Context:\n${pageText}\n\n` +
        `User Question: ${input}`;

      // Call YOUR backend, not Google directly
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      // Handle rate limits and errors
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const retry = res.headers.get("Retry-After");
        if (res.status === 429) {
          throw new Error(
            retry
              ? `Too many requests. Please wait ${retry} seconds and try again.`
              : `Too many requests. Please try again shortly.`
          );
        }
        throw new Error(data?.error || "AI unavailable. Try later.");
      }

      // Extract the AI reply
      const reply =
        data?.reply ||
        data?.raw?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry — I couldn't generate a response.";

      const aiMessage: Message = {
        role: "ai",
        content: reply,
        id: `ai-${Date.now()}`
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error: unknown) {
      console.error(error);
      const message = error instanceof Error ? error.message : String(error);

      const errorMessage: Message = {
        role: "ai",
        content: message || "Sorry, I'm having trouble connecting right now. Please try again!",
        id: `error-${Date.now()}`
      };

      setMessages(prev => [...prev, errorMessage]);

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-110 transition-transform duration-300 animate-pulse-glow relative"
      >
        <i className="fas fa-robot text-xl"></i>
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400"></span>
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden glass-panel backdrop-blur-xl transform origin-bottom-right transition-all duration-300 animate-in">
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                <i className="fas fa-sparkles text-white text-xs"></i>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Ask Adhil's AI</h3>
                <p className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className="w-6 h-6 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-xs mt-1">
                  {msg.role === 'ai' ? '🤖' : '👤'}
                </div>
                <div
                  className={`p-3 max-w-[85%] prose prose-invert prose-sm ${msg.role === 'ai'
                    ? 'bg-white/5 border border-white/5 text-gray-300 rounded-r-xl rounded-bl-xl'
                    : 'bg-primary text-white rounded-l-xl rounded-br-xl'
                    }`}
                  dangerouslySetInnerHTML={{ __html: marked.parse(msg.content) }}
                />
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-xs mt-1">🤖</div>
                <div className="bg-white/5 border border-white/5 p-3 rounded-r-xl rounded-bl-xl flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full typing-dot"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-white/10 bg-black/20">
            <form onSubmit={handleSubmit} className="relative flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Adhil..."
                className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:border-primary focus:outline-none transition-colors"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                <i className="fas fa-paper-plane text-xs"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
