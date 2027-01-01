import { useState, useMemo } from 'react';
import { FileText, Scroll, List, Menu, Clipboard } from 'lucide-react';
import type { PromptCategory } from '../../data/prompts';
import { PRODUCTION_PROMPTS, PROMPT_CATEGORY_LABELS, countPromptsByCategory } from '../../data/prompts';

interface PromptCatalogProps {
  onCopyPrompt?: (filledPrompt: string) => void;
}

const ALL_CATEGORIES: PromptCategory[] = [
  'arquitectura',
  'herramientas',
  'memoria',
  'evaluacion',
  'guardrails',
  'costos',
  'despliegue',
  'multiagente',
];

export function PromptCatalog({ onCopyPrompt }: PromptCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | 'todos'>('todos');
  const [openPromptId, setOpenPromptId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  const categoryCounts = useMemo(() => countPromptsByCategory(), []);

  const filtered = PRODUCTION_PROMPTS.filter(
    (p) => selectedCategory === 'todos' || p.category === selectedCategory
  );

  const openPrompt = openPromptId ? PRODUCTION_PROMPTS.find((p) => p.id === openPromptId) : null;

  const handleFill = (fieldName: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
  };

  const fillTemplate = (): string => {
    if (!openPrompt) return '';
    let result = openPrompt.template;
    for (const [name, value] of Object.entries(formValues)) {
      result = result.replace(new RegExp(`{{${name}}}`, 'g'), value);
    }
    // Elimina placeholders sin rellenar
    result = result.replace(/\{\{[^}]+\}\}/g, '[rellenar]');
    return result;
  };

  const handleCopy = () => {
    const filled = fillTemplate();
    if (filled) {
      navigator.clipboard.writeText(filled);
      onCopyPrompt?.(filled);
    }
  };

  return (
    <div className="flex h-full flex-col bg-[var(--nova-bg)]">
      <div className="border-b border-editorial-border bg-editorial-panel/80 backdrop-blur p-4 z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="nova-serif text-xl font-semibold flex items-center gap-2">
              <Scroll size={20} strokeWidth={2} /> Catálogo de Prompts
            </h2>
            <p className="nova-mono text-[11px] text-editorial-secondary">
              {PRODUCTION_PROMPTS.length} prompts de producción · formularios dinámicos
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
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
                  {PROMPT_CATEGORY_LABELS[cat]} <span className="nova-badge ml-1">{count}</span>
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
              Todos <span className="nova-badge ml-1">{PRODUCTION_PROMPTS.length}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Lista de prompts */}
        <aside className="w-80 border-r border-editorial-border bg-editorial-panel flex flex-col overflow-hidden">
          <div className="p-4 border-b border-editorial-border">
            <div className="flex items-center gap-2">
              <List size={16} strokeWidth={2} />
              <span className="nova-sans text-xs font-semibold">Prompts</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setOpenPromptId(p.id);
                  setFormValues({});
                }}
                className={`nova-btn secondary w-full text-left px-3 py-2.5 text-sm transition flex items-center gap-2 ${
                  openPromptId === p.id
                    ? 'bg-editorial-accent text-[#141413] font-semibold'
                    : 'text-editorial-text hover:bg-[rgba(217,119,87,0.08)]'
                }`}
              >
                <FileText size={14} strokeWidth={2} />
                <span className="truncate">{p.title}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Detalle / formulario */}
        <div className="flex-1 overflow-hidden flex flex-col min-w-0">
          {!openPrompt ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
              <div className="w-16 h-16 rounded-full bg-editorial-panel border border-editorial-border flex items-center justify-center mb-4">
                <Menu size={24} strokeWidth={2} />
              </div>
              <p className="nova-serif text-lg text-editorial-text">Selecciona un prompt</p>
              <p className="nova-mono text-xs text-editorial-secondary mt-2">
                Elige una categoría y un prompt para ver su plantilla y rellenar los campos.
              </p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-2xl mx-auto space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="nova-badge">{PROMPT_CATEGORY_LABELS[openPrompt.category]}</span>
                    {openPrompt.tags.map((t) => (
                      <span key={t} className="nova-mono text-[10px] text-editorial-secondary border border-editorial-border px-2 py-0.5 rounded">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <h2 className="nova-serif text-2xl font-bold text-editorial-text">{openPrompt.title}</h2>
                  <p className="nova-mono text-xs text-editorial-secondary mt-2">{openPrompt.description}</p>
                </div>

                <div className="nova-panel p-5 rounded-xl border border-editorial-border">
                  <h3 className="nova-sans text-xs font-semibold text-editorial-secondary uppercase tracking-wider mb-4">
                    Rellena los campos
                  </h3>
                  <div className="space-y-4">
                    {openPrompt.fields.map((field) => {
                      const value = formValues[field.name] ?? '';
                      return (
                        <div key={field.name} className="space-y-1">
                          <label className="nova-mono text-[11px] font-semibold text-editorial-text block">
                            {field.label}{field.required ? ' *' : ''}
                          </label>
                          {field.type === 'textarea' ? (
                            <textarea
                              value={value}
                              onChange={(e) => handleFill(field.name, e.target.value)}
                              placeholder={field.placeholder}
                              rows={3}
                              className="nova-input w-full text-xs resize-none"
                            />
                          ) : field.type === 'select' ? (
                            <select
                              value={value}
                              onChange={(e) => handleFill(field.name, e.target.value)}
                              className="nova-input w-full text-xs"
                            >
                              <option value="">Selecciona una opción</option>
                              {field.options?.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : field.type === 'boolean' ? (
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={value === 'true'}
                                onChange={(e) => handleFill(field.name, e.target.checked ? 'true' : 'false')}
                                className="nova-input"
                              />
                              <span className="nova-mono text-xs text-editorial-text">
                                {field.placeholder ?? 'Activado'}
                              </span>
                            </label>
                          ) : (
                            <input
                              type="text"
                              value={value}
                              onChange={(e) => handleFill(field.name, e.target.value)}
                              placeholder={field.placeholder}
                              className="nova-input w-full text-xs"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="nova-panel p-5 rounded-xl border border-editorial-border bg-[#0A0A08]">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="nova-sans text-xs font-semibold text-editorial-secondary uppercase tracking-wider">
                      Plantilla rellenada
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="nova-btn secondary text-xs px-3"
                    >
                      <Clipboard size={14} strokeWidth={2} /> Copiar
                    </button>
                  </div>
                  <pre className="nova-mono text-xs text-editorial-text whitespace-pre-wrap break-all overflow-x-auto">
                    {fillTemplate()}
                  </pre>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenPromptId(null)}
                  className="nova-btn secondary text-xs w-fit"
                >
                  ← Volver a la lista
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
