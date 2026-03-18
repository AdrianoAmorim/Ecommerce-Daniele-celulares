import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLoading } from '../context/LoadingContext';
import { api } from '../services/api';
import { formatCurrency, formatAddress } from '../lib/utils';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, Copy, MessageCircle, ExternalLink, MapPin, Phone, Plus, Edit2, X, AlertCircle } from 'lucide-react';
import { states, citiesByState } from '../data/locations';

const shippingSchema = z.object({
  fullName: z.string().min(5, 'Nome completo obrigatório'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(10, 'Telefone com DDD obrigatório'),
  address: z.string().optional(),
  city: z.string().optional(),
  zipCode: z.string().optional(),
  deliveryOption: z.enum(['delivery', 'pickup']),
  paymentMethod: z.enum(['credit_card', 'pix']),
}).superRefine((data, ctx) => {
  if (data.deliveryOption === 'delivery') {
    if (!data.address || data.address.length < 10) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Endereço completo obrigatório (mín. 10 caracteres)',
        path: ['address'],
      });
    }
    if (!data.city || data.city.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Cidade obrigatória',
        path: ['city'],
      });
    }
    if (!data.zipCode || data.zipCode.length < 8) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'CEP inválido',
        path: ['zipCode'],
      });
    }
  }
});

const storeAddress = "Rua Exemplo, 123 - Centro, Cidade Exemplo - EX";

type CheckoutForm = z.infer<typeof shippingSchema>;

// Error Boundary Component
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex flex-col items-center justify-center p-8 text-center bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="bg-red-50 p-4 rounded-full mb-4">
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Ops! Algo deu errado.</h2>
          <p className="text-slate-500 mb-6 max-w-md">
            Ocorreu um erro inesperado ao processar seu pedido. Por favor, tente recarregar a página ou entre em contato conosco.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-primary text-white px-8 py-2 rounded-xl font-bold hover:bg-primary/90 transition-all"
          >
            Recarregar Página
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export function Checkout() {
  return (
    <ErrorBoundary>
      <CheckoutContent />
    </ErrorBoundary>
  );
}

function CheckoutContent() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { setIsLoading } = useLoading();
  const navigate = useNavigate();
  const [isFinished, setIsFinished] = React.useState(false);
  const [orderData, setOrderData] = React.useState<CheckoutForm | null>(null);
  const [deliveryFee, setDeliveryFee] = useState(10.00);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [customAddress, setCustomAddress] = useState<{
    address: string;
    city: string;
    zipCode: string;
    state: string;
  } | null>(null);

  const { register, handleSubmit, watch, setValue, trigger, formState: { errors, isValid } } = useForm<CheckoutForm>({
    resolver: zodResolver(shippingSchema),
    mode: 'onChange',
    defaultValues: {
      paymentMethod: 'pix',
      deliveryOption: 'delivery',
      fullName: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: formatAddress(user?.address) || '',
      city: typeof user?.address === 'object' ? user.address.city : 'São Paulo',
      zipCode: typeof user?.address === 'object' ? user.address.zipCode : '',
    }
  });

  useEffect(() => {
    if (user) {
      setValue('fullName', user.name);
      setValue('email', user.email);
      if (user.phone) setValue('phone', user.phone);
      if (user.address && !customAddress) {
        if (typeof user.address === 'object') {
          setValue('address', formatAddress(user.address));
          setValue('city', user.address.city);
          setValue('zipCode', user.address.zipCode);
        }
      }
    }
  }, [user, setValue, customAddress]);

  const selectedPaymentMethod = watch('paymentMethod');
  const selectedDeliveryOption = watch('deliveryOption');

  useEffect(() => {
    setDeliveryFee(selectedDeliveryOption === 'delivery' ? 10.00 : 0.00);
  }, [selectedDeliveryOption]);

  const handleSaveCustomAddress = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newAddress = {
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      zipCode: formData.get('zipCode') as string,
      state: formData.get('state') as string,
    };
    setCustomAddress(newAddress);
    setValue('address', newAddress.address);
    setValue('city', newAddress.city);
    setValue('zipCode', newAddress.zipCode);
    setIsAddressModalOpen(false);
    
    await trigger(['address', 'city', 'zipCode']);
  };

  const onSubmit = async (data: CheckoutForm) => {
    setIsLoading(true);
    try {
      await api.post('/api/orders', {
        items: items.map(i => ({ productId: i.id, quantity: i.quantity })),
        deliveryOption: data.deliveryOption,
        paymentMethod: data.paymentMethod,
      });
      setOrderData(data);
      setIsFinished(true);
      clearCart();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erro ao criar pedido');
    } finally {
      setIsLoading(false);
    }
  };

  const copyPixKey = () => {
    const pixKey = "contato@danielecelulares.com";
    navigator.clipboard.writeText(pixKey);
    alert("Chave PIX copiada!");
  };

  if (isFinished && orderData) {
    const isPix = orderData.paymentMethod === 'pix';
    const whatsappNumber = "5511999999999";
    const whatsappMessage = encodeURIComponent(`Olá! Acabei de realizar um pedido na Daniele Celulares.\n\nNome: ${orderData.fullName}\nTotal: ${formatCurrency(totalPrice + deliveryFee)}\n\nEstou enviando o comprovante em anexo.`);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return (
      <div className="max-w-2xl mx-auto py-12 px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 text-center">
          <div className="bg-green-50 h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Pedido Recebido!</h1>
          <p className="text-slate-500 mb-8 text-lg">
            Recebemos seu pedido com sucesso. Agora falta pouco para seu novo smartphone estar com você!
          </p>

          {isPix && (
            <div className="bg-slate-50 rounded-2xl p-6 mb-8 text-left border border-slate-200">
              <h2 className="text-primary font-bold mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Instruções para Pagamento via PIX
              </h2>
              <p className="text-slate-600 text-sm mb-4">
                Para agilizar o envio, realize o pagamento do valor total e envie o comprovante pelo WhatsApp.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase">Chave PIX (E-mail)</label>
                  <div className="flex items-center gap-2 mt-1">
                    <code className="flex-grow bg-white p-3 rounded-xl border border-slate-200 text-slate-900 font-mono text-sm">
                      contato@danielecelulares.com
                    </code>
                    <button
                      onClick={copyPixKey}
                      className="bg-slate-900 text-white p-3 rounded-xl hover:bg-slate-800 transition-colors"
                      title="Copiar Chave"
                    >
                      <Copy className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-primary uppercase">Valor Total</label>
                  <p className="text-2xl font-black text-slate-900 mt-1">{formatCurrency(totalPrice + deliveryFee)}</p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
                >
                  <MessageCircle className="h-6 w-6" /> Enviar Comprovante via WhatsApp
                </a>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
            >
              Voltar para a Home
            </button>
          </div>
          {!isPix && (
            <div className="bg-amber-50 rounded-2xl p-6 mt-8 text-left border border-amber-100">
              <h2 className="text-amber-900 font-bold mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Próximos Passos
              </h2>
              <p className="text-amber-800 text-sm mb-4">
                Seu pedido foi registrado! O pagamento via cartão será finalizado através do nosso atendimento via WhatsApp para sua maior segurança.
              </p>
              
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
              >
                <MessageCircle className="h-6 w-6" /> Finalizar Pagamento no WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Finalizar Compra</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-6">
          {/* Contact Info */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" /> Informações de Contato
            </h2>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Nome Completo</label>
                  <input {...register('fullName')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
                  {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName.message}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">E-mail</label>
                  <input {...register('email')} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
                  {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Telefone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input {...register('phone')} placeholder="(XX) XXXXX-XXXX" className="w-full pl-9 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Info */}
          {selectedDeliveryOption === 'delivery' && (
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Truck className="h-5 w-5 text-primary" /> Endereço de Entrega
              </h2>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-slate-700">Endereço de Entrega</label>
                  
                  {/* Address Card */}
                  {user?.address && (
                    <div className="relative group">
                      <div className={`p-4 rounded-2xl border-2 transition-all ${!customAddress ? 'border-primary bg-primary/10' : 'border-slate-100'}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3">
                            <div className={`mt-1 p-2 rounded-lg ${!customAddress ? 'bg-primary/20 text-primary' : 'bg-slate-100 text-slate-400'}`}>
                              <MapPin className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 text-sm">Endereço Cadastrado</p>
                              <p className="text-slate-500 text-xs mt-1">{formatAddress(user?.address)}</p>
                            </div>
                          </div>
                          {!customAddress && (
                            <div className="bg-primary text-white p-1 rounded-full">
                              <CheckCircle2 className="h-4 w-4" />
                            </div>
                          )}
                          {customAddress && (
                            <button 
                              type="button"
                              onClick={() => {
                                setCustomAddress(null);
                                if (user?.address) {
                                  setValue('address', formatAddress(user.address));
                                  if (typeof user.address === 'object') {
                                    setValue('city', user.address.city);
                                    setValue('zipCode', user.address.zipCode);
                                  }
                                }
                              }}
                              className="text-xs font-bold text-primary hover:underline"
                            >
                              Selecionar
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Custom Address Card */}
                  {customAddress && (
                    <div className="p-4 rounded-2xl border-2 border-primary bg-primary/10">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-3">
                          <div className="mt-1 p-2 rounded-lg bg-primary/20 text-primary">
                            <Edit2 className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-sm">Outro Endereço</p>
                            <p className="text-slate-500 text-xs mt-1">{customAddress.address}, {customAddress.city}</p>
                            <p className="text-slate-500 text-xs">CEP: {customAddress.zipCode}</p>
                          </div>
                        </div>
                        <div className="bg-primary text-white p-1 rounded-full">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsAddressModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 font-bold text-sm hover:border-primary/50 hover:text-primary transition-all"
                  >
                    <Plus className="h-4 w-4" />
                    {customAddress ? 'Alterar outro endereço' : 'Usar outro endereço'}
                  </button>
                  
                  <input type="hidden" {...register('address')} />
                  <input type="hidden" {...register('city')} />
                  <input type="hidden" {...register('zipCode')} />
                  {errors.address && <p className="text-red-500 text-xs">{errors.address.message}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Delivery Options */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary" /> Opções de Entrega
            </h2>
            <div className="space-y-4">
              {/* Delivery */} 
              <label className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-all ${selectedDeliveryOption === 'delivery' ? 'border-slate-900 bg-slate-50 text-slate-900' : 'border-slate-100 hover:border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <input {...register('deliveryOption')} type="radio" value="delivery" className="hidden" />
                  <Truck className="h-5 w-5" />
                  <span className="font-bold text-sm">Entrega</span>
                </div>
                <span className="font-bold text-sm">+ R$ {deliveryFee.toFixed(2)}</span>
              </label>

              {/* Pickup */}
              <label className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-all ${selectedDeliveryOption === 'pickup' ? 'border-slate-900 bg-slate-50 text-slate-900' : 'border-slate-100 hover:border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <input {...register('deliveryOption')} type="radio" value="pickup" className="hidden" />
                  <MapPin className="h-5 w-5" />
                  <span className="font-bold text-sm">Retirar na Loja</span>
                </div>
                <span className="font-bold text-sm">Grátis</span>
              </label>

              {selectedDeliveryOption === 'pickup' && (
                <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 flex gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-primary font-bold text-sm">Endereço da Loja</h4>
                    <p className="text-slate-800 text-xs mt-1 leading-relaxed">
                      {storeAddress}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" /> Método de Pagamento
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[              
                { id: 'pix', label: 'Pix' },
                { id: 'credit_card', label: 'Cartão de Crédito ou Débito' },
              ].map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center justify-center p-4 border-2 rounded-2xl cursor-pointer transition-all ${selectedPaymentMethod === method.id ? 'border-slate-900 bg-slate-50 text-slate-900' : 'border-slate-100 hover:border-slate-200'}`}
                >
                  <input
                    {...register('paymentMethod')}
                    type="radio"
                    value={method.id}
                    className="hidden"
                  />
                  <span className="font-bold text-sm">{method.label}</span>
                </label>
              ))}
            </div>

            {selectedPaymentMethod === 'pix' && (
              <div className="mt-6 bg-primary/10 border border-primary/20 rounded-2xl p-4 flex gap-3">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-primary font-bold text-sm">Como funciona o pagamento via Pix?</h4>
                  <p className="text-slate-800 text-xs mt-1 leading-relaxed">
                    1. Após clicar em "Confirmar Pedido", você verá nossa chave Pix.<br />
                    2. Realize a transferência do valor total do pedido.<br />
                    3. Envie o comprovante pelo botão do WhatsApp que aparecerá.<br />
                    4. Seu pedido será processado assim que confirmarmos o recebimento.
                  </p>
                </div>
              </div>
            )}

            {selectedPaymentMethod === 'credit_card' && (
              <div className="mt-6 bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-amber-900 font-bold text-sm">Aviso Importante</h4>
                  <p className="text-amber-800 text-xs mt-1">
                    O pagamento do pedido será terminado de concluir via WhatsApp. Nossa equipe entrará em contato ou você poderá nos chamar após finalizar o pedido.
                  </p>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirmar Pedido
          </button>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Seu Pedido</h2>
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <img src={item.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.quantity}x {formatCurrency(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-4 space-y-2">
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Subtotal</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Frete</span>
                <span className={deliveryFee > 0 ? "text-slate-900" : "text-green-600"}>
                  {deliveryFee > 0 ? formatCurrency(deliveryFee) : 'Grátis'}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold text-slate-900 pt-2">
                <span>Total</span>
                <span>{formatCurrency(totalPrice + deliveryFee)}</span>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-slate-400 bg-slate-50 p-3 rounded-xl">
              <ShieldCheck className="h-4 w-4 text-green-500" />
              Pagamento 100% seguro e processado com criptografia.
            </div>
          </div>
        </aside>
      </div>

      {/* Address Modal */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Novo Endereço</h3>
              <button onClick={() => setIsAddressModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <form onSubmit={handleSaveCustomAddress} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Endereço Completo</label>
                <input name="address" required defaultValue={customAddress?.address || ''} placeholder="Rua, número, bairro" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Estado</label>
                  <select name="state" required defaultValue={customAddress?.state || 'SP'} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20">
                    {states.map(s => <option key={s.uf} value={s.uf}>{s.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Cidade</label>
                  <select name="city" required defaultValue={customAddress?.city || 'São Paulo'} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20">
                    {states.map(s => s.uf).flatMap(uf => citiesByState[uf] || []).map(city => <option key={city} value={city}>{city}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">CEP</label>
                <input name="zipCode" required defaultValue={customAddress?.zipCode || ''} placeholder="00000-000" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all mt-4">
                Salvar Endereço
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
