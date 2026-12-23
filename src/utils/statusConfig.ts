import type { StatusInfo, OrderStatus } from '../types';

export const statusOrder: OrderStatus[] = [
  'new', 'processing', 'selection_completed', 'invoice_ready', 'paid', 'shipping', 'completed'
];

export const statusConfig: Record<OrderStatus, StatusInfo> = {
  new: {
    id: 'new', label: 'Принята',
    description: 'Заявка зарегистрирована и стоит в очереди на обработку.',
    next: 'Менеджер приступит к подбору товаров поставщиков.',
    buyerAction: null, badge: 'bg-paper/15 text-paper', dot: 'bg-paper/70'
  },
  processing: {
    id: 'processing', label: 'Подбираем товары',
    description: 'Менеджер подбирает позиции поставщиков, уточняет цены и сроки отгрузки.',
    next: 'Когда позиции будут подобраны, мы сформируем счёт.',
    buyerAction: null, badge: 'bg-pipe text-white', dot: 'bg-white/80'
  },
  selection_completed: {
    id: 'selection_completed', label: 'Подбор завершён',
    description: 'Все позиции согласованы, готовим счёт.',
    next: 'Счёт появится в кабинете в ближайшее время.',
    buyerAction: null, badge: 'bg-steel text-white', dot: 'bg-white/80'
  },
  invoice_ready: {
    id: 'invoice_ready', label: 'Счёт готов',
    description: 'Счёт сформирован по подобранным позициям и доступен для скачивания.',
    next: 'После оплаты передадим заказ в комплектацию и отгрузку.',
    buyerAction: 'Проверьте счёт и оплатите его', badge: 'bg-pipe text-white', dot: 'bg-white/80'
  },
  paid: {
    id: 'paid', label: 'Оплачено',
    description: 'Оплата получена, заказ передан на комплектацию.',
    next: 'Соберём товар и передадим в доставку.',
    buyerAction: null, badge: 'bg-ok text-white', dot: 'bg-white/80'
  },
  shipping: {
    id: 'shipping', label: 'Отгружается',
    description: 'Товар комплектуется и отгружается со склада.',
    next: 'Сообщим дату доставки и документы по отгрузке.',
    buyerAction: null, badge: 'bg-steel text-white', dot: 'bg-white/80'
  },
  completed: {
    id: 'completed', label: 'Выполнена',
    description: 'Заявка закрыта, товар доставлен.',
    next: 'Закрывающие документы доступны в кабинете.',
    buyerAction: null, badge: 'bg-ok text-white', dot: 'bg-white/80'
  }
};

export const isInvoiceAvailable = (s: OrderStatus) => statusOrder.indexOf(s) >= statusOrder.indexOf('invoice_ready');
export const isPaid = (s: OrderStatus) => statusOrder.indexOf(s) >= statusOrder.indexOf('paid');