import React, { useEffect, useState } from 'react';
import { Invoice, InvoiceStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, AlertTriangle, FileCheck, Wallet, Sparkles, AlertCircle } from 'lucide-react';
import { generateFinancialSummary } from '../services/geminiService';

interface DashboardProps {
  invoices: Invoice[];
}

const Dashboard: React.FC<DashboardProps> = ({ invoices }) => {
  const [aiSummary, setAiSummary] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  // Calculate stats
  const totalRevenue = invoices.reduce((acc, inv) => acc + (inv.status === InvoiceStatus.VALIDATED ? inv.totalTTC : 0), 0);
  const pendingCount = invoices.filter(inv => inv.status === InvoiceStatus.SENT_TTN || inv.status === InvoiceStatus.DRAFT).length;
  const validatedCount = invoices.filter(inv => inv.status === InvoiceStatus.VALIDATED).length;

  // Chart Data Preparation
  const data = [
    { name: 'Jan', value: 4000 },
    { name: 'Fév', value: 3000 },
    { name: 'Mar', value: 2000 },
    { name: 'Avr', value: 2780 },
    { name: 'Mai', value: 1890 },
    { name: 'Juin', value: 2390 },
  ];

  const pieData = [
    { name: 'Validées', value: validatedCount },
    { name: 'En attente', value: pendingCount },
    { name: 'Rejetées', value: invoices.filter(i => i.status === InvoiceStatus.REJECTED).length },
  ];
  const COLORS = ['#10b981', '#3b82f6', '#ef4444'];

  const handleAiAnalysis = async () => {
    setLoadingAi(true);
    const summary = await generateFinancialSummary(invoices);
    setAiSummary(summary);
    setLoadingAi(false);
  };

  const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
          <Icon size={24} className={color.replace('bg-', 'text-')} />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-sm">
           <span className="text-emerald-500 font-medium flex items-center">
             <TrendingUp size={14} className="mr-1" /> {trend}
           </span>
           <span className="text-slate-400 ml-2">vs mois dernier</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Chiffre d'Affaires (Validé)" 
          value={totalRevenue.toLocaleString('fr-TN', { style: 'currency', currency: 'TND' })} 
          icon={Wallet} 
          color="bg-emerald-500"
          trend="+12.5%"
        />
        <StatCard 
          title="Factures en Attente" 
          value={pendingCount} 
          icon={TrendingUp} 
          color="bg-blue-500"
        />
        <StatCard 
          title="Factures Validées" 
          value={validatedCount} 
          icon={FileCheck} 
          color="bg-purple-500"
        />
        <StatCard 
          title="Factures Rejetées" 
          value={invoices.filter(i => i.status === InvoiceStatus.REJECTED).length} 
          icon={AlertCircle} 
          color="bg-red-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Évolution du CA (6 derniers mois)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`${value} TND`, 'Montant']}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-xl shadow-sm border border-indigo-100 flex flex-col">
          <div className="flex items-center space-x-2 mb-4">
             <div className="p-2 bg-indigo-600 rounded-lg text-white">
                <Sparkles size={20} />
             </div>
             <h3 className="text-lg font-bold text-indigo-900">Assistant IA</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto mb-4 bg-white/50 rounded-lg p-4 text-sm text-slate-700 min-h-[150px]">
            {loadingAi ? (
              <div className="flex items-center justify-center h-full text-indigo-500 animate-pulse">
                Analyse financière en cours...
              </div>
            ) : aiSummary ? (
              <p className="whitespace-pre-line">{aiSummary}</p>
            ) : (
              <p className="text-slate-500 italic">Cliquez sur analyser pour obtenir un aperçu de votre santé financière basé sur vos factures TTN.</p>
            )}
          </div>

          <button 
            onClick={handleAiAnalysis}
            disabled={loadingAi}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-sm disabled:opacity-70"
          >
            {loadingAi ? 'Analyse...' : 'Analyser les Performances'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;