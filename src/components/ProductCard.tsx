import React, { useState } from 'react';
import { Plus, HardDrive, Battery, ShieldCheck, Zap, ShoppingCart, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { TradeInModal } from './TradeInModal';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = React.useState(false);
  const [isTradeInModalOpen, setIsTradeInModalOpen] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 flex flex-col group"
      >
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm uppercase">
              {product.category}
            </span>
            <span className={cn(
              "text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm",
              product.condition === 'Novo' ? "bg-green-500 text-white" : "bg-teal-500 text-white"
            )}>
              {product.condition}
            </span>
          </div>
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-slate-900 font-bold mb-1 line-clamp-1">{product.name}</h3>
          
          {/* Technical Specs Grid */}
          <div className="grid grid-cols-2 gap-2 my-3">
            <div className="flex items-center gap-1.5 text-slate-600">
              <HardDrive className="h-3.5 w-3.5 text-primary" />
              <span className="text-[11px] font-medium">{product.storage}</span>
            </div>
            {product.batteryHealth !== undefined && (
              <div className="flex items-center gap-1.5 text-slate-600">
                <Battery className="h-3.5 w-3.5 text-green-500" />
                <span className="text-[11px] font-medium">Saúde: {product.batteryHealth}%</span>
              </div>
            )}
            {product.faceIdStatus && (
              <div className="flex items-center gap-1.5 text-slate-600">
                <ShieldCheck className={cn("h-3.5 w-3.5", product.faceIdStatus === 'OK' ? "text-primary" : "text-red-500")} />
                <span className="text-[11px] font-medium">FaceID: {product.faceIdStatus}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-slate-600">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-[11px] font-medium">{product.condition}</span>
            </div>
          </div>

          <p className="text-slate-500 text-xs mb-4 line-clamp-2 flex-grow italic">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-50 gap-2">
            <span className="text-lg font-bold text-slate-900">{formatCurrency(product.price)}</span>
            <div className="flex gap-2">
              <button
                onClick={() => setIsTradeInModalOpen(true)}
                className="p-2 rounded-xl bg-black text-white hover:bg-black/90 transition-all text-xs font-bold px-3 flex items-center gap-1.5"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Troca
              </button>
              <button
                onClick={handleAddToCart}
                className={cn(
                  "p-2 rounded-xl transition-all duration-300 flex items-center gap-2",
                  isAdded 
                    ? "bg-green-500 text-white" 
                    : "bg-primary text-white hover:bg-primary/90"
                )}
              >
                {isAdded ? (
                  <span className="text-xs font-bold px-1">Adicionado!</span>
                ) : (
                  <div className="flex items-center gap-1">
                    <ShoppingCart className="h-4 w-4" />
                    <Plus className="h-3 w-3" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
      {isTradeInModalOpen && <TradeInModal product={product} onClose={() => setIsTradeInModalOpen(false)} />}
    </>
  );
};
