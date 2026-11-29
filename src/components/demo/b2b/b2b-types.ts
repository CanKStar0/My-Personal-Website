import type { B2BWunderProduct } from "@/lib/wunder-demo";

export type UserRole = "guest" | "dealer" | "admin";

export interface B2BDealerAccount {
  id: string;
  companyName: string;
  username: string;
  role: "dealer" | "admin";
  discountPercent: number;
  balance: number;
  creditLimit: number;
  city: string;
}

export interface B2BCartItem {
  product: B2BWunderProduct;
  qty: number;
}

export interface B2BOrderLine {
  wunder_code: string;
  category_label: string;
  qty: number;
  unit_net_price: number;
  line_total: number;
}

export interface B2BOrderRecord {
  id: string;
  date: string;
  dealerName: string;
  itemCount: number;
  subtotal: number;
  vat: number;
  total: number;
  status: "Hazırlanıyor" | "Kargoda" | "Teslim Edildi";
  lines?: B2BOrderLine[];
  note?: string;
}

export interface CustomXrefEntry {
  kind: "OEM" | "RAKIP";
  brand: string;
  code: string;
}

export interface ProductOverride {
  list_price?: number;
  stock_count?: number;
  subtitle?: string;
}

export const DEFAULT_DEALERS: B2BDealerAccount[] = [
  {
    id: "dealer-1",
    companyName: "Yılmaz Oto Parça Ltd.",
    username: "yilmazoto",
    role: "dealer",
    discountPercent: 53.2,
    balance: 14250,
    creditLimit: 150000,
    city: "İstanbul",
  },
  {
    id: "dealer-2",
    companyName: "Anadolu Filtre Market",
    username: "anadolu",
    role: "dealer",
    discountPercent: 48.0,
    balance: 6840,
    creditLimit: 100000,
    city: "Ankara",
  },
  {
    id: "admin-1",
    companyName: "GNR Otomotiv (Yönetici)",
    username: "yusuf",
    role: "admin",
    discountPercent: 55.0,
    balance: 0,
    creditLimit: 500000,
    city: "Merkez",
  },
];
