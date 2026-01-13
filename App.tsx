import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import InvoiceList from './components/InvoiceList';
import InvoiceForm from './components/InvoiceForm';
import { MOCK_INVOICES } from './constants';
import { Invoice } from './types';

function App() {
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);

  const handleCreateInvoice = (newInvoice: Invoice) => {
    setInvoices([newInvoice, ...invoices]);
  };

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard invoices={invoices} />} />
          <Route path="/invoices" element={<InvoiceList invoices={invoices} />} />
          <Route path="/invoices/new" element={<InvoiceForm onSave={handleCreateInvoice} />} />
          <Route path="/settings" element={<div className="p-4 text-slate-500">Paramètres (Non implémenté dans la démo)</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;