import React from 'react';
import { Smartphone, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Smartphone className="h-6 w-6 text-blue-500" />
              <span className="text-xl font-bold">Daniele Celulares</span>
            </div>
            <p className="text-sm leading-relaxed">
              Sua loja especializada em peças de reposição e acessórios premium para smartphones. Qualidade e confiança para o seu aparelho.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/catalog" className="hover:text-blue-500 transition-colors">Catálogo</a></li>
              <li><a href="/cart" className="hover:text-blue-500 transition-colors">Meu Carrinho</a></li>
              <li><a href="/login" className="hover:text-blue-500 transition-colors">Minha Conta</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                (11) 99999-9999
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-500" />
                contato@danielecelulares.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-blue-500 mt-1" />
                Rua das Peças, 123 - Centro<br />São Paulo - SP
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Siga-nos</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Daniele Celulares. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
