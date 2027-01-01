import { useState, useCallback } from 'react';
import type { ModelPreset, ProviderConfig } from '../../engine/types';
import { MODEL_PRESETS, PROVIDER_LABELS } from './providers';

export interface RotatorPick {
  preset: ModelPreset;
  config: ProviderConfig;
}

export class ModelRotator {
  private configs: ProviderConfig[];
  private presets: ModelPreset[];
  private cooldowns = new Map<string, number>(); // presetId -> timestamp hasta el que está enfriado
  private index = 0;

  constructor(configs: ProviderConfig[] = [], presets: ModelPreset[] = MODEL_PRESETS) {
    this.configs = configs;
    this.presets = presets;
  }

  setConfigs(configs: ProviderConfig[]) {
    this.configs = configs;
  }

  markCooldown(presetId: string, ms = 60000) {
    this.cooldowns.set(presetId, Date.now() + ms);
  }

  clearCooldown(presetId: string) {
    this.cooldowns.delete(presetId);
  }

  isCooldown(preset: ModelPreset): boolean {
    const until = this.cooldowns.get(preset.id);
    return Boolean(until && until > Date.now());
  }

  /** Elige el siguiente preset disponible (proveedor con API Key y sin cooldown). */
  pick(): RotatorPick | null {
    const byProvider = new Map(this.configs.map((c) => [c.provider, c]));
    const n = this.presets.length;
    for (let i = 0; i < n; i++) {
      const p = this.presets[(this.index + i) % n];
      this.index = (this.index + i + 1) % n;
      const cfg = byProvider.get(p.provider);
      if (cfg?.enabled && cfg.apiKey && !this.isCooldown(p)) {
        return { preset: p, config: cfg };
      }
    }
    // Fallback: aunque esté en cooldown, devuelve el primero disponible
    for (const p of this.presets) {
      const cfg = byProvider.get(p.provider);
      if (cfg?.enabled && cfg.apiKey) return { preset: p, config: cfg };
    }
    return null;
  }

  availableCount(): number {
    const byProvider = new Map(this.configs.map((c) => [c.provider, c]));
    return this.presets.filter((p) => {
      const cfg = byProvider.get(p.provider);
      return Boolean(cfg?.enabled && cfg.apiKey);
    }).length;
  }
}

export function ModelPickBadge({ rotator }: { rotator?: ModelRotator }) {
  const internal = useState(() => new ModelRotator())[0];
  const r = rotator ?? internal;
  const [pick, setPick] = useState<RotatorPick | null>(r.pick());
  const [label, setLabel] = useState<string>('Sin modelo');

  const refresh = useCallback(() => {
    const p = r.pick();
    setPick(p);
    if (p) {
      const prov = PROVIDER_LABELS[p.config.provider];
      setLabel(`${prov.name} · ${p.preset.name}`);
    } else {
      setLabel('Sin modelo disponible');
    }
  }, [r]);

  return (
    <span className="nova-badge flex items-center gap-2 cursor-default hover:opacity-80 transition" onClick={refresh}>
      {pick ? (
        <>
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#7FC98A' }}></span>
          <span className="nova-sans text-[11px]">{label}</span>
        </>
      ) : (
        <>
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#D97757' }}></span>
          <span className="nova-sans text-[11px]">Configura una API Key en Ajustes</span>
        </>
      )}
    </span>
  );
}

export function ModelPicker({ value, onChange }: { value: string | null; onChange: (id: string) => void }) {
  const byProvider = new Map(Object.entries(PROVIDER_LABELS));
  return (
    <div className="nova-panel p-3 rounded-lg">
      <label className="nova-sans text-[11px] text-editorial-secondary block mb-2">Modelo por defecto</label>
      <div className="space-y-1">
        {MODEL_PRESETS.map((p) => {
          const prov = byProvider.get(p.provider);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              className={`nova-sans text-left px-3 py-2 rounded text-sm ${
                value === p.id
                  ? 'bg-editorial-accent text-[#141413] font-semibold'
                  : 'hover:bg-[rgba(217,119,87,0.08)] text-editorial-text'
              }`}
            >
              <div className="flex justify-between">
                <span>{p.name}</span>
                <span className="text-[10px] text-editorial-secondary">{prov?.name}</span>
              </div>
              <span className="nova-mono text-[10px] text-editorial-secondary">{p.model}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
