import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, Smartphone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

export function Navbar() {
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Smartphone className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">Daniele Celulares</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/catalog" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Catálogo</Link>
            
            <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
              <Link to="/cart" className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <Link to="/profile" className="p-2 text-slate-600 hover:text-blue-600 transition-colors">
                    <User className="h-6 w-6" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-slate-600 hover:text-red-600 transition-colors"
                    title="Sair"
                  >
                    <LogOut className="h-6 w-6" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Entrar
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-slate-600">
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn(
        "md:hidden bg-white border-b border-slate-200 transition-all duration-300 ease-in-out",
        isMenuOpen ? "max-h-64 opacity-100 py-4" : "max-h-0 opacity-0 overflow-hidden"
      )}>
        <div className="px-4 space-y-4">
          <Link to="/catalog" className="block text-slate-600 font-medium" onClick={() => setIsMenuOpen(false)}>Catálogo</Link>
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="block text-slate-600 font-medium" onClick={() => setIsMenuOpen(false)}>Meu Perfil</Link>
              <button onClick={handleLogout} className="block text-red-600 font-medium">Sair</button>
            </>
          ) : (
            <Link to="/login" className="block bg-blue-600 text-white px-4 py-2 rounded-lg text-center font-medium" onClick={() => setIsMenuOpen(false)}>Entrar</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
