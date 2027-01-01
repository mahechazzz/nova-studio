import type { TraceEntry } from '../../engine/types';

export interface TraceLogProps {
  traces: TraceEntry[];
}

export function TraceLog({ traces }: TraceLogProps) {
  if (traces.length === 0) {
    return (
      <div className="nova-mono text-xs text-editorial-secondary text-center py-6">
        Ejecuta una tarea para ver el registro de herramientas.
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {traces.slice().reverse().map((trace) => (
        <div key={trace.id} className="nova-panel p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <span className="nova-mono text-[10px] font-semibold">
              {trace.status === 'ok' ? '✔' : trace.status === 'error' ? '✖' : '⟳'}
            </span>
            <span className="nova-mono text-[11px] text-editorial-text">{trace.tool}</span>
            <span className="ml-auto nova-mono text-[10px] text-editorial-secondary">
              {trace.finishedAt && trace.startedAt ? `${trace.finishedAt - trace.startedAt} ms` : ''}
            </span>
          </div>
          {trace.output != null && (
            <div className="nova-mono text-[10px] text-editorial-text break-all">
              {JSON.stringify(trace.output, null, 2).slice(0, 300)}
            </div>
          )}
          {trace.error && (
            <div className="nova-mono text-[10px] text-[#D97757] mt-1">{trace.error}</div>
          )}
        </div>
      ))}
    </div>
  );
}
