import type { OrderStatus } from '../types';
import { statusConfig, statusOrder } from '../utils/statusConfig';

interface Props { status: OrderStatus; onChange: (s: OrderStatus) => void; }

export default function DemoBar({ status, onChange }: Props) {
  return (
    <div className="sticky top-0 z-30 border-b border-line bg-paper-deep/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-mute">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1" /></svg>
          Демо-режим
        </span>
        <select
          value={status}
          onChange={(e) => onChange(e.target.value as OrderStatus)}
          className="rounded-md border border-line bg-card px-2.5 py-1.5 text-sm font-bold text-ink shadow-sm transition-colors hover:border-pipe"
          aria-label="Переключить состояние заявки"
        >
          {statusOrder.map((id) => <option key={id} value={id}>{statusConfig[id].label}</option>)}
        </select>
        <span className="hidden text-xs text-ink-mute sm:inline">Переключите состояние — кабинет отреагирует как в реальной работе.</span>
      </div>
    </div>
  );
}