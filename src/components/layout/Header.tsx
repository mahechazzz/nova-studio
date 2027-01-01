import { useState } from 'react';
import { Sun, Moon, Monitor, Code2, Settings, Menu, X, FileText } from 'lucide-react';
import { ModelPickBadge } from '../models/SmartRotator';

type Mode = 'studio' | 'terminal' | 'catalogo';

export interface HeaderProps {
  mode: Mode;
  setMode: (m: Mode) => void;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
  onSettings: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const MODE_LABEL: Record<Mode, { label: string; icon: React.ReactNode }> = {
  studio: { label: 'Estudio', icon: <Monitor size={16} strokeWidth={2} /> },
  terminal: { label: 'Code', icon: <Code2 size={16} strokeWidth={2} /> },
  catalogo: { label: 'Catálogo', icon: <FileText size={16} strokeWidth={2} /> },
};

export function Header({ setMode, theme, setTheme, onSettings, sidebarOpen, setSidebarOpen }: HeaderProps) {
  const [menuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-14 border-b border-editorial-border bg-editorial-panel/80 backdrop-blur-md z-40 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="nova-btn secondary icon hover:bg-transparent p-2 rounded-full"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
        </button>
        <div className="flex flex-col items-start">
          <h1 className="nova-serif text-xl font-bold tracking-tight leading-none">Nova</h1>
          <span className="nova-mono text-[10px] text-editorial-secondary uppercase tracking-wider">
            Estudio de IA · terminal de agente
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ModelPickBadge />

        <div className="h-5 w-px bg-editorial-border mx-2"></div>

        {Object.entries(MODE_LABEL).map(([key, { label, icon }]) => (
          <button
            key={key}
            type="button"
            className="nova-btn secondary icon"
            onClick={() => setMode(key as Mode)}
            aria-label={`Vista ${label}`}
          >
            {icon}
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}

        <button
          type="button"
          className="nova-btn secondary icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {theme === 'dark' ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        </button>

        <button type="button" className="nova-btn secondary icon" onClick={onSettings} aria-label="Ajustes">
          <Settings size={16} strokeWidth={2} />
        </button>
      </div>
    </header>
  );
}
