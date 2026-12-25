import { API_ORIGIN } from '../lib/apiBase';
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { CulturalItem } from '../types/heritage';
import {
  Sparkles,
  Send,
  X,
  Bot,
  User,
  ExternalLink,
  RotateCcw,
  Compass,
  ShieldCheck,
  Check,
  Copy,
  ChevronRight,
  Database
} from 'lucide-react';

interface ChatSource {
  id: string;
  title: string;
  province: string;
  category: string;
  city_regency?: string;
  badge_color?: string;
  unesco_status?: string | null;
  image_url?: string;
  relevance_score?: number;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  sources?: ChatSource[];
  suggestedQuestions?: string[];
  modelUsed?: string;
  retrievalStrategy?: string;
  cacheHit?: boolean;
  latencyMs?: number;
  timestamp: string;
}

interface PusakaAiChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProvince?: string;
  items: CulturalItem[];
  onInspectItem?: (item: CulturalItem) => void;
  onOpenProvince?: (provinceName: string) => void;
}

const INITIAL_SUGGESTIONS = [
  "Apa senjata pusaka dari Jawa Barat dan filosofinya?",
  "Sebutkan warisan budaya Indonesia yang sudah diakui UNESCO",
  "Ceritakan sejarah, arsitektur, dan filosofi Candi Borobudur",
  "Jelaskan filosofi Tari Saman dari Aceh"
];

export const PusakaAiChatbotModal: React.FC<PusakaAiChatbotModalProps> = ({
  isOpen,
  onClose,
  currentProvince,
  items,
  onInspectItem,
  onOpenProvince
}) => {
  const { isDark } = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'knowledge'>('chat');
  const [ragStatus, setRagStatus] = useState<{ status: string; gemini_pool_size: number } | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch RAG status on mount
  useEffect(() => {
    if (isOpen) {
      fetch(`${API_ORIGIN}/api/v1/ai/chat/status`)
        .then(res => res.json())
        .then(data => setRagStatus(data))
        .catch(() => setRagStatus({ status: 'offline', gemini_pool_size: 0 }));
    }
  }, [isOpen]);

  // Welcome message when opened for the first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeText = currentProvince
        ? `Halo! Saya **PusakaAI**, asisten kecerdasan budaya berbasis **RAG (Retrieval-Augmented Generation)** dari Kementerian Kebudayaan RI.\n\nSaat ini Anda sedang menjelajahi **Provinsi ${currentProvince}**. Anda dapat menanyakan filosofi pusaka, ritual adat, seni tari, kuliner, maupun cagar budaya bersejarah di wilayah ini atau seluruh Nusantara.`
        : `Halo! Saya **PusakaAI**, asisten kecerdasan budaya berbasis **RAG (Retrieval-Augmented Generation)** dari Kementerian Kebudayaan RI.\n\nSistem saya terhubung langsung dengan **430+ arsip kebudayaan terverifikasi** di 38 provinsi serta diorama sejarah peradaban Indonesia. Apa yang ingin Anda ketahui hari ini?`;

      setMessages([
        {
          id: 'welcome',
          sender: 'assistant',
          text: welcomeText,
          suggestedQuestions: INITIAL_SUGGESTIONS,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [isOpen, currentProvince]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const historyPayload = messages.slice(-4).map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        text: m.text
      }));

      const res = await fetch(`${API_ORIGIN}/api/v1/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: historyPayload,
          current_province: currentProvince || null
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.answer,
        sources: data.sources || [],
        suggestedQuestions: data.suggested_questions || [],
        modelUsed: data.model,
        retrievalStrategy: data.retrieval_strategy,
        cacheHit: data.cache_hit,
        latencyMs: data.latency_ms,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error('RAG Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: `Mohon maaf, terjadi kendala koneksi ke peladen RAG. Namun Anda tetap dapat mengeksplorasi khazanah budaya terverifikasi langsung melalui peta interaktif.`,
        suggestedQuestions: INITIAL_SUGGESTIONS.slice(0, 2),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSourceClick = (source: ChatSource) => {
    // Try to find matching item in loaded cultural items
    const match = items.find(
      i =>
        i.id.toLowerCase() === source.id.toLowerCase() ||
        i.name.toLowerCase().includes(source.title.toLowerCase()) ||
        (i as any).title?.toLowerCase().includes(source.title.toLowerCase())
    );

    if (match && onInspectItem) {
      onInspectItem(match);
      onClose();
    } else if (onOpenProvince) {
      onOpenProvince(source.province);
      onClose();
    }
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleResetChat = () => {
    setMessages([]);
    setTimeout(() => {
      setMessages([
        {
          id: 'welcome-reset',
          sender: 'assistant',
          text: `Percakapan telah direset. Silakan ajukan pertanyaan baru seputar warisan budaya, sejarah, atau filosofi pusaka Nusantara.`,
          suggestedQuestions: INITIAL_SUGGESTIONS,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 50);
  };

  // Simple, high-performance Markdown renderer
  const renderMarkdown = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      const trimmed = line.trim();

      // Heading 3
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={i} className="text-base sm:text-lg font-serif font-bold text-amber-500 mt-3 mb-1.5 flex items-center gap-1.5">
            {trimmed.replace(/^###\s+/, '')}
          </h3>
        );
      }
      // Heading 2 or 1
      if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
        return (
          <h2 key={i} className="text-lg sm:text-xl font-serif font-black text-amber-400 mt-3 mb-2 pb-1 border-b border-amber-500/20">
            {trimmed.replace(/^#+\s+/, '')}
          </h2>
        );
      }
      // Blockquote
      if (trimmed.startsWith('> ')) {
        return (
          <blockquote key={i} className={`pl-3 my-1.5 border-l-2 italic text-xs leading-relaxed ${isDark ? 'border-amber-400/50 text-slate-300' : 'border-amber-600 text-stone-700'}`}>
            {trimmed.replace(/^>\s+/, '')}
          </blockquote>
        );
      }
      // Bullet list item
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const rawText = trimmed.replace(/^[-*]\s+/, '');
        return (
          <li key={i} className="ml-4 list-disc text-xs sm:text-[13px] leading-relaxed my-0.5">
            {parseInlineStyles(rawText)}
          </li>
        );
      }
      // Numbered list item
      if (/^\d+\.\s+/.test(trimmed)) {
        const rawText = trimmed.replace(/^\d+\.\s+/, '');
        return (
          <li key={i} className="ml-4 list-decimal text-xs sm:text-[13px] leading-relaxed my-0.5">
            {parseInlineStyles(rawText)}
          </li>
        );
      }
      // Empty line
      if (!trimmed) {
        return <div key={i} className="h-1.5" />;
      }
      // Normal paragraph
      return (
        <p key={i} className="text-xs sm:text-[13px] leading-relaxed my-1 font-sans">
          {parseInlineStyles(line)}
        </p>
      );
    });
  };

  // Helper for bold and italic inline markers
  const parseInlineStyles = (text: string) => {
    // Split by bold (**text**)
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const boldText = part.slice(2, -2);
        return (
          <strong key={index} className={isDark ? 'text-amber-300 font-bold' : 'text-amber-900 font-bold'}>
            {boldText}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={index} className="italic text-slate-300">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  if (!isOpen) return null;

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[2600] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-4xl h-[90vh] max-h-[850px] rounded-2xl border shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 ${
          isDark 
            ? 'bg-[#0B1320] border-amber-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.9)]' 
            : 'bg-[#FAF8F5] border-stone-300 shadow-2xl'
        }`}
      >
        {/* Top Header */}
        <div className={`px-4 sm:px-6 py-3.5 border-b flex items-center justify-between shrink-0 select-none ${
          isDark ? 'bg-[#070D18] border-white/10' : 'bg-white border-stone-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 p-0.5 shadow-md flex items-center justify-center">
                <div className={`w-full h-full rounded-[10px] flex items-center justify-center ${isDark ? 'bg-[#0B1320]' : 'bg-white'}`}>
                  <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                </div>
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-[#0B1320]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className={`font-serif font-black text-base sm:text-lg leading-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>
                  PusakaAI
                </h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold tracking-wider uppercase ${
                  isDark ? 'bg-amber-400/15 text-amber-300 border border-amber-400/30' : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  RAG Grounded
                </span>
                {currentProvince && (
                  <span className={`hidden sm:inline-flex text-[10px] px-2 py-0.5 rounded-full font-sans font-medium ${
                    isDark ? 'bg-sky-500/15 text-sky-300 border border-sky-400/30' : 'bg-sky-100 text-sky-800 border border-sky-300'
                  }`}>
                    📍 {currentProvince}
                  </span>
                )}
              </div>
              <p className={`text-[11px] font-sans ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
                Asisten Cerdas Budaya & Pelestarian Warisan Kemendikbudristek RI
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleResetChat}
              title="Reset Percakapan"
              className={`p-2 rounded-lg text-xs transition-colors flex items-center gap-1.5 ${
                isDark ? 'text-slate-400 hover:text-white hover:bg-white/10' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline text-[11px] font-sans">Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDark ? 'text-slate-400 hover:text-white hover:bg-white/10' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Telemetry Bar */}
        <div className={`px-4 sm:px-6 py-1.5 border-b text-[11px] flex items-center justify-between font-mono select-none ${
          isDark ? 'bg-[#060B14] border-white/5 text-slate-400' : 'bg-stone-100 border-stone-200 text-stone-600'
        }`}>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Koneksi RAG:</span>
            <span className="font-semibold text-emerald-500">
              {ragStatus?.gemini_pool_size ? `Gemini Pool (${ragStatus.gemini_pool_size} Keys Auto-Rotate)` : 'Aktif'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">Basis Data: 430+ Rekaman</span>
            <span className="text-amber-500 font-semibold">Gemini 2.5 Flash</span>
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className={`flex-1 overflow-y-auto custom-scrollbar p-3 sm:p-6 space-y-4 ${
          isDark ? 'bg-[#0B1320]' : 'bg-[#FAF8F5]'
        }`}>
          {messages.map((msg, index) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[92%] sm:max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center shadow-md select-none ${
                  isUser 
                    ? 'bg-gradient-to-tr from-amber-500 to-amber-600 text-white' 
                    : isDark ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40' : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <div className={`p-3.5 sm:p-4 rounded-2xl shadow-sm text-left relative group ${
                    isUser
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-medium rounded-tr-none'
                      : isDark
                        ? 'bg-[#111C2E] border border-white/10 text-slate-100 rounded-tl-none'
                        : 'bg-white border border-stone-200 text-stone-900 rounded-tl-none'
                  }`}>
                    {/* Rendered text content */}
                    <div className="prose prose-sm max-w-none">
                      {isUser ? (
                        <p className="text-xs sm:text-[13px] leading-relaxed font-sans">{msg.text}</p>
                      ) : (
                        renderMarkdown(msg.text)
                      )}
                    </div>

                    {/* Copy button for assistant */}
                    {!isUser && (
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.text, index)}
                        className={`absolute top-2 right-2 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity text-xs ${
                          isDark ? 'bg-white/10 hover:bg-white/20 text-slate-300' : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                        }`}
                        title="Salin Jawaban"
                      >
                        {copiedIndex === index ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>

                  {/* Sources Grounding Cards */}
                  {!isUser && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-1 flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono tracking-wide uppercase select-none font-bold text-amber-400">
                        <Database className="w-3.5 h-3.5" />
                        <span>Konteks Data Terverifikasi:</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {msg.sources.map((src) => (
                          <div
                            key={src.id}
                            onClick={() => handleSourceClick(src)}
                            className={`p-2.5 rounded-xl border flex items-center justify-between gap-2.5 transition-all cursor-pointer group hover:scale-[1.02] ${
                              isDark
                                ? 'bg-[#070D18] border-white/10 hover:border-amber-400/50 hover:bg-[#0E1A2C]'
                                : 'bg-white border-stone-200 hover:border-amber-500 hover:bg-amber-50/50 shadow-sm'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold text-white shadow-sm"
                                style={{ backgroundColor: src.badge_color || '#D97706' }}
                              >
                                🏛️
                              </div>
                              <div className="min-w-0">
                                <div className={`text-xs font-serif font-bold truncate ${isDark ? 'text-white' : 'text-stone-900'}`}>
                                  {src.title}
                                </div>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                  <span className={`text-[10px] font-sans truncate ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
                                    📍 {src.province}
                                  </span>
                                  {typeof src.relevance_score === 'number' && (
                                    <span className={`text-[9px] font-mono px-1 rounded ${
                                      isDark ? 'bg-amber-400/15 text-amber-300' : 'bg-amber-100 text-amber-800 font-semibold'
                                    }`}>
                                      Skor: {src.relevance_score}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="shrink-0 flex items-center gap-1 text-[11px] font-sans font-semibold text-amber-400 group-hover:translate-x-0.5 transition-transform">
                              <span>Detail</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Suggested Follow-up Question Chips */}
                  {!isUser && msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.suggestedQuestions.map((q, qIdx) => (
                        <button
                          key={qIdx}
                          type="button"
                          onClick={() => handleSend(q)}
                          className={`text-left text-[11px] px-3 py-1.5 rounded-full border transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                            isDark
                              ? 'bg-amber-500/10 border-amber-400/30 text-amber-200 hover:bg-amber-500/20 hover:border-amber-400'
                              : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100 hover:border-amber-400'
                          }`}
                        >
                          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                          <span>{q}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Meta info & telemetry timestamp */}
                  <div className={`flex flex-wrap items-center gap-1.5 text-[10px] font-mono select-none px-1 ${
                    isUser ? 'justify-end text-amber-500' : 'text-slate-500'
                  }`}>
                    <span>{msg.timestamp}</span>
                    {msg.modelUsed && <span>• {msg.modelUsed}</span>}
                    {msg.cacheHit && (
                      <span className="px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/30">
                        ⚡ Cache Instant (0.03ms)
                      </span>
                    )}
                    {!msg.cacheHit && msg.latencyMs && (
                      <span>• {(msg.latencyMs / 1000).toFixed(1)}s</span>
                    )}
                    {msg.retrievalStrategy && (
                      <span className="hidden sm:inline-block text-[9.5px] opacity-75">
                        • {msg.retrievalStrategy.split('+')[0].trim()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Thinking / Loading indicator */}
          {isLoading && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center shadow-md ${
                isDark ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40' : 'bg-amber-100 text-amber-800'
              }`}>
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <div className={`p-4 rounded-2xl rounded-tl-none border shadow-sm flex items-center gap-3 ${
                isDark ? 'bg-[#111C2E] border-white/10 text-slate-200' : 'bg-white border-stone-200 text-stone-800'
              }`}>
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse delay-75" />
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse delay-150" />
                </div>
                <span className="text-xs font-sans italic text-amber-400">
                  PusakaAI sedang menelusuri 430+ arsip kebudayaan & mensintesis dengan Gemini...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Topic Chips (Above Input) */}
        <div className={`px-4 sm:px-6 py-2 border-t flex items-center gap-2 overflow-x-auto scrollbar-none select-none ${
          isDark ? 'bg-[#070D18] border-white/10' : 'bg-stone-50 border-stone-200'
        }`}>
          <span className={`text-[11px] font-mono font-bold shrink-0 uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
            Topik:
          </span>
          {[
            { label: '🗡️ Senjata Pusaka', query: 'Jelaskan aneka senjata pusaka nusantara, filosofi dan nilai kearifannya' },
            { label: '🏛️ Cagar Arsitektur', query: 'Ceritakan arsitektur vernakular rumah adat di berbagai pulau Indonesia' },
            { label: '🎭 Tari & Teater', query: 'Apa saja seni pertunjukan tradisional Indonesia yang diakui dunia?' },
            { label: '⭐ Warisan UNESCO', query: 'Sebutkan seluruh warisan budaya Indonesia yang diakui UNESCO' }
          ].map((tp, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(tp.query)}
              className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-sans transition-colors cursor-pointer border ${
                isDark 
                  ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white' 
                  : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              {tp.label}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className={`p-3 sm:p-4 border-t flex items-center gap-2 shrink-0 ${
            isDark ? 'bg-[#0A1120] border-white/10' : 'bg-white border-stone-200'
          }`}
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={
              currentProvince 
                ? `Tanyakan warisan budaya seputar Provinsi ${currentProvince}...` 
                : 'Tanyakan filosofi pusaka, tradisi adat, atau cagar budaya nusantara...'
            }
            disabled={isLoading}
            className={`flex-1 px-4 py-3 rounded-xl border text-xs sm:text-sm font-sans focus:outline-none transition-all ${
              isDark
                ? 'bg-[#111C2E] border-white/15 text-white placeholder-slate-400 focus:border-amber-400 focus:ring-1 focus:ring-amber-400'
                : 'bg-[#FAF8F5] border-stone-300 text-stone-900 placeholder-stone-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />

          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-stone-950 font-bold text-xs sm:text-sm shadow-md flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Kirim</span>
          </button>
        </form>
      </div>
    </div>
  );
};
