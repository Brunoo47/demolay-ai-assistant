import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';

export default function Composer({ onSend, disabled }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  // Devolve o foco ao campo assim que ele é reabilitado.
  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  const submit = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="dm-bar">
      <input
        ref={inputRef}
        className="dm-input"
        type="text"
        placeholder="Escreva sua pergunta sobre a Ordem DeMolay..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        disabled={disabled}
      />
      <button
        className="dm-send"
        onClick={submit}
        disabled={disabled || !value.trim()}
        aria-label="Enviar"
      >
        <Send size={19} />
      </button>
    </div>
  );
}