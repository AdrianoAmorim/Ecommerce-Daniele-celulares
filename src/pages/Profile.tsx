import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User as UserIcon, MapPin, Phone, Mail, Save, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { states, citiesByState } from '../data/locations';

export function Profile() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const initialAddress = typeof user?.address === 'object' ? user.address : {
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: 'SP',
    zipCode: '',
  };

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: initialAddress,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      address: { ...prev.address, [name]: value }
    }));
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 bg-white rounded-full shadow-sm hover:bg-slate-50 transition-colors">
              <ArrowLeft className="h-5 w-5 text-slate-600" />
            </Link>
            <h1 className="text-2xl font-bold text-slate-900">Meu Perfil</h1>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
            >
              Editar Perfil
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar / Info Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="h-24 w-24 bg-blue-50 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-inner">
                <UserIcon className="h-12 w-12 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-500 text-sm mb-6">{user.email}</p>
              
              <div className="w-full space-y-4 text-left">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="h-8 w-8 bg-slate-50 rounded-lg flex items-center justify-center">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </div>
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="h-8 w-8 bg-slate-50 rounded-lg flex items-center justify-center">
                    <Phone className="h-4 w-4 text-slate-400" />
                  </div>
                  <span>{user.phone || 'Não informado'}</span>
                </div>
              </div>
            </div>

            {showSuccess && (
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-3 text-emerald-700 animate-in fade-in slide-in-from-top-4 duration-300">
                <CheckCircle className="h-5 w-5" />
                <span className="text-sm font-medium">Perfil atualizado com sucesso!</span>
              </div>
            )}
          </div>

          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Info Section */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <UserIcon className="h-5 w-5 text-blue-600" />
                  Dados Pessoais
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nome Completo</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">WhatsApp / Celular</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  Endereço de Entrega
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">CEP</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.address.zipCode}
                      onChange={handleAddressChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                      placeholder="00000-000"
                    />
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rua / Logradouro</label>
                    <input
                      type="text"
                      name="street"
                      value={formData.address.street}
                      onChange={handleAddressChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Número</label>
                    <input
                      type="text"
                      name="number"
                      value={formData.address.number}
                      onChange={handleAddressChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                    />
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Complemento (opcional)</label>
                    <input
                      type="text"
                      name="complement"
                      value={formData.address.complement}
                      onChange={handleAddressChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Bairro</label>
                    <input
                      type="text"
                      name="neighborhood"
                      value={formData.address.neighborhood}
                      onChange={handleAddressChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estado</label>
                    <select
                      name="state"
                      value={formData.address.state}
                      onChange={handleAddressChange}
                      disabled={!isEditing}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                    >
                      <option value="">Selecione o Estado</option>
                      {states.map(s => <option key={s.uf} value={s.uf}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Cidade</label>
                    <select
                      name="city"
                      value={formData.address.city}
                      onChange={handleAddressChange}
                      disabled={!isEditing || !formData.address.state}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 transition-all font-medium"
                    >
                      <option value="">Selecione a Cidade</option>
                      {(citiesByState[formData.address.state] || []).map(city => <option key={city} value={city}>{city}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                  >
                    <Save className="h-5 w-5" />
                    Salvar Alterações
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        name: user.name,
                        phone: user.phone || '',
                        address: initialAddress,
                      });
                    }}
                    className="flex-1 bg-white text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-50 border border-slate-200 transition-all"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}