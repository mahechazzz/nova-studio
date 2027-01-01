import type { AgentStatus } from '../../engine/types';

export interface ReasoningBoxProps {
  status: AgentStatus;
  currentStep?: string;
  open: boolean;
  onToggle: () => void;
}

const STEP_LABELS: Record<AgentStatus, string> = {
  idle: 'Inactivo',
  intake: 'Intake — leyendo el mensaje',
  plan: 'Plan — trazando los pasos',
  execute: 'Execute — ejecutando herramientas',
  verify: 'Verify — comprobando resultados',
  report: 'Report — redactando respuesta',
};

export function ReasoningBox({ status, currentStep, open, onToggle }: ReasoningBoxProps) {
  return (
    <div className="nova-panel rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 cursor-pointer border-b border-editorial-border" onClick={onToggle}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: STATUS_COLOR[status] }} />
          <span className="nova-sans text-xs font-semibold">{STEP_LABELS[status]}</span>
        </div>
        <span className="nova-mono text-[10px]">{open ? '▲' : '▼'}</span>
      </div>
      {open && (
        <div className="p-3">
          <p className="nova-mono text-xs text-editorial-secondary mb-1">Paso actual:</p>
          <p className="nova-mono text-xs text-editorial-text">{currentStep ?? '—'}</p>
        </div>
      )}
    </div>
  );
}

const STATUS_COLOR: Record<AgentStatus, string> = {
  idle: '#9C9A92',
  intake: '#D97757',
  plan: '#D97757',
  execute: '#7FC98A',
  verify: '#D97757',
  report: '#E8B970',
};
