import type { OrderItem } from '../types';
import { formatCurrency } from '../utils/formatCurrency';

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-pipe">
      <path d="M5 4v7a4 4 0 0 0 4 4h10m0 0-4-4m4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Truck() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0">
      <path d="M1 5h13v11H1zM14 9h4l3 3v4h-7z" strokeLinejoin="round" />
      <circle cx="6" cy="18.5" r="1.8" />
      <circle cx="17.5" cy="18.5" r="1.8" />
    </svg>
  );
}

function Badge({ pending }: { pending: boolean }) {
  return pending ? (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-warn-soft px-2 py-1 text-xs font-bold text-warn">
      <span className="h-1.5 w-1.5 rounded-full bg-warn" />Ожидает подбора
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-ok-soft px-2 py-1 text-xs font-bold text-ok">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      Подобрано
    </span>
  );
}

function Supplier({ item }: { item: OrderItem }) {
  if (item.status === 'pending') {
    return (
      <div className="mt-2 rounded-md border border-dashed border-warn/50 bg-warn-soft/60 px-2.5 py-1.5 text-xs font-semibold text-warn">
        Поставщик ещё не подобран — цена и срок появятся после подбора
      </div>
    );
  }
  return (
    <div className="mt-1.5 flex items-start gap-1.5 text-xs text-ink-mute">
      <Arrow />
      <span className="min-w-0">
        {item.supplierName}
        {item.supplierSku && <span className="ml-1.5 whitespace-nowrap rounded bg-paper-deep px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-soft">{item.supplierSku}</span>}
      </span>
    </div>
  );
}

function Eta({ item }: { item: OrderItem }) {
  return (
    <div className="mt-1.5 flex items-start gap-1.5 text-xs text-ink-mute">
      <Truck />
      <span>{item.shippingEta ?? 'срок отгрузки уточняется'}</span>
    </div>
  );
}

export default function ProductTable({ items }: { items: OrderItem[] }) {
  const matched = items.filter((i) => i.status === 'matched').length;
  return (
    <section className="animate-rise d2 overflow-hidden rounded-lg border border-line bg-card shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-paper-deep/50 px-4 sm:px-5 py-4">
        <h2 className="text-base font-extrabold">Товарные позиции</h2>
        <span className="rounded-md bg-steel-soft px-2.5 py-1 font-mono text-xs font-bold text-steel">{matched} из {items.length} подобрано</span>
      </div>

      <div className="hidden md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line bg-paper/60 text-left text-[11px] uppercase tracking-wider text-ink-mute">
              <th className="px-2.5 py-3 font-bold">№</th>
              <th className="px-2.5 py-3 font-bold">Запрошено → предложено</th>
              <th className="px-2.5 py-3 text-right font-bold">Кол-во</th>
              <th className="px-2.5 py-3 text-right font-bold">Цена</th>
              <th className="px-2.5 py-3 text-right font-bold">Сумма</th>
              <th className="px-2.5 py-3 text-right font-bold">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft">
            {items.map((item) => {
              const pending = item.status === 'pending';
              return (
                <tr key={item.id} className={`align-top transition-colors ${pending ? 'bg-warn-soft/40' : 'hover:bg-paper/70'}`}>
                  <td className={`border-l-4 px-2.5 py-3.5 font-mono text-xs text-ink-mute ${pending ? 'border-warn' : 'border-transparent'}`}>{String(item.id).padStart(2, '0')}</td>
                  <td className="min-w-[220px] px-2.5 py-3.5">
                    <p className="font-semibold leading-snug text-ink">{item.clientName}</p>
                    <Supplier item={item} />
                    <Eta item={item} />
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-3.5 text-right font-mono text-[13px] tabular">{item.quantity} {item.unit}</td>
                  <td className="whitespace-nowrap px-2.5 py-3.5 text-right font-mono text-[13px] tabular text-ink-soft">{pending ? <span title="Цена появится после подбора" className="text-ink-mute">—</span> : formatCurrency(item.unitPriceKopecks)}</td>
                  <td className="whitespace-nowrap px-2.5 py-3.5 text-right font-mono text-[13px] font-bold tabular">{pending ? <span title="Не включено в итог" className="font-normal text-ink-mute">—</span> : formatCurrency(item.lineTotalKopecks)}</td>
                  <td className="px-2.5 py-3.5 text-right"><Badge pending={pending} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="md:hidden divide-y divide-line-soft">
        {items.map((item) => {
          const pending = item.status === 'pending';
          return (
            <article key={item.id} className={`p-4 ${pending ? 'bg-warn-soft/40 border-l-4 border-warn' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs text-ink-mute">{String(item.id).padStart(2, '0')}</span>
                <Badge pending={pending} />
              </div>
              <p className="mt-1.5 font-semibold leading-snug">{item.clientName}</p>
              <Supplier item={item} />
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <div><dt className="text-[11px] uppercase tracking-wide text-ink-mute">Кол-во</dt><dd className="font-mono tabular">{item.quantity} {item.unit}</dd></div>
                <div><dt className="text-[11px] uppercase tracking-wide text-ink-mute">Цена</dt><dd className="font-mono tabular">{pending ? '—' : formatCurrency(item.unitPriceKopecks)}</dd></div>
                <div><dt className="text-[11px] uppercase tracking-wide text-ink-mute">Сумма</dt><dd className="font-mono font-bold tabular">{pending ? '—' : formatCurrency(item.lineTotalKopecks)}</dd></div>
                <div><dt className="text-[11px] uppercase tracking-wide text-ink-mute">Отгрузка</dt><dd className="text-xs leading-relaxed text-ink-mute">{item.shippingEta ?? 'уточняется'}</dd></div>
              </dl>
              {pending && <p className="mt-3 rounded-md bg-warn-soft px-2.5 py-1.5 text-xs font-semibold text-warn">Позиция не включена в итог и в счёт.</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}