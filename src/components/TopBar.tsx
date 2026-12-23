export default function TopBar() {
  return (
    <div className="bg-card border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-pipe text-card shadow-card">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><circle cx="12" cy="12" r="7" /></svg>
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-extrabold tracking-tight">ООО «Учебный поставщик»</p>
            <p className="truncate text-[11px] text-ink-mute">кабинет покупателя</p>
          </div>
        </div>
        <span className="shrink-0 -rotate-2 rounded border-2 border-danger px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-danger">УЧЕБНЫЕ ДАННЫЕ</span>
      </div>
    </div>
  );
}