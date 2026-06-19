import { BRAND } from '../config/demolay.js';

export default function ChatFooter() {
  return (
    <div className="dm-footer">
      Respostas geradas por IA com base em informações públicas da Ordem DeMolay. Para
      dados do capítulo da sua cidade, consulte o{' '}
      <a
        className="dm-link"
        href={BRAND.officialUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        site oficial
      </a>
      .
    </div>
  );
}