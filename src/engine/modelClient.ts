import type { ModelProvider } from './AgentEngine';
import type { ModelPreset, ProviderConfig } from './types';

export function createProvider(config: ProviderConfig, preset: ModelPreset): ModelProvider | null {
  if (!config.apiKey) return null;

  switch (config.provider) {
    case 'nvidia':
      return openAiCompatible(
        'https://integrate.api.nvidia.com/v1/chat/completions',
        config.apiKey,
        preset.model
      );
    case 'groq':
      return openAiCompatible('https://api.groq.com/openai/v1/chat/completions', config.apiKey, preset.model);
    case 'openrouter':
      return openAiCompatible(
        'https://openrouter.ai/api/v1/chat/completions',
        config.apiKey,
        preset.model,
        { 'HTTP-Referer': 'https://nova.local', 'X-Title': 'Nova' }
      );
    case 'google':
      return googleStream(
        `https://generativelanguage.googleapis.com/v1beta/models/${preset.model}:streamGenerateContent`,
        config.apiKey
      );
    default:
      return null;
  }
}

function openAiCompatible(
  url: string,
  key: string,
  model: string,
  extraHeaders: Record<string, string> = {}
): ModelProvider {
  return {
    name: `${url} / ${model}`,
    async stream(messages, onDelta, signal) {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
          ...extraHeaders,
        },
        body: JSON.stringify({
          model,
          messages,
          stream: true,
          temperature: 0.7,
          max_tokens: 1024,
        }),
        signal,
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`${res.status} ${text}`);
      }
      if (!res.body) throw new Error('La respuesta no trajo cuerpo');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let text = '';

      while (true) {
        if (signal?.aborted) {
          reader.releaseLock();
          throw new Error('Solicitud cancelada');
        }
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx: number;
        while ((idx = buffer.indexOf('\n\n')) >= 0) {
          const chunk = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);
          if (!chunk.startsWith('data:')) continue;
          const data = chunk.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content ?? '';
            if (delta) {
              onDelta(delta);
              text += delta;
            }
          } catch {
            // Ignora trozos malformados del stream
          }
        }
      }
      return { text, model };
    },
  };
}

function googleStream(url: string, key: string): ModelProvider {
  return {
    name: `Google AI Studio`,
    async stream(messages, onDelta, signal) {
      const contents = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));
      const res = await fetch(`${url}?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents, generationConfig: { temperature: 0.7, maxOutputTokens: 1024 } }),
        signal,
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`${res.status} ${text}`);
      }
      if (!res.body) throw new Error('La respuesta no trajo cuerpo');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let text = '';

      while (true) {
        if (signal?.aborted) {
          reader.releaseLock();
          throw new Error('Solicitud cancelada');
        }
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx: number;
        while ((idx = buffer.indexOf('\n\n')) >= 0) {
          const chunk = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);
          if (!chunk.startsWith('data:')) continue;
          const data = chunk.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const parsed = JSON.parse(data);
            const part = parsed.candidates?.[0]?.content?.parts?.[0];
            const delta = part ? part.text : '';
            if (delta) {
              onDelta(delta);
              text += delta;
            }
          } catch {
            // Ignora trozos malformados
          }
        }
      }
      return { text, model: 'google' };
    },
  };
}
