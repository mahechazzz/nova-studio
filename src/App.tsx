import { useState, useMemo } from 'react';
import { Shell } from './components/layout/Shell';
import { ChatView } from './components/studio/ChatView';
import { TerminalView } from './components/terminal/TerminalView';
import { Catalog } from './components/catalog/Catalog';
import { Settings } from './components/settings/Settings';
import { AgentEngine } from './engine/AgentEngine';
import { createProvider } from './engine/modelClient';
import { presetById } from './components/models/providers';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { SettingsState, ProviderConfig } from './engine/types';
import { DEFAULTS } from './components/settings/Settings';

export default function App() {
  const [settings, setSettings] = useLocalStorage<SettingsState>('nova-settings', DEFAULTS);
  const [showSettings, setShowSettings] = useState(false);

  const engine = useMemo(() => new AgentEngine(), []);

  const preset = settings.selectedModel ? presetById(settings.selectedModel) : null;
  const cfg = settings.providers.find(
    (p): p is ProviderConfig & { apiKey: string } =>
      preset !== null && preset !== undefined && p.provider === preset.provider && p.enabled && Boolean(p.apiKey)
  );
  const provider = preset && cfg ? createProvider(cfg, preset) : null;

  if (showSettings) {
    return (
      <div className="h-screen w-screen overflow-hidden bg-[var(--nova-bg)]">
        <Settings
          settings={settings}
          onUpdate={setSettings}
          onClose={() => setShowSettings(false)}
        />
      </div>
    );
  }

  return (
    <Shell
      mode={settings.mode}
      setMode={(m) => setSettings((s) => ({ ...s, mode: m }))}
      theme={settings.theme}
      setTheme={(t) => setSettings((s) => ({ ...s, theme: t }))}
      skinId={settings.selectedSkin}
      onSettings={() => setShowSettings(true)}
    >
      {settings.mode === 'studio' ? (
        <ChatView engine={engine} provider={provider} />
      ) : settings.mode === 'terminal' ? (
        <TerminalView engine={engine} provider={provider} />
      ) : (
        <Catalog />
      )}
    </Shell>
  );
}
