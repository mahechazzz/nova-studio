import { useState } from 'react';
import { MessageSquare, Folder, Play, Settings as SettingsIcon } from 'lucide-react';

type Mode = 'studio' | 'terminal';

export interface SidebarProps {
  mode: Mode;
  setMode: (m: Mode) => void;
}

export function Sidebar({ mode, setMode }: SidebarProps) {
  const [open] = useState(false);

  return (
    <aside
      className={`fixed top-14 bottom-0 left-0 border-r border-editorial-border bg-editorial-panel z-30 transition-transform duration-300 transform ${
        open ? 'translate-x-0' : '-translate-x-full'
      } sm:translate-x-0 sm:relative sm:transform-none sm:w-64 sm:border-r sm:z-0`}
    >
      <div className="flex h-full flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="space-y-2">
            <p className="nova-mono text-[10px] text-editorial-secondary uppercase tracking-wider">Conversaciones</p>
            <div className="space-y-1">
              {[1, 2, 3].map((i) => (
                <button
                  key={i}
                  type="button"
                  className="nova-btn secondary w-full text-left justify-between px-3 py-2 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <MessageSquare size={16} strokeWidth={2} />
                    <span>Conversación {i}</span>
                  </div>
                  <span className="nova-mono text-[10px]">10:12</span>
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="nova-mono text-[10px] text-editorial-secondary uppercase tracking-wider">Proyectos</p>
            <div className="space-y-1">
              <button
                type="button"
                className="nova-btn secondary w-full text-left justify-between px-3 py-2 text-sm"
              >
                <div className="flex items-center gap-2">
                  <Folder size={16} strokeWidth={2} />
                  <span>nova-web</span>
                </div>
                <Play size={14} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-editorial-border p-3 space-y-2">
          <p className="nova-mono text-[10px] text-editorial-secondary uppercase tracking-wider">Modo de trabajo</p>
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setMode('studio')}
              className={`nova-btn text-sm py-2 ${
                mode === 'studio' ? 'bg-editorial-accent text-[#141413] font-semibold' : 'text-editorial-text hover:bg-[rgba(217,119,87,0.08)]'
              }`}
            >
              <MessageSquare size={14} strokeWidth={2} /> Estudio
            </button>
            <button
              type="button"
              onClick={() => setMode('terminal')}
              className={`nova-btn text-sm py-2 ${
                mode === 'terminal' ? 'bg-editorial-accent text-[#141413] font-semibold' : 'text-editorial-text hover:bg-[rgba(217,119,87,0.08)]'
              }`}
            >
              <CodeIcon size={14} strokeWidth={2} /> Code
            </button>
          </div>
          <button
            type="button"
            className="nova-btn secondary w-full text-xs"
            onClick={() => {}}
          >
            <SettingsIcon size={14} strokeWidth={2} /> Catálogo de herramientas
          </button>
        </div>
      </div>
    </aside>
  );
}

function CodeIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size || 16}
      height={props.size || 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={props.strokeWidth || 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
