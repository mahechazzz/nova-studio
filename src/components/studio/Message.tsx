import { Copy, Play } from 'lucide-react';
import type { Message } from '../../engine/types';

export interface MessageProps {
  message: Message;
  streaming?: boolean;
  onCopy?: (text: string) => void;
  onPreview?: (code: string) => void;
}

export function Message({ message, streaming, onCopy, onPreview }: MessageProps) {
  const isUser = message.role === 'user';
  const htmlBlocks = extractHtmlBlocks(message.content);

  return (
    <div className={`flex flex-col gap-2 ${isUser ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-left-4 duration-300`}>
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-editorial-accent text-[#141413] ml-auto rounded-tr-none'
            : 'nova-panel text-editorial-text rounded-tl-none'
        }`}
      >
        <div className="prose prose-sm max-w-none text-inherit" dangerouslySetInnerHTML={{ __html: markdown(message.content) }} />
        {streaming && (
          <span className="nova-mono text-xs text-editorial-accent mt-1 block">⏳ Escribiendo… <span className="animate-typing">█</span></span>
        )}
      </div>

      {!isUser && htmlBlocks.length > 0 && (
        <div className="flex gap-2">
          {htmlBlocks.map((code, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onPreview?.(code)}
              className="nova-btn secondary text-xs px-3 py-1.5"
            >
              <Play size={12} strokeWidth={2} /> Previsualizar {i + 1}
            </button>
          ))}
          <button type="button" onClick={() => onCopy?.(message.content)} className="nova-btn secondary text-xs px-3 py-1.5">
            <Copy size={14} strokeWidth={2} />
          </button>
        </div>
      )}
    </div>
  );
}

function extractHtmlBlocks(content: string): string[] {
  const blocks: string[] = [];
  const regex = /```(?:html)?\n([\s\S]*?)```/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(content)) !== null) {
    blocks.push(match[1].trim());
  }
  return blocks;
}

function markdown(text: string): string {
  return text
    .replace(/```([\s\S]*?)```/g, '<pre class="nova-mono text-xs bg-[#2A2A27] border border-editorial-border p-3 rounded-lg my-2 overflow-x-auto"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="nova-mono text-xs bg-[#2A2A27] px-1 py-0.5 rounded">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br />');
}
