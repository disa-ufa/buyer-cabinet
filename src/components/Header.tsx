import type { Order, OrderStatus } from '../types';
import { statusConfig, isPaid } from '../utils/statusConfig';
import { formatCurrency } from '../utils/formatCurrency';

interface Props { order: Order; status: OrderStatus; }

export default function Header({ order, status }: Props) {
  const s = statusConfig[status];
  const paid = isPaid(status);
  const pct = Math.round((order.processedCount / order.totalCount) * 100);
  const pending = order.totalCount - order.processedCount;

  return (
    <header className="bg-ink text-paper">
      <div className="h-1.5 bg-gradient-to-r from-pipe via-pipe-ring to-steel" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="animate-rise">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/60">Заявка на товары · обработка и счёт</p>
            <h1 className="mt-2 font-mono text-3xl sm:text-4xl font-bold tracking-tight">№ {order.number}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-bold shadow-card ${s.badge}`}>
                <span className={`h-2 w-2 rounded-full ${s.dot}`} />{s.label}
              </span>
              <span className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-semibold ${paid ? 'bg-ok/25 text-ok-soft' : 'bg-warn/25 text-warn-soft'}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
                Оплата: {paid ? 'получена' : 'не оплачено'}
              </span>
            </div>
            <div className="mt-4 max-w-xs">
              <div className="flex justify-between text-xs text-paper/70">
                <span>Подобрано позиций</span>
                <span className="font-mono font-semibold">{order.processedCount}/{order.totalCount}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-paper/15">
                <div className="h-full rounded-full bg-gradient-to-r from-pipe to-pipe-ring transition-all duration-700" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
          <div className="animate-rise d2 lg:text-right">
            <p className="text-[11px] font-bold uppercase tracking-widest text-paper/60">Сумма по оценённым позициям</p>
            <p className="mt-1 font-mono text-3xl sm:text-4xl font-bold tabular">{formatCurrency(order.totalKopecks)}</p>
            <p className="mt-1 text-xs text-paper/60">предварительно · {pending} позиция ждёт подбора</p>
          </div>
        </div>
      </div>
    </header>
  );
}