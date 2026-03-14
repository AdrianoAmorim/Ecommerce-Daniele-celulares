import React, { useState } from 'react';
import { X, Smartphone, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

interface TradeInModalProps {
  product: Product;
  onClose: () => void;
}

export const TradeInModal: React.FC<TradeInModalProps> = ({ product, onClose }) => {
  const navigate = useNavigate();
  const [model, setModel] = useState('');
  const [defects, setDefects] = useState<string[]>([]);

  const defectOptions = [
    'Frontal quebrada',
    'FaceId - Off',
    'Saúde da bateria baixa',
    'Problema no carregamento',
    'Câmera com problema'
  ];

  const toggleDefect = (defect: string) => {
    setDefects(prev => prev.includes(defect) ? prev.filter(d => d !== defect) : [...prev, defect]);
  };

  const handleSimulate = () => {
    navigate('/trade-in-summary', { state: { product, tradeIn: { model, defects } } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X className="h-6 w-6" />
        </button>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Simular Troca</h2>
        
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Modelo do seu aparelho</label>
            <input 
              value={model} 
              onChange={(e) => setModel(e.target.value)}
              placeholder="Ex: iPhone 11" 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Defeitos do aparelho</label>
            {defectOptions.map(defect => (
              <button 
                key={defect}
                onClick={() => toggleDefect(defect)}
                className={`w-full text-left p-3 rounded-xl border ${defects.includes(defect) ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
              >
                {defect}
              </button>
            ))}
          </div>

          <button 
            onClick={handleSimulate}
            disabled={!model}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all disabled:opacity-50"
          >
            Simular Troca
          </button>
        </div>
      </div>
    </div>
  );
};
