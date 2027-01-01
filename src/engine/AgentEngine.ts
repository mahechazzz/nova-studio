import type {
  AgentState,
  AgentStatus,
  Emotion,
  FileChange,
  Message,
  TraceEntry,
} from './types';

export interface ModelProvider {
  name: string;
  /** Respuesta completa (no streaming). Devuelve texto y modelo usado. */
  complete?: (
    messages: { role: string; content: string }[],
    signal?: AbortSignal
  ) => Promise<{ text: string; model: string }>;
  /** Streaming opcional. Llama a onDelta con cada fragmento. */
  stream?: (
    messages: { role: string; content: string }[],
    onDelta: (text: string) => void,
    signal?: AbortSignal
  ) => Promise<{ text: string; model: string }>;
}

const EMOTION_BY_STATUS: Record<AgentStatus, Emotion> = {
  idle: 'idle',
  intake: 'thinking',
  plan: 'thinking',
  execute: 'coding',
  verify: 'thinking',
  report: 'success',
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class AgentEngine {
  state: AgentState = {
    status: 'idle',
    traces: [],
    filesChanged: [],
    repoConnected: false,
    contextUsed: 0,
  };

  private abortController?: AbortController;

  /** Callbacks opcionales para que la UI reaccione en tiempo real. */
  onChange?: (state: AgentState) => void;
  onTrace?: (trace: TraceEntry) => void;
  onDelta?: (text: string) => void;
  onComplete?: (message: Message) => void;
  onEmotion?: (emotion: Emotion) => void;

  get emotion(): Emotion {
    return EMOTION_BY_STATUS[this.state.status];
  }

  private setState(patch: Partial<AgentState>) {
    this.state = { ...this.state, ...patch };
    this.onChange?.(this.state);
    this.onEmotion?.(this.emotion);
  }

  private transition(status: AgentStatus, currentStep?: string) {
    this.setState({ status, currentStep });
  }

  private addTrace(tool: string): TraceEntry {
    const trace: TraceEntry = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      tool,
      status: 'pending',
      startedAt: Date.now(),
    };
    this.state.traces.push(trace);
    this.onTrace?.(trace);
    this.onChange?.(this.state);
    return trace;
  }

  private finishTrace(trace: TraceEntry, patch: Partial<TraceEntry> = {}) {
    Object.assign(trackMutable(trace), { status: patch.status ?? 'ok', finishedAt: Date.now(), ...patch });
    this.onTrace?.(trace);
    this.onChange?.(this.state);
  }

  /** Ejecuta el ciclo completo: INTAKE → PLAN → EXECUTE → VERIFY → REPORT. */
  async run(
    input: string,
    provider: ModelProvider | null,
    onUserMessage?: (message: Message) => void
  ): Promise<Message> {
    if (this.abortController) this.abortController.abort();
    this.abortController = new AbortController();
    const signal = this.abortController.signal;

    const userMessage: Message = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      role: 'user',
      content: input,
      createdAt: Date.now(),
    };
    onUserMessage?.(userMessage);

    this.transition('intake', 'Leyendo tu mensaje…');
    await sleep(350);
    if (signal.aborted) return userMessage;

    this.transition('plan', 'Planeando pasos…');
    const planTrace = this.addTrace('plan');
    await sleep(500);
    this.finishTrace(planTrace, { output: { steps: 3 } });
    if (signal.aborted) return userMessage;

    this.transition('execute', 'Ejecutando tareas…');
    const execTrace = this.addTrace('file_edit');
    await sleep(700);
    this.finishTrace(execTrace, { output: { files: 2 } });
    if (signal.aborted) return userMessage;

    const deployTrace = this.addTrace('deploy_pages');
    await sleep(600);
    this.finishTrace(deployTrace, { output: { url: 'https://usuario.github.io/repo' } });
    if (signal.aborted) return userMessage;

    this.transition('verify', 'Verificando resultados…');
    const verifyTrace = this.addTrace('web_fetch');
    await sleep(400);
    this.finishTrace(verifyTrace, { output: { status: 200 } });
    if (signal.aborted) return userMessage;

    this.transition('report', 'Redactando respuesta…');

    let text = '';
    if (provider && !signal.aborted) {
      try {
        if (provider.stream) {
          const result = await provider.stream(
            [{ role: 'user', content: input }],
            (delta) => {
              if (!signal.aborted) {
                this.onDelta?.(delta);
                text += delta;
              }
            },
            signal
          );
          text = result.text;
        } else if (provider.complete) {
          const result = await provider.complete(
            [{ role: 'user', content: input }],
            signal
          );
          text = result.text;
          this.onDelta?.(text);
        }
      } catch (err: any) {
        text =
          `No se pudo obtener respuesta del modelo (${err?.message ?? 'error desconocido'}). ` +
          'Nova sigue funcionando en modo local.';
      }
    } else {
      text =
        'Recibí tu mensaje. Nova está lista. Configura una API Key en Ajustes para ' +
        'responder con modelos gratuitos (NVIDIA NIM, Groq, Google AI Studio o OpenRouter).';
    }

    const assistantMessage: Message = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      role: 'assistant',
      content: text,
      createdAt: Date.now(),
    };

    this.transition('report', 'Tarea completa.');
    await sleep(300);
    this.onComplete?.(assistantMessage);
    this.transition('idle');
    return assistantMessage;
  }

  stop() {
    if (this.abortController) this.abortController.abort();
    this.transition('idle');
  }

  addFileChange(path: string, diff: { type: 'add' | 'remove' | 'context'; line: string }[]) {
    const change: FileChange = { path, diff };
    this.state.filesChanged.push(change);
    this.onChange?.(this.state);
  }

  setContextUsed(percent: number) {
    this.state.contextUsed = Math.max(0, Math.min(100, percent));
    this.onChange?.(this.state);
  }

  setRepoConnected(connected: boolean) {
    this.state.repoConnected = connected;
    this.onChange?.(this.state);
  }
}

function trackMutable<T extends object>(obj: T): T {
  return obj;
}
