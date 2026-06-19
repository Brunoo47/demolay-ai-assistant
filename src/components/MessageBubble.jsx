import Emblem from './Emblem.jsx';

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`dm-row ${isUser ? 'user' : 'bot'}`}>
      <div className={`dm-av ${isUser ? 'user' : 'bot'}`}>
        {isUser ? 'Você' : <Emblem size={22} />}
      </div>
      <div className={`dm-bubble ${isUser ? 'user' : 'bot'}`}>
        {message.content}
        {message.streaming && <span className="dm-caret" />}
      </div>
    </div>
  );
}