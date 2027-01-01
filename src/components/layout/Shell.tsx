import { useState, useEffect } from 'react';
import { NovaBit } from '../mascot/NovaBit';
import type { NovaTheme } from '../../engine/types';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

type Mode = 'studio' | 'terminal' | 'catalogo';

export interface ShellProps {
  children: React.ReactNode;
  mode: Mode;
  setMode: (m: Mode) => void;
  theme: NovaTheme;
  setTheme: (t: NovaTheme) => void;
  skinId: string;
  onSettings: () => void;
}

export function Shell({ children, mode, setMode, theme, setTheme, skinId, onSettings }: ShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <NovaBit emotion="idle" skinId={skinId} size="md" />
      <Header
        mode={mode}
        setMode={setMode}
        theme={theme}
        setTheme={setTheme}
        onSettings={onSettings}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <Sidebar mode={mode} setMode={setMode} />
      <div className="flex-1 overflow-hidden relative">
        {children}
      </div>
    </div>
  );
}
