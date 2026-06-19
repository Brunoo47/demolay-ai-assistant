import Emblem from './Emblem.jsx';

export default function TypingIndicator() {
  return (
    <div className="dm-row bot">
      <div className="dm-av bot">
        <Emblem size={22} />
      </div>
      <div className="dm-bubble bot">
        <div className="dm-typing">
          <span className="dm-dot" />
          <span className="dm-dot" />
          <span className="dm-dot" />
        </div>
      </div>
    </div>
  );
}