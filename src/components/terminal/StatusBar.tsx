import { CheckCircle2, AlertCircle, Wifi } from 'lucide-react';
import type { AgentState, AgentStatus } from '../../engine/types';

const STATE_LABEL: Record<AgentStatus, string> = {
  idle: 'INACTIVO',
  intake: 'INTAKE',
  plan: 'PLAN',
  execute: 'EXECUTE',
  verify: 'VERIFY',
  report: 'REPORT',
};

const STATE_COLOR: Record<AgentStatus, string> = {
  idle: '#9C9A92',
  intake: '#D97757',
  plan: '#D97757',
  execute: '#7FC98A',
  verify: '#D97757',
  report: '#E8B970',
};

export interface StatusBarProps {
  state: AgentState;
}

export function StatusBar({ state }: StatusBarProps) {
  return (
    <div className="border-t border-editorial-border bg-editorial-panel/95 backdrop-blur px-4 py-2 flex items-center justify-between gap-3 text-xs z-20">
      <div className="flex items-center gap-3">
        <span className={`nova-mono font-semibold ${STATE_COLOR[state.status]}`}>
          {STATE_LABEL[state.status]}
        </span>
        {state.currentStep && (
          <span className="nova-mono text-editorial-secondary">{state.currentStep}</span>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="nova-mono text-editorial-secondary">Contexto</span>
          <div className="w-16 h-2 bg-[#262624] rounded overflow-hidden">
            <div className="h-full bg-editorial-accent" style={{ width: `${state.contextUsed}%` }} />
          </div>
          <span className="nova-mono text-editorial-text">{state.contextUsed}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          {state.repoConnected ? (
            <>
              <CheckCircle2 size={12} strokeWidth={2} className="text-[#7FC98A]" />
              <span className="nova-mono text-[#7FC98A]">Repo conectado</span>
            </>
          ) : (
            <>
              <AlertCircle size={12} strokeWidth={2} className="text-[#D97757]" />
              <span className="nova-mono text-editorial-secondary">Sin repositorio</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <Wifi size={12} strokeWidth={2} />
          <span className="nova-mono text-editorial-secondary">NIM · Groq · Gemini · OpenRouter</span>
        </div>
      </div>
    </div>
  );
}
