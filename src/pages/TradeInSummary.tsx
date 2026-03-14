import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MessageCircle, ArrowLeft, Smartphone, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';

export function TradeInSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, tradeIn } = location.state as { product: Product, tradeIn: { model: string, defects: string[] } };

  const whatsappUrl = `https://wa.me/5511999999999?text=Olá! Gostaria de simular uma troca. Quero comprar um ${product.name} e meu aparelho é um ${tradeIn.model}. Defeitos: ${tradeIn.defects.join(', ')}`;

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 mb-6 hover:text-slate-900">
        <ArrowLeft className="h-5 w-5" /> Voltar
      </button>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Resumo da Simulação</h1>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-50 p-4 rounded-2xl">
            <h3 className="font-bold text-slate-900 mb-2">Produto Desejado</h3>
            <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded-xl mb-2" />
            <p className="font-bold text-lg">{product.name}</p>
            <p className="text-primary font-bold">{formatCurrency(product.price)}</p>
          </div>
          
          <div className="bg-slate-50 p-4 rounded-2xl">
            <h3 className="font-bold text-slate-900 mb-2">Seu Aparelho</h3>
            <p className="font-bold text-lg">{tradeIn.model}</p>
            <div className="mt-2 space-y-1">
              {tradeIn.defects.map(d => <span key={d} className="block text-sm text-slate-600">• {d}</span>)}
            </div>
          </div>
        </div>

        <div className="bg-primary/10 p-6 rounded-2xl mb-8">
          <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
            <AlertCircle className="h-5 w-5" /> Como funciona a avaliação
          </h3>
          <p className="text-slate-800 text-sm">
            Nossa equipe avaliará as informações do seu aparelho e entrará em contato via WhatsApp para confirmar os detalhes e passar o valor da avaliação.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
        >
          <MessageCircle className="h-6 w-6" /> Enviar para WhatsApp
        </a>
      </div>
    </div>
  );
}
