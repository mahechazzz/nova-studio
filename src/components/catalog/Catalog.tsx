import { useState } from 'react';
import { FileText, Terminal, RotateCcw } from 'lucide-react';
import { PromptCatalog } from './PromptCatalog';
import { ToolCatalog } from './ToolCatalog';

type CatalogTab = 'prompts' | 'tools';

export function Catalog() {
  const [tab, setTab] = useState<CatalogTab>('prompts');

  return (
    <div className="flex h-full flex-col bg-[var(--nova-bg)]">
      <div className="border-b border-editorial-border bg-editorial-panel/80 backdrop-blur p-4 z-10">
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="nova-serif text-xl font-semibold flex items-center gap-2">
              <RotateCcw size={20} strokeWidth={2} /> Catálogo de Producción
            </h2>
            <p className="nova-mono text-[11px] text-editorial-secondary">
              58 prompts · 250 herramientas · formularios dinámicos
            </p>
          </div>
          <div className="flex border border-editorial-border rounded-lg bg-[var(--nova-panel)]">
            <button
              type="button"
              onClick={() => setTab('prompts')}
              className={`px-4 py-2 text-xs font-semibold transition ${
                tab === 'prompts'
                  ? 'bg-editorial-accent text-[#141413]'
                  : 'text-editorial-secondary hover:text-editorial-text'
              }`}
            >
              <FileText size={14} strokeWidth={2} className="mr-1.5" /> Prompts
            </button>
            <button
              type="button"
              onClick={() => setTab('tools')}
              className={`px-4 py-2 text-xs font-semibold transition ${
                tab === 'tools'
                  ? 'bg-editorial-accent text-[#141413]'
                  : 'text-editorial-secondary hover:text-editorial-text'
              }`}
            >
              <Terminal size={14} strokeWidth={2} className="mr-1.5" /> Herramientas
            </button>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        {tab === 'prompts' ? <PromptCatalog /> : <ToolCatalog />}
      </div>
    </div>
  );
}
