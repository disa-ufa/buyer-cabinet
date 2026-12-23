export interface Payer {
  name: string; inn: string; kpp: string; address: string; email: string;
  isFictional: boolean; note: string;
}
export interface Invoice {
  number: string; filename: string; url: string; isTraining: boolean; note: string;
}
export type ItemStatus = 'matched' | 'pending';
export interface OrderItem {
  id: number; clientName: string; supplierName: string | null; supplierSku: string | null;
  quantity: number; unit: string; unitPriceKopecks: number | null; lineTotalKopecks: number | null;
  shippingEta: string | null; status: ItemStatus;
}
export interface Order {
  number: string; paymentStatus: string; processedCount: number; totalCount: number;
  currency: string; totalKopecks: number; payer: Payer; invoice: Invoice;
  items: OrderItem[]; processingNote: string;
}
export type OrderStatus =
  | 'new' | 'processing' | 'selection_completed' | 'invoice_ready'
  | 'paid' | 'shipping' | 'completed';
export interface StatusInfo {
  id: OrderStatus; label: string; description: string; next: string;
  buyerAction: string | null; badge: string; dot: string;
}