/** Línea que sube a 37°. Decorativa. */
export function CutDivider() {
  return (
    <div aria-hidden="true" className="flex h-5 text-line">
      <span className="flex-1 border-b-2 border-current" />
      <svg viewBox="0 0 24 20" className="h-5 w-6 flex-none" fill="none">
        <path d="M0 19 24 1" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span className="w-1/4 border-t-2 border-current" />
    </div>
  );
}
