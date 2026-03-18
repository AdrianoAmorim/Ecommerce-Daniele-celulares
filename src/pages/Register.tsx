import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { User } from '../types';
import { Smartphone, Mail, Lock, User as UserIcon, ArrowRight, Loader2, Phone } from 'lucide-react';
import { states, citiesByState } from '../data/locations';

const registerSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(10, 'Telefone com DDD obrigatório'),
  street: z.string().min(3, 'Rua/Avenida obrigatória'),
  number: z.string().min(1, 'Número obrigatório'),
  neighborhood: z.string().min(3, 'Bairro obrigatório'),
  city: z.string().min(1, 'Cidade obrigatória'),
  state: z.string().min(2, 'Estado obrigatório'),
  zipCode: z.string().min(8, 'CEP inválido'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
  confirmPassword: z.string().min(6, 'A confirmação deve ter pelo menos 6 caracteres'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

export function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { state: 'SP' }
  });

  const selectedState = watch('state');

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.post<{ token: string; user: User }>('/api/auth/customer/register', {
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
        address: {
          street: data.street,
          number: data.number,
          neighborhood: data.neighborhood,
          city: data.city,
          state: data.state,
          zipCode: data.zipCode,
        },
      });
      login(res.token, res.user);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar conta');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <div className="text-center mb-8">
          <div className="bg-blue-50 h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Smartphone className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Crie sua conta</h1>
          <p className="text-slate-500">Junte-se à Daniele Celulares</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Nome Completo</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                {...register('name')}
                type="text"
                placeholder="João Silva"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            {errors.name && <p className="text-red-500 text-xs ml-1">{errors.name.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                {...register('email')}
                type="email"
                placeholder="seu@email.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs ml-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Telefone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                {...register('phone')}
                type="text"
                placeholder="(XX) XXXXX-XXXX"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs ml-1">{errors.phone.message}</p>}
          </div>

          <div className="space-y-4 border-t border-slate-100 pt-4 mt-4">
            <h3 className="font-semibold text-slate-900">Endereço</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1 col-span-2">
                <input {...register('street')} placeholder="Rua/Avenida" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                {errors.street && <p className="text-red-500 text-xs">{errors.street.message}</p>}
              </div>
              <div className="space-y-1">
                <input {...register('number')} placeholder="Número" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                {errors.number && <p className="text-red-500 text-xs">{errors.number.message}</p>}
              </div>
              <div className="space-y-1">
                <input {...register('neighborhood')} placeholder="Bairro" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                {errors.neighborhood && <p className="text-red-500 text-xs">{errors.neighborhood.message}</p>}
              </div>
              <div className="space-y-1">
                <select {...register('state')} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <option value="">Selecione o Estado</option>
                  {states.map(s => <option key={s.uf} value={s.uf}>{s.name}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <select {...register('city')} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" disabled={!selectedState}>
                  <option value="">Selecione a Cidade</option>
                  {(citiesByState[selectedState] || []).map(city => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>
              <div className="space-y-1 col-span-2">
                <input {...register('zipCode')} placeholder="CEP" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                {errors.zipCode && <p className="text-red-500 text-xs">{errors.zipCode.message}</p>}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                {...register('password')}
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            {errors.password && <p className="text-red-500 text-xs ml-1">{errors.password.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 ml-1">Confirmar Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                {...register('confirmPassword')}
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-xs ml-1">{errors.confirmPassword.message}</p>}
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-xl">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-70 mt-4"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>Criar Conta <ArrowRight className="h-5 w-5" /></>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-500">
          Já tem uma conta?{' '}
          <button onClick={() => navigate('/login')} className="text-blue-600 font-bold hover:underline">
            Faça login
          </button>
        </div>
      </div>
    </div>
  );
}
