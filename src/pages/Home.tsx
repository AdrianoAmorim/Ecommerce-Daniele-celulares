import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, ShieldCheck, Truck, Clock, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.get<{ data: Product[] }>('/api/products?limit=4')
      .then(res => setFeaturedProducts(res.data))
      .catch(() => {});
  }, []);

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

      {/* Creative Promo Section */}
      <section className="relative bg-slate-950 rounded-[2.5rem] overflow-hidden p-8 md:p-16">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute top-[-20%] right-[-20%] w-[80%] h-[80%] bg-primary rounded-full blur-[120px]" />
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
                Premium Selection
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-[0.9] tracking-tight mb-6">
                MAIS QUE UMA LOJA, <br />
                <span className="text-primary">UM ESTILO DE VIDA.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                Na D Imports, não apenas vendemos tecnologia. Entregamos a ferramenta que conecta você ao mundo, com a exclusividade e o suporte que você merece.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Clientes Satisfeitos', value: '5k+' },
                { label: 'Anos de Mercado', value: '8+' },
              ].map((stat, i) => (
                <div key={i} className="border-l border-slate-800 pl-4">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center bg-white text-black px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-500 group"
              >
                Explorar Coleção 
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative z-20"
            >
              <img
                src="https://picsum.photos/seed/iphone-premium/800/1000"
                alt="Premium Smartphone"
                className="rounded-3xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-3xl shadow-2xl rotate-3 hidden md:block">
                <ShieldCheck className="h-10 w-10 text-white mb-2" />
                <div className="text-white font-bold text-lg leading-tight">Garantia <br/> Total D Imports</div>
              </div>
            </motion.div>
            
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-32 h-32 border border-primary/30 rounded-full animate-pulse" />
            <div className="absolute top-20 -right-20 w-64 h-64 border border-white/5 rounded-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
