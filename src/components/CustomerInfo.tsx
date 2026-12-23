import type { Order } from '../types';

export default function CustomerInfo({ order }: { order: Order }) {
  const p = order.payer;
  const rows: Array<[string, string]> = [
    ['Организация', p.name], ['ИНН', p.inn], ['КПП', p.kpp], ['Адрес', p.address], ['Email', p.email]
  ];
  return (
    <section className="animate-rise d4 rounded-lg border border-line bg-card p-5 shadow-card">
      <h2 className="text-base font-extrabold">Реквизиты плательщика</h2>
      <dl className="mt-3 space-y-2.5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 text-sm">
            <dt className="shrink-0 text-ink-mute">{k}</dt>
            <dd className={`text-right font-semibold ${k === 'ИНН' || k === 'КПП' ? 'font-mono tabular' : ''}`}>{v}</dd>
          </div>
        ))}
      </dl>
      {p.isFictional && <p className="mt-3 rounded-md bg-warn-soft px-2.5 py-1.5 text-xs font-semibold text-warn">{p.note}</p>}
    </section>
  );
}