import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT } from './_lib/prompt.js';

// O cliente lê ANTHROPIC_API_KEY do ambiente — a chave fica SÓ no servidor.
const client = new Anthropic();

const MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-4-6';
const MAX_TOKENS = 1024;
const MAX_HISTORY = 20; // últimas N mensagens enviadas ao modelo
const MAX_CONTENT = 4000; // limite de caracteres por mensagem

/**
 * Limpa e valida o histórico que veio do cliente antes de mandar pro modelo.
 * Nunca confie no corpo da requisição: filtramos papéis, tipos e tamanho.
 */
function sanitizeMessages(raw) {
  if (!Array.isArray(raw)) return null;
  const cleaned = raw
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CONTENT) }))
    .slice(-MAX_HISTORY);
  return cleaned.length > 0 ? cleaned : null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Método não permitido.' });
    return;
  }

  const messages = sanitizeMessages(req.body?.messages);
  if (!messages) {
    res.status(400).json({ error: 'Envie um histórico de mensagens válido.' });
    return;
  }

  // Streaming via Server-Sent Events para a resposta aparecer aos poucos.
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: SYSTEM_PROMPT,
      messages,
    });

    stream.on('text', (delta) => {
      res.write(`data: ${JSON.stringify({ delta })}\n\n`);
    });

    await stream.finalMessage();
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('Erro ao chamar a API da Claude:', err?.message || err);
    // Se nada foi escrito ainda, responde como erro HTTP normal.
    if (!res.headersSent) {
      res.status(502).json({ error: 'Não consegui gerar a resposta agora.' });
      return;
    }
    res.write(`data: ${JSON.stringify({ error: 'stream_failed' })}\n\n`);
    res.end();
  }
}