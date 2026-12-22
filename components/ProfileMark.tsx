export default function ProfileMark({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="none">
      <rect x="1" y="1" width="30" height="30" rx="7" fill="#1b122b" stroke="#674b82" />
      <path d="M8 6h3v8h5v3h3v6h-3v3H8V6Zm3 11v6h4v-1h1v-4h-1v-1h-4Z" fill="#ff91c9" />
      <path d="M21 8h3v3h-3zM24 11h3v3h-3zM21 14h3v3h-3z" fill="#2de2e6" />
      <path d="M21 23h6v3h-6z" fill="#be9aff" />
    </svg>
  );
}
