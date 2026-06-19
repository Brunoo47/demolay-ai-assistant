import { QUICK_QUESTIONS } from '../config/demolay.js';

export default function QuickQuestions({ onPick, disabled }) {
  return (
    <div className="dm-quick">
      {QUICK_QUESTIONS.map((q) => (
        <button
          key={q}
          className="dm-chip"
          onClick={() => onPick(q)}
          disabled={disabled}
        >
          {q}
        </button>
      ))}
    </div>
  );
}