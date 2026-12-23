import type { Order, OrderStatus } from '../types';
import { isInvoiceAvailable } from '../utils/statusConfig';
import { formatCurrency } from '../utils/formatCurrency';
import { publicUrl } from '../utils/publicUrl';

export default function MobileBar({ order, status }: { order: Order; status: OrderStatus }) {
  const available = isInvoiceAvailable(status);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-soft bg-ink/95 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0 text-paper">
          <p className="text-[10px] uppercase tracking-widest text-paper/60">Итого предварительно</p>
          <p className="truncate font-mono text-lg font-bold tabular">{formatCurrency(order.totalKopecks)}</p>
        </div>
        {available ? (
          <a href={publicUrl(order.invoice.url)} download={order.invoice.filename} className="shrink-0 rounded-lg bg-pipe px-4 py-2.5 text-sm font-extrabold text-white shadow-card active:scale-95">Скачать счёт</a>
        ) : (
          <span className="shrink-0 rounded-lg bg-paper/10 px-4 py-2.5 text-xs font-bold text-paper/70">Счёт не готов</span>
        )}
      </div>
    </div>
  );
}