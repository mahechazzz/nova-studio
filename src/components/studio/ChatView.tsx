import { useState, useRef, useEffect } from 'react';
import { Send, StopCircle, Paperclip, RotateCcw } from 'lucide-react';
import { AgentEngine } from '../../engine/AgentEngine';
import type { ModelProvider } from '../../engine/AgentEngine';
import type { Message } from '../../engine/types';
import { Message as MessageBubble } from './Message';
import { ArtifactsPanel } from './ArtifactsPanel';
import type { Artifact } from './ArtifactsPanel';

export interface ChatViewProps {
  engine: AgentEngine;
  provider: ModelProvider | null;
}

export function ChatView({ engine, provider }: ChatViewProps) {
  const [messages, setMessages] = useState<Array<Message & { streaming?: boolean }>>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [artifact, setArtifact] = useState<Artifact | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streaming]);

  const engineRef = useRef(engine);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || streaming) return;

    const userMessage: Message & { streaming?: boolean } = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      role: 'user',
      content: text,
      createdAt: Date.now(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setStreaming(true);

    let accumulated = '';
    const assistantId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);

    engineRef.current.onDelta = (delta) => {
      accumulated += delta;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: accumulated, streaming: true } : m
        )
      );
    };

    engineRef.current.onComplete = (msg) => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...msg, streaming: false } : m
        )
      );
      setStreaming(false);
      detectArtifact(msg.content);
    };

    try {
      await engineRef.current.run(text, provider, (m) => {
        setMessages((prev) => [...prev, { ...m, streaming: false }]);
        detectArtifact(m.content);
      });
      if (!streaming) setStreaming(false);
    } catch (err) {
      setStreaming(false);
    }
  };

  const handleStop = () => {
    engineRef.current.stop();
    setStreaming(false);
  };

  const detectArtifact = (content: string) => {
    const match = content.match(/```(?:html)?\n([\s\S]*?)```/);
    if (match) {
      setArtifact({
        id: 'artifact-' + Date.now(),
        title: 'Vista previa',
        code: match[1].trim(),
        type: 'html',
        createdAt: Date.now(),
      });
    }
  };

  return (
    <div className="flex h-full w-full flex-col">
      <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-[var(--nova-bg)]">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-12 h-12 rounded-full bg-editorial-panel border border-editorial-border flex items-center justify-center mb-3">
                <RotateCcw size={20} strokeWidth={2} />
              </div>
              <p className="nova-serif text-xl text-editorial-text">Nova está lista. Escríbeme algo.</p>
              <p className="nova-mono text-xs text-editorial-secondary mt-1">
                Intenta: “Crea una página de presentación con estilo editorial”
              </p>
            </div>
          )}
          <div className="space-y-3">
            {messages.map((m) => (
              <MessageBubble
                key={m.id}
                message={m}
                streaming={m.streaming}
                onCopy={(text) => {
                  navigator.clipboard.writeText(text);
                }}
                onPreview={(code) => {
                  setArtifact({
                    id: 'artifact-' + Date.now(),
                    title: 'Vista previa',
                    code,
                    type: 'html',
                    createdAt: Date.now(),
                  });
                }}
              />
            ))}
          </div>
          <div ref={messagesEndRef} />
        </div>
      </main>

      <div className="border-t border-editorial-border bg-[var(--nova-panel)] p-4">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSend} className="flex gap-3">
            <button
              type="button"
              className="nova-btn secondary icon"
              title="Adjuntar archivo (imagen, PDF, código, ZIP)"
            >
              <Paperclip size={16} strokeWidth={2} />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe un mensaje…"
              className="flex-1 nova-input resize-none py-2.5 min-h-[44px] max-h-[120px] leading-relaxed"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e as unknown as React.FormEvent);
                }
              }}
            />
            <button
              type="button"
              onClick={streaming ? handleStop : undefined}
              disabled={!input.trim()}
              className={`nova-btn ${streaming ? 'bg-red-900/60 text-[#F5F4EF]' : !input.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {streaming ? (
                <>
                  <StopCircle size={18} strokeWidth={2} /> Detener
                </>
              ) : (
                <Send size={18} strokeWidth={2} />
              )}
            </button>
          </form>
          {streaming && (
            <p className="nova-mono text-[10px] text-editorial-secondary mt-2">
              Generando… pulsa “Detener” para parar en cualquier momento.
            </p>
          )}
        </div>
      </div>

      {artifact && (
        <ArtifactsPanel
          artifact={artifact}
          onClose={() => setArtifact(null)}
          onPublish={async () => {}}
          onBuild={async () => {}}
        />
      )}
    </div>
  );
}
