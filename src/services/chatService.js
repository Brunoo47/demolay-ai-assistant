// Adapter: isola o resto do app dos detalhes do backend (/api/chat) e do
// formato de streaming (Server-Sent Events). Se um dia trocar de provedor ou
// de protocolo, só este arquivo muda.

const ENDPOINT = '/api/chat';

/**
 * Envia o histórico e recebe a resposta em pedaços (streaming).
 *
 * @param {{messages: Array<{role: string, content: string}>}} params
 * @param {(deltaText: string) => void} onDelta  chamado a cada trecho recebido
 * @param {{signal?: AbortSignal}} [options]
 * @returns {Promise<string>} o texto completo da resposta
 */
export async function streamReply({ messages }, onDelta, { signal } = {}) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!res.ok || !res.body) {
    throw new Error(`Falha na requisição (HTTP ${res.status}).`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let full = '';

  // O corpo é uma sequência de eventos "data: {...}\n\n".
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split('\n\n');
    buffer = events.pop() ?? ''; // guarda o evento parcial para a próxima volta

    for (const event of events) {
      const line = event.trim();
      if (!line.startsWith('data:')) continue;

      const payload = line.slice(5).trim();
      if (payload === '[DONE]') return full;

      let data;
      try {
        data = JSON.parse(payload);
      } catch {
        continue; // ignora pedaços malformados
      }

      if (data.error) throw new Error('O servidor não conseguiu responder.');
      if (typeof data.delta === 'string') {
        full += data.delta;
        onDelta(data.delta);
      }
    }
  }

  return full;
}