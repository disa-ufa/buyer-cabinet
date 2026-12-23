import type { Order } from '../types';
import { formatCurrency } from '../utils/formatCurrency';

export default function OrderSummary({ order }: { order: Order }) {
  const pending = order.items.filter((i) => i.status === 'pending');
  return (
    <section className="animate-rise d3 rounded-lg border border-line bg-card p-5 sm:p-6 shadow-card">
      <h2 className="text-base font-extrabold">Итог по заявке</h2>
      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex justify-between gap-4"><dt className="text-ink-mute">Подобрано и оценено</dt><dd className="font-mono font-bold tabular">{order.processedCount} поз.</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-ink-mute">Ожидают подбора</dt><dd className="font-mono font-bold tabular text-warn">{pending.length} поз.</dd></div>
      </dl>
      <div className="mt-4 flex items-end justify-between gap-4 border-t-2 border-ink pt-4">
        <span className="text-sm font-bold">Сумма по оценённым позициям</span>
        <span className="font-mono text-2xl sm:text-3xl font-bold tabular">{formatCurrency(order.totalKopecks)}</span>
      </div>
      {pending.length > 0 && (
        <div className="mt-4 rounded-md border border-info/30 bg-info-soft p-3.5 text-sm text-info">
          <p className="font-bold">Итог предварительный и может измениться</p>
          <p className="mt-1 text-xs leading-relaxed">
            {pending.length === 1 ? 'Позиция' : 'Позиции'} {pending.map((p) => `№${p.id}`).join(', ')} ещё {pending.length === 1 ? 'ожидает' : 'ожидают'} подбора.
            После подбора мы добавим её стоимость, пересчитаем итог и обновим счёт.
          </p>
        </div>
      )}
      <p className="mt-3 text-xs text-ink-mute">Отдельное начисление НДС не предусмотрено (учебные данные). {order.processingNote}</p>
    </section>
  );
}