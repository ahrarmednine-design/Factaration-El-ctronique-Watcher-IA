import React from 'react';
import { Invoice, InvoiceStatus } from '../types';
import { Eye, FileCheck, AlertCircle, RefreshCw, Send, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

interface InvoiceListProps {
  invoices: Invoice[];
}

const InvoiceList: React.FC<InvoiceListProps> = ({ invoices }) => {
  
  const getStatusBadge = (status: InvoiceStatus) => {
    switch (status) {
      case InvoiceStatus.VALIDATED:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"><FileCheck size={12} className="mr-1" /> Validée TTN</span>;
      case InvoiceStatus.SENT_TTN:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"><Send size={12} className="mr-1" /> Envoyée</span>;
      case InvoiceStatus.REJECTED:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"><AlertCircle size={12} className="mr-1" /> Rejetée</span>;
      case InvoiceStatus.SIGNED:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"><FileCheck size={12} className="mr-1" /> Signée</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">Brouillon</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-lg font-bold text-slate-800">Factures Récentes</h2>
        <div className="flex space-x-3">
          <input 
            type="text" 
            placeholder="Rechercher (Ref, Client, MF)..." 
            className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
          />
          <Link to="/invoices/new" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors">
            <Plus size={16} className="mr-2" /> Nouvelle
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Référence</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Client (MF)</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Montant TTC</th>
              <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Statut TTN</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{invoice.reference}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-900">{invoice.clientName}</div>
                  <div className="text-xs text-slate-500">{invoice.clientMatriculeFiscal}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{invoice.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-slate-800">
                  {invoice.totalTTC.toLocaleString('fr-TN', { style: 'currency', currency: 'TND' })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {getStatusBadge(invoice.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-slate-400 hover:text-blue-600 mx-1">
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
         <span className="text-sm text-slate-500">Affichage de 1 à {invoices.length} sur {invoices.length} résultats</span>
         <div className="flex space-x-2">
            <button className="px-3 py-1 border border-slate-300 rounded text-sm disabled:opacity-50" disabled>Précédent</button>
            <button className="px-3 py-1 border border-slate-300 rounded text-sm disabled:opacity-50" disabled>Suivant</button>
         </div>
      </div>
    </div>
  );
};

export default InvoiceList;