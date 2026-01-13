import React, { useState, useEffect } from 'react';
import { Invoice, InvoiceItem, InvoiceStatus } from '../types';
import { Plus, Trash2, Save, Send, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { analyzeInvoiceCompliance } from '../services/geminiService';
import { MOCK_CLIENTS } from '../constants';
import { useNavigate } from 'react-router-dom';

interface InvoiceFormProps {
  onSave: (invoice: Invoice) => void;
}

const InvoiceForm: React.FC<InvoiceFormProps> = ({ onSave }) => {
  const navigate = useNavigate();
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: '', quantity: 1, unitPrice: 0, tvaRate: 19 }
  ]);
  const [selectedClientId, setSelectedClientId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [reference, setReference] = useState(`FACT-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`);
  
  // AI Feedback State
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Totals
  const [totals, setTotals] = useState({ ht: 0, tva: 0, ttc: 0 });
  const timbreFiscal = 1.000;

  useEffect(() => {
    const ht = items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
    const tva = items.reduce((acc, item) => acc + (item.quantity * item.unitPrice * (item.tvaRate / 100)), 0);
    setTotals({
      ht,
      tva,
      ttc: ht + tva + timbreFiscal
    });
  }, [items]);

  const handleAddItem = () => {
    setItems([...items, { id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0, tvaRate: 19 }]);
  };

  const handleRemoveItem = (id: string) => {
    if(items.length > 1) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleAiCheck = async () => {
    const client = MOCK_CLIENTS.find(c => c.id === selectedClientId);
    if (!client) {
      setAiFeedback("Veuillez sélectionner un client d'abord.");
      return;
    }
    
    setIsAnalyzing(true);
    const mockInvoice: Invoice = {
      id: 'temp',
      reference,
      date,
      dueDate,
      clientId: client.id,
      clientName: client.name,
      clientMatriculeFiscal: client.matriculeFiscal,
      items,
      timbreFiscal,
      totalHT: totals.ht,
      totalTVA: totals.tva,
      totalTTC: totals.ttc,
      status: InvoiceStatus.DRAFT
    };

    const feedback = await analyzeInvoiceCompliance(mockInvoice);
    setAiFeedback(feedback);
    setIsAnalyzing(false);
  };

  const handleSubmit = async (signAndSend: boolean = false) => {
    const client = MOCK_CLIENTS.find(c => c.id === selectedClientId);
    if (!client) return alert("Client requis");

    if (signAndSend) setIsSubmitting(true);

    // Simulate Network Delay for TTN
    if (signAndSend) await new Promise(resolve => setTimeout(resolve, 2000));

    const newInvoice: Invoice = {
      id: Date.now().toString(),
      reference,
      date,
      dueDate,
      clientId: client.id,
      clientName: client.name,
      clientMatriculeFiscal: client.matriculeFiscal,
      items,
      timbreFiscal,
      totalHT: totals.ht,
      totalTVA: totals.tva,
      totalTTC: totals.ttc,
      status: signAndSend ? InvoiceStatus.SENT_TTN : InvoiceStatus.DRAFT,
      ttnReference: signAndSend ? `TTN-${Math.floor(Math.random() * 10000)}` : undefined
    };

    onSave(newInvoice);
    setIsSubmitting(false);
    navigate('/invoices');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
         <h2 className="text-2xl font-bold text-slate-800">Nouvelle Facture</h2>
         <div className="flex space-x-3">
             <button 
               onClick={handleAiCheck}
               className="flex items-center space-x-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"
             >
               <Sparkles size={18} />
               <span>{isAnalyzing ? 'Analyse...' : 'Vérification IA'}</span>
             </button>
         </div>
      </div>

      {aiFeedback && (
        <div className="mb-6 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg flex items-start">
           <div className="flex-shrink-0 text-indigo-500 mt-1">
             <Sparkles size={20} />
           </div>
           <div className="ml-3">
             <h3 className="text-sm font-medium text-indigo-800">Retour de l'Assistant Fiscal</h3>
             <p className="mt-1 text-sm text-indigo-700 whitespace-pre-line">{aiFeedback}</p>
           </div>
           <button onClick={() => setAiFeedback(null)} className="ml-auto text-indigo-400 hover:text-indigo-600">
             ×
           </button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Header Section */}
        <div className="p-8 border-b border-slate-200 bg-slate-50">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Client</label>
                <select 
                  className="w-full border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                >
                  <option value="">Sélectionner un client</option>
                  {MOCK_CLIENTS.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.matriculeFiscal})</option>
                  ))}
                </select>
                {selectedClientId && (
                  <div className="mt-2 text-sm text-slate-500 bg-white p-3 rounded border border-slate-200">
                    <p><strong>MF:</strong> {MOCK_CLIENTS.find(c => c.id === selectedClientId)?.matriculeFiscal}</p>
                    <p><strong>Adresse:</strong> {MOCK_CLIENTS.find(c => c.id === selectedClientId)?.address}</p>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Numéro Facture</label>
                    <input 
                      type="text" 
                      value={reference}
                      onChange={e => setReference(e.target.value)}
                      className="w-full border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                    <input 
                      type="date" 
                      value={date}
                      onChange={e => setDate(e.target.value)}
                      className="w-full border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Échéance</label>
                    <input 
                      type="date" 
                      value={dueDate}
                      onChange={e => setDueDate(e.target.value)}
                      className="w-full border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    />
                 </div>
              </div>
           </div>
        </div>

        {/* Items Section */}
        <div className="p-8">
          <table className="min-w-full divide-y divide-slate-200 mb-6">
            <thead>
              <tr className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                <th className="pb-3 w-1/2">Description</th>
                <th className="pb-3 w-20 text-center">Qté</th>
                <th className="pb-3 w-32 text-right">Prix Unit. (HT)</th>
                <th className="pb-3 w-24 text-center">TVA %</th>
                <th className="pb-3 w-32 text-right">Total HT</th>
                <th className="pb-3 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4">
                    <input 
                      type="text" 
                      value={item.description}
                      onChange={e => updateItem(item.id, 'description', e.target.value)}
                      placeholder="Description du produit ou service"
                      className="w-full border-slate-200 rounded-md focus:border-blue-500 focus:ring-blue-500 p-2 border text-sm"
                    />
                  </td>
                  <td className="py-3 px-2">
                    <input 
                      type="number" 
                      min="1"
                      value={item.quantity}
                      onChange={e => updateItem(item.id, 'quantity', parseFloat(e.target.value))}
                      className="w-full border-slate-200 rounded-md focus:border-blue-500 focus:ring-blue-500 p-2 border text-sm text-center"
                    />
                  </td>
                  <td className="py-3 px-2">
                    <input 
                      type="number" 
                      value={item.unitPrice}
                      onChange={e => updateItem(item.id, 'unitPrice', parseFloat(e.target.value))}
                      className="w-full border-slate-200 rounded-md focus:border-blue-500 focus:ring-blue-500 p-2 border text-sm text-right"
                    />
                  </td>
                  <td className="py-3 px-2">
                    <select 
                      value={item.tvaRate}
                      onChange={e => updateItem(item.id, 'tvaRate', parseFloat(e.target.value))}
                      className="w-full border-slate-200 rounded-md focus:border-blue-500 focus:ring-blue-500 p-2 border text-sm"
                    >
                      <option value="0">0%</option>
                      <option value="7">7%</option>
                      <option value="13">13%</option>
                      <option value="19">19%</option>
                    </select>
                  </td>
                  <td className="py-3 pl-2 text-right text-sm font-medium text-slate-700">
                    {((item.quantity * item.unitPrice) || 0).toFixed(3)}
                  </td>
                  <td className="py-3 pl-2 text-center">
                    <button onClick={() => handleRemoveItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <button onClick={handleAddItem} className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center mb-8">
            <Plus size={16} className="mr-1" /> Ajouter une ligne
          </button>

          {/* Totals Section */}
          <div className="flex justify-end border-t border-slate-200 pt-6">
            <div className="w-full md:w-1/3 space-y-3">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Total HT</span>
                <span>{totals.ht.toFixed(3)} TND</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Total TVA</span>
                <span>{totals.tva.toFixed(3)} TND</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Timbre Fiscal</span>
                <span>{timbreFiscal.toFixed(3)} TND</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-slate-800 border-t border-slate-300 pt-3">
                <span>Total TTC</span>
                <span>{totals.ttc.toFixed(3)} TND</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 flex flex-col md:flex-row justify-end items-center gap-4">
           <button 
             onClick={() => handleSubmit(false)}
             className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors w-full md:w-auto flex items-center justify-center"
           >
             <Save size={18} className="mr-2" />
             Enregistrer Brouillon
           </button>
           <button 
             onClick={() => handleSubmit(true)}
             disabled={isSubmitting}
             className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 w-full md:w-auto flex items-center justify-center disabled:opacity-70"
           >
             {isSubmitting ? (
               <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
             ) : (
               <Send size={18} className="mr-2" />
             )}
             {isSubmitting ? 'Transmission TTN...' : 'Signer & Envoyer TTN'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceForm;