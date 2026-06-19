export default function Emblem({ size = 46 }) {
  return (
    <svg
      className="dm-emblem"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="47" fill="#5E121F" stroke="#C29B43" strokeWidth="3" />
      <path d="M27 54 A25 25 0 0 0 73 54" fill="none" stroke="#E4CC83" strokeWidth="7" strokeLinecap="round" />
      <rect x="34" y="48.5" width="32" height="5" rx="2" fill="#E4CC83" />
      <path d="M36 50 L36 32 L43.5 41 L50 30 L56.5 41 L64 32 L64 50 Z" fill="#E4CC83" />
      <circle cx="36" cy="30.5" r="2.4" fill="#E4CC83" />
      <circle cx="50" cy="28.5" r="2.8" fill="#E4CC83" />
      <circle cx="64" cy="30.5" r="2.4" fill="#E4CC83" />
    </svg>
  );
}