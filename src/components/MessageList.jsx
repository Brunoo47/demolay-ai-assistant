import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';
import TypingIndicator from './TypingIndicator.jsx';
import QuickQuestions from './QuickQuestions.jsx';

export default function MessageList({ messages, loading, error, showQuick, onPickQuestion }) {
  const endRef = useRef(null);

  // Mantém a conversa rolada para o final a cada novidade.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // O indicador de "digitando" só aparece antes do primeiro caractere chegar.
  const waitingFirstToken =
    loading && !messages.some((m) => m.streaming && m.content.length > 0);

  return (
    <div className="dm-messages">
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} />
      ))}

      {waitingFirstToken && <TypingIndicator />}

      {showQuick && !loading && (
        <QuickQuestions onPick={onPickQuestion} disabled={loading} />
      )}

      {error && <div className="dm-error">{error}</div>}

      <div ref={endRef} />
    </div>
  );
}