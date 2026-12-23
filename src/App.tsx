import { useState } from 'react';
import type { Order, OrderStatus } from './types';
import orderData from './data/order.json';
import TopBar from './components/TopBar';
import Header from './components/Header';
import DemoBar from './components/DemoBar';
import NextStepBanner from './components/NextStepBanner';
import ProductTable from './components/ProductTable';
import OrderSummary from './components/OrderSummary';
import StatusTimeline from './components/StatusTimeline';
import InvoiceButton from './components/InvoiceButton';
import CustomerInfo from './components/CustomerInfo';
import MobileBar from './components/MobileBar';

const order = orderData as Order;

export default function App() {
  const [status, setStatus] = useState<OrderStatus>('invoice_ready');
  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      <TopBar />
      <Header order={order} status={status} />
      <DemoBar status={status} onChange={setStatus} />
      <main className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          <NextStepBanner status={status} />
          <ProductTable items={order.items} />
          <OrderSummary order={order} />
        </div>
        <div className="space-y-6">
          <StatusTimeline status={status} />
          <InvoiceButton order={order} status={status} />
          <CustomerInfo order={order} />
        </div>
      </main>
      <footer className="border-t border-line bg-card/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Прототип кабинета покупателя · данные статические, бэкенд не подключён.</p>
          <p className="font-bold text-warn">Все реквизиты и документы учебные — не для реальных платежей.</p>
        </div>
      </footer>
      <MobileBar order={order} status={status} />
    </div>
  );
}