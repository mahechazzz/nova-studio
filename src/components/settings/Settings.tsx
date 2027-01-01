import { useState } from 'react';
import { ArrowLeft, Save, ShieldCheck, Key } from 'lucide-react';
import type { SettingsState, ProviderConfig } from '../../engine/types';
import { PROVIDER_LABELS } from '../models/providers';
import { ModelPicker } from '../models/SmartRotator';
import { SKINS } from '../mascot/skins';

export const DEFAULTS: SettingsState = {
  theme: 'dark',
  mode: 'studio',
  providers: [],
  selectedModel: null,
  skins: SKINS,
  selectedSkin: 'classic',
};

export interface SettingsProps {
  settings: SettingsState;
  onUpdate: (next: SettingsState) => void;
  onClose: () => void;
}

export function Settings({ settings, onUpdate, onClose }: SettingsProps) {
  const [providers, setProviders] = useState<ProviderConfig[]>(settings.providers);
  const [theme, setTheme] = useState(settings.theme);
  const [selectedModel, setSelectedModel] = useState(settings.selectedModel);
  const [selectedSkin, setSelectedSkin] = useState(settings.selectedSkin);

  const providerKeys = Object.keys(PROVIDER_LABELS) as Array<keyof typeof PROVIDER_LABELS>;

  const toggleProvider = (id: string) => {
    setProviders((prev) => {
      const exists = prev.find((p) => p.provider === id);
      if (exists) {
        return prev.map((p) => (p.provider === id ? { ...p, enabled: !p.enabled } : p));
      }
      return [...prev, { provider: id, apiKey: '', enabled: true }];
    });
  };

  const setKey = (id: string, value: string) => {
    setProviders((prev) => prev.map((p) => (p.provider === id ? { ...p, apiKey: value } : p)));
  };

  const save = () => {
    onUpdate({ ...settings, providers, theme, selectedModel, selectedSkin });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[var(--nova-bg)] flex flex-col">
      <header className="border-b border-editorial-border bg-editorial-panel/95 backdrop-blur px-6 py-4 flex items-center justify-between">
        <button type="button" onClick={onClose} className="nova-btn secondary icon">
          <ArrowLeft size={16} strokeWidth={2} /> Volver
        </button>
        <h2 className="nova-serif text-xl font-semibold">Ajustes</h2>
        <div className="w-10" />
      </header>
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <section>
          <h3 className="nova-serif text-lg font-semibold mb-3">Apariencia</h3>
          <div className="flex items-center gap-3">
            <span className="nova-mono text-xs text-editorial-secondary">Tema</span>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`nova-btn text-xs px-3 py-2 ${theme === 'dark' ? 'bg-editorial-accent text-[#141413]' : 'secondary'}`}
            >
              {theme === 'dark' ? 'Oscuro (editorial)' : 'Claro (editorial)'}
            </button>
          </div>
          <div className="mt-4 flex gap-2 items-start">
            <span className="nova-mono text-xs text-editorial-secondary">Piel de Nova-Bit</span>
            <div className="flex flex-wrap gap-2">
              {SKINS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSkin(s.id)}
                  className={`rounded-full border-2 p-1.5 transition ${
                    selectedSkin === s.id
                      ? 'border-editorial-accent ring-1 ring-editorial-accent'
                      : 'border-transparent hover:border-editorial-border'
                  }`}
                  title={s.name}
                >
                  <div className="w-8 h-8 rounded-full" style={{ backgroundColor: s.colors.body }} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="nova-serif text-lg font-semibold mb-3">Proveedores de modelos gratuitos</h3>
          <p className="nova-mono text-xs text-editorial-secondary mb-4">
            Guarda aquí tus API Keys. Nova rota entre ellos ante errores 429 o timeouts. Nada se escribe en el repo.
          </p>
          <div className="space-y-3">
            {providerKeys.map((id) => {
              const label = PROVIDER_LABELS[id];
              const cfg = providers.find((p) => p.provider === id);
              const enabled = cfg?.enabled ?? false;
              const apiKey = cfg?.apiKey ?? '';
              return (
                <div key={id} className="nova-panel p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-editorial-border flex items-center justify-center">
                        <ShieldCheck size={14} strokeWidth={2} />
                      </div>
                      <div>
                        <span className="nova-sans text-sm font-semibold">{label.name}</span>
                        <span className="nova-mono text-[10px] text-editorial-secondary">{id}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleProvider(id)}
                      className={`rounded px-2 py-1 text-[10px] font-semibold transition ${
                        enabled
                          ? 'bg-[#1F3A2F] text-[#7FC98A] border border-[#3A5A4A]'
                          : 'bg-transparent text-editorial-secondary border border-editorial-border'
                      }`}
                    >
                      {enabled ? 'Activo' : 'Inactivo'}
                    </button>
                  </div>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setKey(id, e.target.value)}
                    placeholder={`API Key de ${label.name}`}
                    className="nova-input w-full text-xs"
                  />
                  <p className="nova-mono text-[10px] text-editorial-secondary mt-1">
                    Consíguela en {label.baseUrl.replace('https://', '')}. Solo se guarda en tu navegador (localStorage).
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h3 className="nova-serif text-lg font-semibold mb-3">Modelo por defecto</h3>
          <ModelPicker value={selectedModel} onChange={setSelectedModel} />
        </section>

        <section>
          <h3 className="nova-serif text-lg font-semibold mb-3">GitHub</h3>
          <div className="flex items-center gap-3">
            <Key size={16} strokeWidth={2} />
            <div className="flex-1">
              <span className="nova-mono text-xs text-editorial-secondary block">Token de GitHub (gh_pat)</span>
              <input
                type="password"
                placeholder="github_pat_…"
                className="nova-input w-full text-xs"
              />
              <p className="nova-mono text-[10px] text-editorial-secondary mt-1">
                Para crear repositorios, subir commits, activar GitHub Pages y publicar Releases desde la app.
              </p>
            </div>
          </div>
        </section>

        <div className="pt-4">
          <button type="button" onClick={save} className="nova-btn flex items-center gap-2 w-auto">
            <Save size={16} strokeWidth={2} /> Guardar ajustes
          </button>
        </div>
      </div>
    </div>
  );
}
