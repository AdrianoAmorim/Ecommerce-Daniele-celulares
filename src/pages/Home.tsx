import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, ShieldCheck, Truck, Clock, ArrowRight } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export function Home() {
  const featuredProducts = MOCK_PRODUCTS.filter(p => p.active).slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-blue-600 rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-transparent z-10" />
        <img
          src="https://picsum.photos/seed/techhero/1200/600"
          alt="Hero background"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-20 px-8 py-20 md:py-32 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
          >
            Os Melhores Smartphones do Mercado
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-blue-100 text-lg md:text-xl mb-8 leading-relaxed"
          >
            iPhone, Samsung e Motorola com garantia e procedência. Novos e semi-novos com o melhor preço da região.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 bg-amber-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-amber-600 transition-all shadow-lg hover:shadow-amber-500/20"
            >
              Ver Catálogo <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { icon: ShieldCheck, title: 'Qualidade Garantida', desc: 'Peças testadas e aprovadas' },
          { icon: Truck, title: 'Entrega Rápida', desc: 'Envio em até 24h úteis' },
          { icon: Clock, title: 'Suporte 24/7', desc: 'Atendimento especializado' },
          { icon: Smartphone, title: 'Peças Originais', desc: 'As melhores marcas do mercado' },
        ].map((feature, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="bg-primary/10 p-3 rounded-xl mb-4">
              <feature.icon className="h-8 w-8 text-primary/70" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
            <p className="text-sm text-slate-500">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Destaques da Semana</h2>
            <p className="text-slate-500">Os aparelhos mais procurados pelos nossos clientes</p>
          </div>
          <Link to="/catalog" className="text-teal-700 font-semibold hover:underline flex items-center gap-1">
            Ver tudo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Quer vender seu aparelho?</h2>
          <p className="text-slate-400 text-lg mb-8">
            Pegamos seu celular usado como parte do pagamento na compra de um novo. Avaliação justa e na hora!
          </p>
          <button className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors">
            Solicitar Avaliação
          </button>
        </div>
      </section>
    </div>
  );
}
