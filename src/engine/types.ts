export type NovaTheme = 'dark' | 'light';

export type AppMode = 'studio' | 'terminal' | 'catalogo';

export type AgentStatus = 'idle' | 'intake' | 'plan' | 'execute' | 'verify' | 'report';

export type Emotion = 'idle' | 'thinking' | 'coding' | 'rotating' | 'success' | 'error';

export interface ModelPreset {
  id: string;
  name: string;
  provider: 'nvidia' | 'groq' | 'google' | 'openrouter';
  model: string;
  context: number;
  rpm: number;
  vision: boolean;
}

export interface ProviderConfig {
  provider: string;
  apiKey: string;
  enabled: boolean;
}

export interface TraceEntry {
  id: string;
  tool: string;
  status: 'pending' | 'ok' | 'error';
  startedAt: number;
  finishedAt?: number;
  input?: unknown;
  output?: unknown;
  error?: string;
}

export interface DiffChange {
  type: 'add' | 'remove' | 'context';
  line: string;
  lineNo?: number;
}

export interface FileChange {
  path: string;
  diff: DiffChange[];
}

export interface AgentState {
  status: AgentStatus;
  currentStep?: string;
  traces: TraceEntry[];
  filesChanged: FileChange[];
  repoConnected: boolean;
  contextUsed: number; // 0 - 100
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
}

export interface Skin {
  id: string;
  name: string;
  accessory: 'none' | 'glasses' | 'cap' | 'headphones' | 'crown';
  colors: { body: string; accent: string; detail: string };
}

export interface SettingsState {
  theme: NovaTheme;
  mode: AppMode;
  providers: ProviderConfig[];
  selectedModel: string | null;
  skins: Skin[];
  selectedSkin: string;
}
