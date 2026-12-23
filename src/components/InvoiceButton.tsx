import type { Order, OrderStatus } from '../types';
import { isInvoiceAvailable, statusConfig } from '../utils/statusConfig';
import { publicUrl } from '../utils/publicUrl';

export default function InvoiceButton({ order, status }: { order: Order; status: OrderStatus }) {
  const available = isInvoiceAvailable(status);
  const hasPending = order.items.some((i) => i.status === 'pending');
  return (
    <section className="animate-rise d3 rounded-lg border border-line bg-card p-5 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-extrabold">Счёт на оплату</h2>
        <span className="rounded bg-paper-deep px-2 py-0.5 font-mono text-xs font-bold text-ink-soft">{order.invoice.number}</span>
      </div>
      <p className="mt-2 text-xs text-ink-mute">Поставщик: ООО «Учебный поставщик» · PDF, ~78 КБ</p>
      {hasPending && available && (
        <p className="mt-3 rounded-md bg-warn-soft px-2.5 py-1.5 text-xs font-semibold text-warn">Счёт предварительный: в него включены только 9 подобранных позиций.</p>
      )}
      {order.invoice.isTraining && (
        <p className="mt-3 rounded-md border border-danger/30 bg-danger-soft px-2.5 py-1.5 text-xs font-semibold text-danger">{order.invoice.note}</p>
      )}
      {available ? (
        <div className="mt-4 space-y-2">
          <a
            href={publicUrl(order.invoice.url)}
            download={order.invoice.filename}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-pipe px-4 py-3 text-sm font-extrabold text-white shadow-card transition-all hover:bg-pipe-deep hover:shadow-lift active:scale-[.98]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Скачать счёт (PDF)
          </a>
          <a href={publicUrl(order.invoice.url)} target="_blank" rel="noreferrer" className="block text-center text-xs font-semibold text-steel underline-offset-2 hover:underline">Открыть предпросмотр в новой вкладке</a>
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-line bg-paper/70 p-3.5 text-center">
          <p className="text-sm font-bold text-ink-mute">Счёт ещё не сформирован</p>
          <p className="mt-1 text-xs text-ink-mute">Появится на этапе «{statusConfig.invoice_ready.label}». Сейчас: «{statusConfig[status].label}».</p>
        </div>
      )}
    </section>
  );
}