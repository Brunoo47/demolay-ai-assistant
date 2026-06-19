import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Lê o corpo JSON de uma requisição Node (o dev server não faz isso sozinho).
function readJsonBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw || '{}'));
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

// Resposta falsa em streaming para testar a conversa sem nenhuma chave de API.
async function mockChat(messages, res) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');

  const lastUser = [...messages].reverse().find((m) => m.role === 'user');
  const reply =
    '(modo demonstração — sem ANTHROPIC_API_KEY no .env)\n\n' +
    `Você perguntou: "${lastUser?.content ?? ''}".\n\n` +
    'Na versão real, eu responderia com base nos fatos oficiais da Ordem ' +
    'DeMolay. Para ativar as respostas de verdade, coloque sua chave em ' +
    '.env (ANTHROPIC_API_KEY) e reinicie o servidor.';

  for (const piece of reply.match(/\S+\s*/g) || []) {
    res.write(`data: ${JSON.stringify({ delta: piece })}\n\n`);
    await new Promise((r) => setTimeout(r, 30)); // simula o efeito de digitação
  }
  res.write('data: [DONE]\n\n');
  res.end();
}

// Plugin que serve /api/chat durante `npm run dev`, sem precisar de `vercel dev`.
// Se houver ANTHROPIC_API_KEY, usa a função real (api/chat.js); senão, mocka.
function devApi() {
  return {
    name: 'dev-api-chat',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res, next) => {
        if (req.method !== 'POST') return next();

        const body = await readJsonBody(req);

        if (process.env.ANTHROPIC_API_KEY) {
          req.body = body; // a função espera o corpo já parseado (estilo Vercel)
          const { default: handler } = await import('./api/chat.js');
          return handler(req, res);
        }

        await mockChat(body.messages ?? [], res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), devApi()],
});