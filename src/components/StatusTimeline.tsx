import type { OrderStatus } from '../types';
import { statusConfig, statusOrder } from '../utils/statusConfig';

export default function StatusTimeline({ status }: { status: OrderStatus }) {
  const idx = statusOrder.indexOf(status);
  return (
    <section className="animate-rise d2 rounded-lg border border-line bg-card p-5 shadow-card">
      <h2 className="text-base font-extrabold">Путь заявки</h2>
      <p className="mt-0.5 text-xs text-ink-mute">Обработка заявки и оплата отслеживаются отдельно.</p>
      <ol className="mt-4">
        {statusOrder.map((id, i) => {
          const st = statusConfig[id];
          const state = i < idx ? 'done' : i === idx ? 'current' : 'todo';
          return (
            <li key={id} className="relative flex gap-3.5 pb-5 last:pb-0">
              {i < statusOrder.length - 1 && (
                <span className={`absolute left-[11px] top-8 bottom-0 w-1.5 rounded-full ${i < idx ? 'bg-ok' : 'bg-line-soft'}`} />
              )}
              <span className={`relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 font-mono text-xs font-bold ${
                state === 'done' ? 'border-ok bg-ok text-white'
                : state === 'current' ? 'border-pipe bg-pipe text-white animate-pulseRing'
                : 'border-dashed border-line bg-card text-ink-mute'}`}>
                {state === 'done' ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                ) : i + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <p className={`text-sm font-bold ${state === 'todo' ? 'text-ink-mute' : state === 'current' ? 'text-pipe-deep' : 'text-ink'}`}>{st.label}</p>
                {state === 'current' && <p className="mt-1 text-xs leading-relaxed text-ink-mute">{st.description}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}