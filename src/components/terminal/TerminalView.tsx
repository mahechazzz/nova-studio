import { useState } from 'react';
import { Maximize, Play } from 'lucide-react';
import { AgentEngine } from '../../engine/AgentEngine';
import type { ModelProvider } from '../../engine/AgentEngine';
import { StatusBar } from './StatusBar';
import { ReasoningBox } from './ReasoningBox';
import { TraceLog } from './TraceLog';
import { DiffViewer } from './DiffViewer';

export interface TerminalViewProps {
  engine: AgentEngine;
  provider: ModelProvider | null;
}

export function TerminalView({ engine, provider }: TerminalViewProps) {
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(true);
  const engineRef = { current: engine } as { current: AgentEngine };

  const runDemo = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');

    try {
      await engineRef.current.run(text, provider, (m) => {
        console.log('Nova:', m.content);
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-full flex-col bg-[var(--nova-bg)]">
      <StatusBar state={engine.state} />
      <div className="flex-1 overflow-hidden flex">
        <aside className="w-[340px] border-r border-editorial-border bg-editorial-panel flex flex-col">
          <div className="p-4 border-b border-editorial-border">
            <h2 className="nova-serif text-lg font-semibold">Registro de herramientas</h2>
            <p className="nova-mono text-[10px] text-editorial-secondary">
              web_fetch · github_push · file_edit · deploy_pages · build_app
            </p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {engine.state.traces.length > 0 ? (
              <TraceLog traces={engine.state.traces} />
            ) : (
              <div className="nova-mono text-xs text-editorial-secondary text-center py-10">
                Ejecuta una tarea para ver el paso a paso de cada herramienta.
              </div>
            )}
          </div>
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          <ReasoningBox status={engine.state.status} currentStep={engine.state.currentStep} open={open} onToggle={() => setOpen(!open)} />
          <div className="flex-1 overflow-y-auto p-6">
            <h2 className="nova-serif text-xl font-semibold mb-4">Cambios en el código</h2>
            <DiffViewer changes={engine.state.filesChanged} />
          </div>
          <div className="border-t border-editorial-border bg-editorial-panel/90 backdrop-blur p-4">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Dime qué quieres que haga Nova…"
                className="flex-1 nova-input py-2.5"
                onKeyDown={(e) => e.key === 'Enter' && runDemo()}
              />
              <button type="button" onClick={runDemo} disabled={!input.trim()} className="nova-btn text-xs">
                <Play size={14} strokeWidth={2} /> Ejecutar
              </button>
              <button type="button" className="nova-btn secondary text-xs" title="Maximizar panel">
                <Maximize size={14} strokeWidth={2} />
              </button>
            </div>
            <p className="nova-mono text-[10px] text-editorial-secondary mt-3">
              Máquina: INTAKE → PLAN → EXECUTE → VERIFY → REPORT
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
