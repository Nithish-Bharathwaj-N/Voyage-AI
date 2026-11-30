'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { io, Socket } from 'socket.io-client';
import { Send, Sparkles, Compass, Wallet, ShieldCheck } from 'lucide-react';
import { AssistantLayout } from '@/components/ai/assistant/AssistantLayout';
import {
  UserBubble,
  AssistantBubble,
  StreamingBubble,
  TypingIndicator,
  CopilotIntelligenceCard,
} from '@/components/ai/assistant/AssistantChat';
import { assistantRepository } from '@/lib/ai/assistant/AssistantRepository';
import type { AssistantMessage } from '@/lib/ai/assistant/types';
import type { WorkflowState } from '@/lib/ai/workflows/types';

const STARTER_PROMPTS = [
  { label: 'Plan a 5-day Ladakh & Pangong itinerary with budget', icon: Compass },
  { label: 'Compare Hampi vs Udaipur for a 3-day cultural trip', icon: Sparkles },
  { label: 'Estimate INR budget for Spiti Valley in June', icon: Wallet },
  { label: 'Check Inner Line Permit & feasibility for Tawang & Meghalaya', icon: ShieldCheck },
];

export default function AssistantChatPage() {
  const pathname = usePathname();
  const router = useRouter();
  const sessionId = pathname?.split('/').pop() || '';

  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [streamingContent, setStreamingContent] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<WorkflowState>('IDLE');
  const [destinations, setDestinations] = useState<any[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    fetch('/data/destinations/destinations-index.json')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setDestinations(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!sessionId) return;

    const session = assistantRepository.getOrCreateSession(sessionId);
    setTimeout(() => {
      setMessages(session.memory.getAllMessages());
    }, 0);

    const socketBase = process.env.NEXT_PUBLIC_API_URL
      ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/v1\/?$/, '')
      : 'http://localhost:3001';
    const socket = io(`${socketBase}/ai`, { transports: ['websocket'] });
    socketRef.current = socket;

    socket.on('workflow_event', (data: { sessionId: string; state: WorkflowState }) => {
      if (data.sessionId === sessionId) setStatus(data.state);
    });

    socket.on('stream_token', (data: { sessionId: string; token: string }) => {
      if (data.sessionId === sessionId && data.token) {
        setStreamingContent((prev) => prev + data.token);
      }
    });

    socket.on('chat_completed', (data: { sessionId: string; response: string }) => {
      if (data.sessionId === sessionId) {
        const activeSession = assistantRepository.getSession(sessionId);
        if (activeSession) {
          const astMsg: AssistantMessage = {
            id: `msg_${Date.now()}`,
            type: 'Assistant',
            content: data.response,
            timestamp: new Date().toISOString(),
          };
          activeSession.memory.addMessage(astMsg);
          setMessages(activeSession.memory.getAllMessages());
          setStreamingContent('');
          setStatus('COMPLETED');
        }
      }
    });

    socket.on('workflow_error', (data: { sessionId: string; error: string }) => {
      if (data.sessionId === sessionId) {
        setStreamingContent('');
        setStatus('FAILED');
        console.error('Workflow error:', data.error);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [sessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent, status]);

  const matchedDestinations = useMemo(() => {
    if (!destinations.length || !messages.length) return [];
    const lastText = messages
      .slice(-3)
      .map((m) => m.content.toLowerCase())
      .join(' ');
    return destinations
      .filter((d) => lastText.includes(d.name.toLowerCase()) || lastText.includes(d.state.toLowerCase()))
      .slice(0, 3);
  }, [destinations, messages]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    if (status !== 'IDLE' && status !== 'COMPLETED' && status !== 'FAILED') return;

    setInputValue('');
    setStreamingContent('');

    const userMsg: AssistantMessage = {
      id: `tmp_${Date.now()}`,
      type: 'User',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);

    const session = assistantRepository.getSession(sessionId);
    if (session) session.memory.addMessage(userMsg);

    const payload = {
      sessionId,
      message: trimmed,
      context: {
        command: 'Unknown',
        messages: session?.memory.getAllMessages() || [],
        planModified: false,
      },
    };

    if (socketRef.current?.connected) {
      setStatus('VALIDATING');
      socketRef.current.emit('assistant_chat', payload);
    } else {
      // REST fallback if WebSocket is disconnected
      try {
        setStatus('EXECUTING_AI');
        const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';
        const res = await fetch(`${apiBase}/ai/assistant/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        const astMsg: AssistantMessage = {
          id: `msg_${Date.now()}`,
          type: 'Assistant',
          content: data.response || 'Unable to reach AI Copilot right now.',
          timestamp: new Date().toISOString(),
        };
        if (session) {
          session.memory.addMessage(astMsg);
          setMessages(session.memory.getAllMessages());
        } else {
          setMessages((prev) => [...prev, astMsg]);
        }
        setStatus('COMPLETED');
      } catch (err) {
        console.error(err);
        setStatus('FAILED');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendMessage(inputValue);
  };

  const isGenerating = !['IDLE', 'COMPLETED', 'FAILED'].includes(status);

  return (
    <AssistantLayout activeId={sessionId}>
      <div className="flex flex-col h-full bg-[#050B16]">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <div className="max-w-3xl mx-auto flex flex-col">
            {messages.length === 0 && (
              <div className="py-12 space-y-6 text-center">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-black text-white tracking-tight">
                    ROAMIQ Travel Copilot
                  </h2>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Ask for multi-day Indian itineraries, INR budget breakdowns, seasonal feasibility, or hidden gem recommendations.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left pt-2">
                  {STARTER_PROMPTS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => sendMessage(p.label)}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#0B172E] hover:bg-[#102242] border border-white/10 hover:border-cyan-400/35 text-xs font-medium text-slate-200 transition-all cursor-pointer"
                    >
                      <p.icon className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) =>
              msg.type === 'User' ? (
                <UserBubble key={msg.id} message={msg} />
              ) : (
                <AssistantBubble
                  key={msg.id}
                  message={msg}
                  onFollowUpClick={(text) => sendMessage(text)}
                />
              )
            )}

            {streamingContent && <StreamingBubble content={streamingContent} />}
            {isGenerating && !streamingContent && <TypingIndicator status={status} />}

            {!isGenerating && matchedDestinations.length > 0 && (
              <CopilotIntelligenceCard
                matchedDestinations={matchedDestinations}
                onSelectPrompt={(p) => sendMessage(p)}
                onOpenPlanner={(destName) =>
                  router.push(`/ai/planner?destination=${encodeURIComponent(destName)}`)
                }
              />
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#071124] border-t border-white/10 shrink-0">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                className="w-full bg-[#0D1A33] border border-white/15 rounded-2xl px-4 py-3.5 pr-12 focus:outline-hidden focus:border-cyan-400 text-sm text-white placeholder-slate-500 transition-colors"
                placeholder="Ask ROAMIQ Copilot to build an itinerary, estimate INR costs, or check permits..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isGenerating}
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isGenerating}
                className="absolute right-2 top-2 p-2.5 bg-cyan-500 text-[#050B16] rounded-xl hover:bg-cyan-400 disabled:opacity-40 disabled:hover:bg-cyan-500 transition cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex justify-center mt-2.5 text-[10px] text-slate-500 space-x-4">
              <span>Press Enter to send</span>
              <span>Connected to ROAMIQ AI Stream</span>
            </div>
          </div>
        </div>
      </div>
    </AssistantLayout>
  );
}
