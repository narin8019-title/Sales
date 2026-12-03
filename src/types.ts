export type Language = 'th' | 'en' | 'my';

export type TabKey = 'products' | 'quotation';

export type ProductCategory = 'fresh' | 'offal' | 'roasted';

export type QuotationFormMode = 'price-sheet' | 'order-quote';

export interface Product {
  id: string;
  name: string;
  pack: string;
  size: string;
  priceKg: number;
  packKg: number;
  cat: ProductCategory;
  img: string;
  priceTrend?: 'up' | 'down';
}

export interface QuotationItem {
  id: string;
  qty: number;
  customPriceKg?: number;
}

export interface QuotationMeta {
  docNo: string;
  docTitle: string;
  customerName: string;
  validRange: string;
  issueDate: string;
}

export interface SavedQuotation {
  id: string;
  mode: QuotationFormMode;
  docNo: string;
  docTitle: string;
  customerName: string;
  validRange: string;
  issueDate: string;
  items: QuotationItem[];
  grandTotal: number;
  totalPacks: number;
  savedAt: string;
}

export interface UserAccount {
  email: string;
}
