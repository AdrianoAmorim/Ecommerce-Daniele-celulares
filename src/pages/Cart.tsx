import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

export function Cart() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center">
        <div className="bg-slate-100 h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Seu carrinho está vazio</h1>
        <p className="text-slate-500 mb-8 text-lg">Parece que você ainda não adicionou nenhum produto ao seu carrinho.</p>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          Explorar Catálogo <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
          <ChevronLeft className="h-6 w-6 text-slate-600" />
        </button>
        <h1 className="text-3xl font-bold text-slate-900">Meu Carrinho</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <motion.div
              layout
              key={item.id}
              className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="flex-grow min-w-0">
                <h3 className="font-bold text-slate-900 truncate">{item.name}</h3>
                <p className="text-slate-500 text-sm mb-2">{item.category}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-slate-50 text-slate-600"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-bold text-slate-900 text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-slate-50 text-slate-600"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-600 p-1 transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">{formatCurrency(item.price * item.quantity)}</p>
                <p className="text-xs text-slate-400">{formatCurrency(item.price)} un.</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Resumo do Pedido</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({totalItems} itens)</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Frete</span>
                <span className="text-green-600 font-medium">Grátis</span>
              </div>
              <div className="border-t border-slate-100 pt-4 flex justify-between text-lg font-bold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              Finalizar Compra <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="text-center text-xs text-slate-400 mt-4">
              Ao finalizar, você concorda com nossos termos de serviço.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
