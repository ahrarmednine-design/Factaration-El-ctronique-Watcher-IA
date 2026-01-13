export enum InvoiceStatus {
  DRAFT = 'BROUILLON',
  SIGNED = 'SIGNÉE',
  SENT_TTN = 'ENVOYÉE_TTN',
  VALIDATED = 'VALIDÉE',
  REJECTED = 'REJETÉE'
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  tvaRate: number; // 7, 13, 19
}

export interface Invoice {
  id: string;
  reference: string;
  date: string;
  dueDate: string;
  clientId: string;
  clientName: string;
  clientMatriculeFiscal: string; // MF
  items: InvoiceItem[];
  timbreFiscal: number; // Usually 1.000 TND
  totalHT: number;
  totalTVA: number;
  totalTTC: number;
  status: InvoiceStatus;
  qrCodeData?: string;
  ttnReference?: string; // ID returned by government platform
}

export interface Client {
  id: string;
  name: string;
  address: string;
  matriculeFiscal: string;
  registreCommerce: string;
}

export interface DashboardStats {
  totalRevenue: number;
  pendingInvoices: number;
  validatedInvoices: number;
  rejectedInvoices: number;
}
