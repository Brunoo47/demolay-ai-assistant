import { useCallback, useRef, useState } from 'react';
import { streamReply } from '../services/chatService.js';
import { WELCOME_MESSAGE, ERROR_MESSAGE } from '../config/demolay.js';

// IDs simples e únicos para servir de key estável na lista.
let idCounter = 0;
const nextId = () => `m${++idCounter}`;

const welcomeMessage = () => ({
  id: nextId(),
  role: 'assistant',
  welcome: true,
  content: WELCOME_MESSAGE,
});

/**
 * Facade do estado de conversa: concentra toda a lógica de mensagens,
 * carregamento e erro. Os componentes só consomem o que precisam.
 */
export function useChat() {
  const [messages, setMessages] = useState(() => [welcomeMessage()]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const send = useCallback(
    async (rawText) => {
      const content = (rawText ?? '').trim();
      if (!content || loading) return;

      setError(null);
      setLoading(true);

      const userMessage = { id: nextId(), role: 'user', content };
      const assistantId = nextId();

      // Monta o histórico para a API (sem a saudação inicial).
      const history = [...messages, userMessage]
        .filter((m) => !m.welcome)
        .map((m) => ({ role: m.role, content: m.content }));

      // Adiciona a mensagem do usuário + um balão vazio do assistente.
      setMessages((prev) => [
        ...prev,
        userMessage,
        { id: assistantId, role: 'assistant', content: '', streaming: true },
      ]);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        await streamReply(
          { messages: history },
          (delta) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: m.content + delta } : m
              )
            );
          },
          { signal: controller.signal }
        );
      } catch (err) {
        if (err?.name !== 'AbortError') setError(ERROR_MESSAGE);
        // Remove o balão vazio se a resposta falhou sem nenhum texto.
        setMessages((prev) =>
          prev.filter((m) => !(m.id === assistantId && m.content === ''))
        );
      } finally {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, streaming: false } : m
          )
        );
        setLoading(false);
        abortRef.current = null;
      }
    },
    [messages, loading]
  );

  const hasUserMessage = messages.some((m) => m.role === 'user');

  return { messages, loading, error, send, hasUserMessage };
}