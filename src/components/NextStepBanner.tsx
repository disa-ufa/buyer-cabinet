import type { OrderStatus } from '../types';
import { statusConfig } from '../utils/statusConfig';

export default function NextStepBanner({ status }: { status: OrderStatus }) {
  const s = statusConfig[status];
  const act = s.buyerAction !== null;
  return (
    <div className={`animate-rise d1 rounded-lg border p-4 sm:p-5 shadow-card ${act ? 'border-pipe/40 bg-pipe-soft' : 'border-line bg-card'}`}>
      <div className="flex gap-3">
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-white ${act ? 'bg-pipe' : 'bg-steel'}`}>
          {act ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 8v5m0 3.5v.5M12 3l9 17H3l9-17z" strokeLinejoin="round" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="9" /><path d="M12 8v4l3 2" strokeLinecap="round" /></svg>
          )}
        </span>
        <div className="min-w-0">
          <p className="font-extrabold">{act ? 'Требуется ваше действие' : 'Что происходит сейчас'}</p>
          <p className="mt-0.5 text-sm text-ink-soft">{s.description}</p>
          <p className="mt-1.5 text-sm text-ink-mute"><span className="font-bold text-ink">Дальше:</span> {s.next}</p>
          {act && <p className="mt-2 inline-flex rounded-md bg-pipe px-2.5 py-1 text-xs font-bold text-white">{s.buyerAction}</p>}
        </div>
      </div>
    </div>
  );
}