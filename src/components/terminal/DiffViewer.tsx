import type { FileChange } from '../../engine/types';

export interface DiffViewerProps {
  changes: FileChange[];
}

export function DiffViewer({ changes }: DiffViewerProps) {
  if (changes.length === 0) {
    return (
      <div className="nova-mono text-xs text-editorial-secondary text-center py-6">
        Sin cambios de archivo todavía.
      </div>
    );
  }
  return (
    <div className="nova-mono text-xs space-y-1">
      {changes.map((change) => (
        <div key={change.path} className="mb-3">
          <div className="nova-mono text-[10px] text-editorial-secondary mb-1 border-b border-editorial-border pb-1">
            {change.path}
          </div>
          <div className="bg-[#0A0A08] border border-editorial-border rounded p-2 overflow-x-auto">
            {change.diff.map((c, i) => (
              <div
                key={i}
                className="flex items-start gap-2 px-1"
                style={{
                  backgroundColor:
                    c.type === 'add'
                      ? 'rgba(127,201,138,0.10)'
                      : c.type === 'remove'
                        ? 'rgba(217,119,87,0.10)'
                        : 'transparent',
                }}
              >
                <span
                  className={`w-4 text-center select-none ${
                    c.type === 'add'
                      ? 'text-[#7FC98A]'
                      : c.type === 'remove'
                        ? 'text-[#D97757]'
                        : 'text-[#9C9A92]'
                  }`}
                >
                  {c.type === 'add' ? '+' : c.type === 'remove' ? '-' : ' '}
                </span>
                <span className={c.type === 'context' ? 'text-editorial-text' : 'font-semibold'}>
                  {escapeHtml(c.line)}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
