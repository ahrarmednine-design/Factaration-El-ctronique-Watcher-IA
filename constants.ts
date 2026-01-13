import { Invoice, InvoiceStatus } from "./types";

export const MOCK_CLIENTS = [
  { id: '1', name: 'Société Alpha S.A.R.L', address: '123 Av. Habib Bourguiba, Tunis', matriculeFiscal: '1234567/A/M/000', registreCommerce: 'B123456789' },
  { id: '2', name: 'Tech Solutions SA', address: 'Zone Industrielle Sfax', matriculeFiscal: '9876543/B/P/000', registreCommerce: 'B987654321' },
  { id: '3', name: 'Cabinet Architecture Ben Ali', address: 'Les Berges du Lac 2', matriculeFiscal: '1122334/C/N/000', registreCommerce: 'B112233445' },
];

export const MOCK_INVOICES: Invoice[] = [
  {
    id: '101',
    reference: 'FACT-2024-001',
    date: '2024-05-10',
    dueDate: '2024-06-10',
    clientId: '1',
    clientName: 'Société Alpha S.A.R.L',
    clientMatriculeFiscal: '1234567/A/M/000',
    items: [
      { id: 'i1', description: 'Consultation juridique', quantity: 10, unitPrice: 150, tvaRate: 19 },
      { id: 'i2', description: 'Frais de dossier', quantity: 1, unitPrice: 50, tvaRate: 7 },
    ],
    timbreFiscal: 1.000,
    totalHT: 1550.000,
    totalTVA: 288.500,
    totalTTC: 1839.500,
    status: InvoiceStatus.VALIDATED,
    ttnReference: 'TTN-8842-XJ'
  },
  {
    id: '102',
    reference: 'FACT-2024-002',
    date: '2024-05-12',
    dueDate: '2024-06-12',
    clientId: '2',
    clientName: 'Tech Solutions SA',
    clientMatriculeFiscal: '9876543/B/P/000',
    items: [
      { id: 'i3', description: 'Licence Logiciel (Annuel)', quantity: 1, unitPrice: 2500, tvaRate: 19 },
    ],
    timbreFiscal: 1.000,
    totalHT: 2500.000,
    totalTVA: 475.000,
    totalTTC: 2976.000,
    status: InvoiceStatus.SENT_TTN,
    ttnReference: 'TTN-9921-WQ'
  },
  {
    id: '103',
    reference: 'FACT-2024-003',
    date: '2024-05-15',
    dueDate: '2024-06-15',
    clientId: '3',
    clientName: 'Cabinet Architecture Ben Ali',
    clientMatriculeFiscal: '1122334/C/N/000',
    items: [
      { id: 'i4', description: 'Maintenance Serveur', quantity: 5, unitPrice: 200, tvaRate: 19 },
    ],
    timbreFiscal: 1.000,
    totalHT: 1000.000,
    totalTVA: 190.000,
    totalTTC: 1191.000,
    status: InvoiceStatus.DRAFT,
  }
];
