import Emblem from './Emblem.jsx';
import { BRAND } from '../config/demolay.js';

export default function ChatHeader() {
  return (
    <div className="dm-header">
      <Emblem size={46} />
      <div className="dm-htext">
        <span className="dm-title">{BRAND.title}</span>
        <span className="dm-subtitle">{BRAND.subtitle}</span>
      </div>
    </div>
  );
}