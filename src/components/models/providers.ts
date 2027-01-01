import type { ModelPreset } from '../../engine/types';

export const MODEL_PRESETS: ModelPreset[] = [
  // NVIDIA NIM
  {
    id: 'nvidia-nemotron-ultra',
    name: 'Nemotron 3 Ultra 550B',
    provider: 'nvidia',
    model: 'nvidia/nemotron-3-ultra-550b-a55b',
    context: 1_000_000,
    rpm: 40,
    vision: false,
  },
  {
    id: 'nvidia-nemotron-vl',
    name: 'Nemotron 3.5 Super VL 120B',
    provider: 'nvidia',
    model: 'nvidia/nemotron-3.5-super-vl-120b-a12b',
    context: 128_000,
    rpm: 40,
    vision: true,
  },
  {
    id: 'nvidia-deepseek-v32',
    name: 'DeepSeek V3.2',
    provider: 'nvidia',
    model: 'deepseek-ai/deepseek-v3.2',
    context: 128_000,
    rpm: 40,
    vision: false,
  },
  {
    id: 'nvidia-llama-33-70b',
    name: 'Llama 3.3 70B',
    provider: 'nvidia',
    model: 'meta/llama-3.3-70b-instruct',
    context: 128_000,
    rpm: 40,
    vision: false,
  },
  // Groq
  {
    id: 'groq-gpt-oss-120b',
    name: 'GPT-OSS 120B',
    provider: 'groq',
    model: 'openai/gpt-oss-120b',
    context: 128_000,
    rpm: 30,
    vision: false,
  },
  {
    id: 'groq-qwen-27b',
    name: 'Qwen 2.7B',
    provider: 'groq',
    model: 'qwen/qwen3.8-27b',
    context: 32_768,
    rpm: 30,
    vision: false,
  },
  {
    id: 'groq-llama-4-scout',
    name: 'Llama 4 Scout 17B',
    provider: 'groq',
    model: 'meta-llama/llama-4-scout-17b-16e-instruct',
    context: 1_000_000,
    rpm: 30,
    vision: true,
  },
  {
    id: 'groq-llama-31-8b-instant',
    name: 'Llama 3.1 8B Instant',
    provider: 'groq',
    model: 'llama-3.1-8b-instant',
    context: 131_072,
    rpm: 30,
    vision: false,
  },
  // Google AI Studio
  {
    id: 'google-gemini-38-flash',
    name: 'Gemini 3.8 Flash',
    provider: 'google',
    model: 'gemini-3.8-flash',
    context: 1_000_000,
    rpm: 30,
    vision: true,
  },
  {
    id: 'google-gemini-4-hydrogen',
    name: 'Gemini 4 Hydrogen',
    provider: 'google',
    model: 'gemini-4-hydrogen',
    context: 1_000_000,
    rpm: 10,
    vision: true,
  },
  {
    id: 'google-gemini-35-flash-lite',
    name: 'Gemini 3.5 Flash Lite',
    provider: 'google',
    model: 'gemini-3.5-flash-lite',
    context: 128_000,
    rpm: 30,
    vision: false,
  },
  {
    id: 'google-gemma-4-31b',
    name: 'Gemma 4 31B',
    provider: 'google',
    model: 'gemma-4-31b-it',
    context: 128_000,
    rpm: 30,
    vision: false,
  },
  // OpenRouter
  {
    id: 'openrouter-free',
    name: 'OpenRouter Free (modelo variable)',
    provider: 'openrouter',
    model: 'openrouter/free',
    context: 128_000,
    rpm: 20,
    vision: false,
  },
  {
    id: 'openrouter-nemotron-vl-free',
    name: 'Nemotron 3.5 VL (gratis)',
    provider: 'openrouter',
    model: 'nvidia/nemotron-3.5-super-vl:free',
    context: 128_000,
    rpm: 20,
    vision: true,
  },
  {
    id: 'openrouter-glm-free',
    name: 'GLM Latest (gratis)',
    provider: 'openrouter',
    model: 'z-ai/glm-latest:free',
    context: 128_000,
    rpm: 20,
    vision: false,
  },
];

export const PROVIDER_LABELS: Record<string, { name: string; baseUrl: string }> = {
  nvidia: { name: 'NVIDIA NIM', baseUrl: 'https://integrate.api.nvidia.com/v1' },
  groq: { name: 'Groq', baseUrl: 'https://api.groq.com/openai/v1' },
  google: { name: 'Google AI Studio', baseUrl: 'https://generativelanguage.googleapis.com/v1beta' },
  openrouter: { name: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1' },
};

export function presetById(id: string): ModelPreset | undefined {
  return MODEL_PRESETS.find((p) => p.id === id);
}
