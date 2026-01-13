import { GoogleGenAI, Type } from "@google/genai";
import { Invoice } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to check if API key is present (mock check for UI feedback)
export const isAiEnabled = () => !!process.env.API_KEY;

export const analyzeInvoiceCompliance = async (invoice: Invoice): Promise<string> => {
  if (!process.env.API_KEY) return "Clé API manquante. Veuillez configurer l'IA.";

  const invoiceDataStr = JSON.stringify(invoice, null, 2);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Agis comme un expert fiscal tunisien. Analyse cette facture au format JSON.
        Vérifie les points suivants :
        1. Le Matricule Fiscal du client semble-t-il valide (format standard) ?
        2. Les taux de TVA sont-ils cohérents (0, 7, 13, 19) ?
        3. Le calcul du total semble-t-il correct ?
        
        Donne une réponse courte et concise en français (max 3 phrases) avec des recommandations si nécessaire.
        
        Facture :
        ${invoiceDataStr}
      `,
    });
    return response.text || "Aucune analyse disponible.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erreur lors de l'analyse IA. Veuillez réessayer.";
  }
};

export const generateFinancialSummary = async (invoices: Invoice[]): Promise<string> => {
  if (!process.env.API_KEY) return "Clé API manquante.";

  const summaryData = invoices.map(inv => ({
    date: inv.date,
    total: inv.totalTTC,
    status: inv.status
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        En tant qu'assistant financier pour une PME tunisienne, analyse ces données de facturation résumées :
        ${JSON.stringify(summaryData)}
        
        Donne-moi 3 points clés sur la santé financière et le statut des paiements (en français).
      `,
    });
    return response.text || "Impossible de générer le résumé.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erreur de service IA.";
  }
};