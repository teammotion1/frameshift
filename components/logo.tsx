export function Logo() {
  return (
    <div className="inline-flex items-center gap-3 text-ink dark:text-white" aria-label="Soft Motion Studio logo">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        <rect x="2" y="2" width="30" height="30" rx="12" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 20.5C10 15.5 14 12 18 12C21.5 12 24 14 24 17C24 22 18 22 18 17C18 14.5 19.5 12.5 22 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="font-heading text-2xl tracking-wide">Soft Motion</span>
    </div>
  );
}
