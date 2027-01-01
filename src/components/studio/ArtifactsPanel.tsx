import { useState } from 'react';
import { Code, Layout, Terminal, Rocket, Download } from 'lucide-react';

export interface Artifact {
  id: string;
  title: string;
  code: string;
  type: 'html' | 'react' | 'svg';
  createdAt: number;
}

export interface ArtifactsPanelProps {
  artifact: Artifact | null;
  onClose: () => void;
  onPublish?: (artifact: Artifact) => Promise<void>;
  onBuild?: (artifact: Artifact) => Promise<void>;
}

export function ArtifactsPanel({ artifact, onClose, onPublish, onBuild }: ArtifactsPanelProps) {
  if (!artifact) return null;
  const [tab, setTab] = useState<'preview' | 'code' | 'console'>('preview');
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const [statusText, setStatusText] = useState('');

  const handlePublish = async () => {
    setStatus('idle');
    setStatusText('Publicando en GitHub Pages…');
    try {
      await onPublish?.(artifact);
      setStatus('ok');
      setStatusText('Publicado. El enlace aparece en Releases de tu repositorio.');
    } catch (err: any) {
      setStatus('error');
      setStatusText(err?.message ?? 'No se pudo publicar');
    }
  };

  const handleBuild = async () => {
    setStatus('idle');
    setStatusText('Lanzando compilación en GitHub Actions…');
    try {
      await onBuild?.(artifact);
      setStatus('ok');
      setStatusText('Compilación iniciada. Descarga el .apk / .exe en Releases.');
    } catch (err: any) {
      setStatus('error');
      setStatusText(err?.message ?? 'No se pudo compilar');
    }
  };

  return (
    <aside className="fixed top-14 right-0 bottom-0 w-[420px] border-l border-editorial-border bg-editorial-panel z-30 flex flex-col shadow-[var(--nova-shadow)]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-editorial-border">
        <div className="flex flex-col gap-1">
          <span className="nova-serif text-lg font-semibold">{artifact.title}</span>
          <span className="nova-mono text-[10px] text-editorial-secondary uppercase">{artifact.type}</span>
        </div>
        <button type="button" onClick={onClose} className="nova-btn secondary icon p-1.5" aria-label="Cerrar">
          <CloseIcon size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex border-b border-editorial-border">
          {['preview', 'code', 'console'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t as any)}
              className={`flex-1 py-2 text-xs font-semibold border-b-2 transition ${
                tab === t
                  ? 'border-editorial-accent text-editorial-text'
                  : 'text-editorial-secondary hover:text-editorial-text'
              }`}
            >
              {t === 'preview' && <Layout size={14} strokeWidth={2} className="mr-1.5" />}
              {t === 'code' && <Code size={14} strokeWidth={2} className="mr-1.5" />}
              {t === 'console' && <Terminal size={14} strokeWidth={2} className="mr-1.5" />}
              {t === 'preview' ? 'Vista previa' : t === 'code' ? 'Código' : 'Consola'}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-auto p-4">
          {tab === 'preview' && (
            <div className="rounded-lg border border-editorial-border bg-[#0A0A08] p-3 shadow-inner">
              <div dangerouslySetInnerHTML={{ __html: artifact.code }} />
            </div>
          )}
          {tab === 'code' && (
            <pre className="nova-mono text-xs text-editorial-text whitespace-pre-wrap break-all">{artifact.code}</pre>
          )}
          {tab === 'console' && (
            <pre className="nova-mono text-xs text-editorial-secondary whitespace-pre-wrap">
              &gt; Iniciando preview…
              &gt; Sirviendo en localhost:5173
              &gt; Listo.
            </pre>
          )}
        </div>
      </div>

      <div className="border-t border-editorial-border p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="nova-mono text-[10px]">
            {status === 'ok' ? '✔' : status === 'error' ? '✖' : '○'} {statusText}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={handlePublish} disabled={!onPublish} className="nova-btn text-xs">
            <Rocket size={14} strokeWidth={2} className="mr-1.5" /> Publicar GitHub Pages
          </button>
          <button type="button" onClick={handleBuild} disabled={!onBuild} className="nova-btn secondary text-xs">
            <Download size={14} strokeWidth={2} className="mr-1.5" /> Compilar app
          </button>
        </div>
        <p className="nova-mono text-[10px] text-editorial-secondary">
          Requisito: configura tu token de GitHub en Ajustes.
        </p>
      </div>
    </aside>
  );
}

function CloseIcon(props: any) {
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
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
