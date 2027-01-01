import { useState, useMemo } from 'react';
import { Search, List, Terminal, Copy } from 'lucide-react';
import type { ToolCategory } from '../../data/tools';
import { TOOLS, TOOL_CATEGORY_LABELS, countToolsByCategory, TOTAL_TOOLS } from '../../data/tools';

interface ToolCatalogProps {
  onCopyCommand?: (command: string) => void;
}

const ALL_CATEGORIES: ToolCategory[] = [
  'desarrollo',
  'frontend',
  'backend',
  'base-de-datos',
  'devops',
  'testing',
  'seguridad',
  'documentacion',
  'ia',
  'utilidades',
];

export function ToolCatalog({ onCopyCommand }: ToolCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'todos'>('todos');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categoryCounts = useMemo(() => countToolsByCategory(), []);

  const filtered = useMemo(() => {
    return TOOLS.filter((t) => {
      const matchCategory =
        selectedCategory === 'todos' || t.category === selectedCategory;
      const matchSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, search]);

  const handleCopy = (id: string, command: string | undefined) => {
    if (!command) return;
    navigator.clipboard.writeText(command);
    onCopyCommand?.(command);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="flex h-full flex-col bg-[var(--nova-bg)]">
      <div className="border-b border-editorial-border bg-editorial-panel/80 backdrop-blur p-4 z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="nova-serif text-xl font-semibold flex items-center gap-2">
              <List size={20} strokeWidth={2} /> Catálogo de Herramientas
            </h2>
            <p className="nova-mono text-[11px] text-editorial-secondary">
              {TOTAL_TOOLS} herramientas en 10 categorías · copia comandos con un clic
            </p>
          </div>
          <div className="flex gap-2 flex-wrap w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search size={14} strokeWidth={2} className="absolute left-3 top-1/2 -translate-y-1/2 text-editorial-secondary" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar herramienta…"
                className="nova-input w-full text-xs pl-9 pr-3 py-2"
              />
            </div>
            {ALL_CATEGORIES.map((cat) => {
              const count = categoryCounts[cat] ?? 0;
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`nova-btn text-xs px-2 py-1.5 transition ${
                    active
                      ? 'bg-editorial-accent text-[#141413] font-semibold'
                      : 'text-editorial-secondary hover:bg-[rgba(217,119,87,0.08)] border border-transparent hover:border-editorial-border'
                  }`}
                >
                  {TOOL_CATEGORY_LABELS[cat]} <span className="nova-badge ml-1">{count}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedCategory('todos')}
              className={`nova-btn text-xs px-2 py-1.5 transition ${
                selectedCategory === 'todos'
                  ? 'bg-editorial-accent text-[#141413] font-semibold'
                  : 'text-editorial-secondary hover:bg-[rgba(217,119,87,0.08)] border border-transparent hover:border-editorial-border'
              }`}
            >
              Todos <span className="nova-badge ml-1">{TOTAL_TOOLS}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {ALL_CATEGORIES.map((cat) => {
            const catTools = filtered.filter((t) => t.category === cat);
            if (catTools.length === 0) return null;
            return (
              <section key={cat} className="space-y-3">
                <div className="flex items-center gap-2 border-b border-editorial-border pb-2">
                  <Terminal size={16} strokeWidth={2} />
                  <span className="nova-serif text-lg font-semibold">{TOOL_CATEGORY_LABELS[cat]}</span>
                  <span className="ml-auto nova-badge">{catTools.length}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {catTools.map((tool) => (
                    <div
                      key={tool.id}
                      className="nova-panel p-4 rounded-lg border border-editorial-border hover:border-editorial-accent transition cursor-pointer group"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="nova-sans text-sm font-semibold text-editorial-text group-hover:text-editorial-accent">
                          {tool.name}
                        </h3>
                        <span
                          className={`nova-badge text-[10px] ${
                            tool.free ? 'nova-badge-ok' : 'nova-badge-warn'
                          }`}
                        >
                          {tool.free ? 'Gratis' : 'De pago'}
                        </span>
                      </div>
                      <p className="nova-mono text-xs text-editorial-secondary mb-3 line-clamp-2">
                        {tool.description}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {tool.tags.map((tag) => (
                          <span
                            key={tag}
                            className="nova-mono text-[10px] text-editorial-secondary border border-editorial-border px-2 py-0.5 rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      {tool.command && (
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="nova-mono text-[10px] text-editorial-secondary">Comando</span>
                            {copiedId === tool.id ? (
                              <span className="nova-mono text-[10px] text-[#7FC98A]">✔ Copiado</span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleCopy(tool.id, tool.command)}
                                className="nova-btn secondary text-[10px] px-2 py-1"
                              >
                                <Copy size={12} strokeWidth={2} /> Copiar
                              </button>
                            )}
                          </div>
                          <div className="bg-[#0A0A08] border border-editorial-border rounded p-2 overflow-x-auto">
                            <span className="nova-mono text-[10px] text-[#7FC98A] break-all">
                              {tool.command}
                            </span>
                          </div>
                        </div>
                      )}
                      {tool.install && (
                        <div className="text-[10px] text-editorial-secondary">
                          Instalación: {tool.install}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
