
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';

interface PaymentSelectionViewProps {
  total: number;
  onBack: () => void;
  onPay: (method: string) => void;
  onNavigate: (view: AppView) => void;
  onCompletePayment: () => void;
  address: string;
  onChangeAddress: () => void;
}

const PaymentSelectionView: React.FC<PaymentSelectionViewProps> = ({ 
  total, 
  onBack, 
  onNavigate,
  onCompletePayment,
  address, 
  onChangeAddress 
}) => {
  const [selectedMethod, setSelectedMethod] = useState('mastercard');
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'success'>('idle');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // New Card State
  const [cardNumber, setCardNumber] = useState('');
  const [cardBrand, setCardBrand] = useState<'visa' | 'mastercard' | 'unknown'>('unknown');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const methods = [
    { id: 'mastercard', name: 'Master Card', details: '******** 8463', icon: 'https://cdn-icons-png.flaticon.com/512/349/349228.png' },
  ];

  const delivery = 6.00;
  const tax = 2.00;
  const finalTotal = total + delivery + tax - discount;

  useEffect(() => {
    if (cardNumber.startsWith('4')) {
      setCardBrand('visa');
    } else if (cardNumber.startsWith('5')) {
      setCardBrand('mastercard');
    } else {
      setCardBrand('unknown');
    }
  }, [cardNumber]);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'PIZZA10') {
      setDiscount(10);
    }
    setShowCouponModal(false);
  };

  const handleStartPayment = () => {
    setPaymentState('processing');
    setTimeout(() => {
      onCompletePayment();
      setPaymentState('success');
    }, 1200); // Slightly longer for "premium" processing feel
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#121212] text-white animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="px-6 py-6 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 bg-[#1E1E1E] rounded-xl flex items-center justify-center border border-white/5 active:scale-90 transition-transform">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-lg font-bold uppercase tracking-wider">Pagamento</h2>
        <div className="w-10 h-10"></div>
      </div>

      <div className="px-6 space-y-6 pb-32 overflow-y-auto">
        {/* Payment Methods Card */}
        <div className="bg-[#1E1E1E] rounded-[2.5rem] p-6 border border-white/5 shadow-xl">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Métodos de Pagamento</h3>
          <div className="space-y-6">
            {methods.map((method) => (
              <div 
                key={method.id} 
                className="flex items-center justify-between cursor-pointer group"
                onClick={() => setSelectedMethod(method.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-10 bg-white/5 rounded-lg flex items-center justify-center p-2 group-hover:bg-white/10 transition-colors">
                    <img src={method.icon} alt={method.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">{method.name}</h4>
                    {method.details && <p className="text-gray-500 text-[10px] font-medium">{method.details}</p>}
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${selectedMethod === method.id ? 'bg-white border-white' : 'border-gray-700'}`}>
                  {selectedMethod === method.id && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setShowAddCardModal(true)}
            className="w-full mt-8 py-4 border border-dashed border-white/10 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            <span className="text-lg">+</span> Incluir Novo Cartão
          </button>
        </div>

        {/* Delivery Address Card */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Endereço de Entrega</h3>
          <div 
            onClick={onChangeAddress}
            className="bg-[#1E1E1E] rounded-[2rem] p-5 border border-white/5 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-all duration-200 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="font-bold text-xs truncate max-w-[180px] uppercase tracking-wide">{address}</h4>
                <p className="text-gray-500 text-[10px] font-medium uppercase">Clique para alterar</p>
              </div>
            </div>
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-[#1E1E1E] rounded-[2.5rem] p-7 border border-white/5 shadow-xl">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Detalhamento de Custos</h3>
          <div className="space-y-4">
            <div className="flex justify-between text-sm uppercase tracking-wide">
              <span className="text-gray-500 font-medium">Produtos</span>
              <span className="font-bold">R$ {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm uppercase tracking-wide">
              <span className="text-gray-500 font-medium">Taxa de Entrega</span>
              <span className="font-bold text-green-500">R$ {delivery.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm uppercase tracking-wide">
                <span className="text-gray-500 font-medium">Desconto Aplicado</span>
                <span className="font-bold text-white">- R$ {discount.toFixed(2)}</span>
              </div>
            )}
            <div className="pt-6 mt-2 border-t border-dashed border-white/10 flex justify-between items-center">
              <span className="font-bold text-lg uppercase tracking-wider">Valor Total</span>
              <span className="text-white font-bold text-2xl">R$ {finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pay Now Button */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-[#121212]/95 backdrop-blur-xl border-t border-white/5 z-[90]">
        <button 
          onClick={handleStartPayment}
          disabled={paymentState !== 'idle'}
          className={`w-full text-black h-16 rounded-[1.5rem] font-bold text-xs uppercase tracking-widest active:scale-[0.98] transition-all shadow-2xl ${paymentState === 'idle' ? 'bg-white hover:bg-gray-200' : 'bg-gray-700 text-gray-400'}`}
        >
          {paymentState === 'processing' ? 'PROCESSANDO...' : 'Confirmar Pagamento'}
        </button>
      </div>

      {/* Processing Overlay */}
      {paymentState === 'processing' && (
        <div className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-300">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4" />
            <h3 className="text-xl font-bold tracking-widest uppercase">Processando...</h3>
          </div>
        </div>
      )}

      {/* Success Modal - Unifying navigation buttons */}
      {paymentState === 'success' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" />
          <div className="relative w-full max-w-sm bg-[#121212] rounded-[2rem] p-10 border border-white/10 text-center animate-in zoom-in-95 duration-500 ease-out will-change-transform">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 bg-white/5 rounded-full blur-xl animate-pulse" />
              <div className="relative w-full h-full border border-white/10 flex items-center justify-center">
                 <div className="w-16 h-16 bg-white flex items-center justify-center">
                    <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                 </div>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-4 text-white uppercase tracking-widest">Pagamento Confirmado</h3>
            <p className="text-gray-400 text-xs font-medium leading-relaxed mb-10 uppercase tracking-wide">
              Sua transação foi aprovada e o pedido já está em processamento.
            </p>

            <div className="space-y-3">
              <button 
                onClick={() => onNavigate('home')}
                className="w-full bg-white hover:bg-gray-200 text-black py-4 font-bold text-xs uppercase tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Novo Pedido
              </button>
              <button 
                onClick={() => onNavigate('tracking')}
                className="w-full bg-transparent border border-white/10 hover:bg-white/5 text-white py-4 font-bold text-xs uppercase tracking-widest transition-all active:scale-[0.98]"
              >
                Acompanhar Solicitação
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Card Modal */}
      {showAddCardModal && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowAddCardModal(false)} />
          <div className="relative w-full max-w-md bg-[#1E1E1E] rounded-t-[3rem] p-8 animate-in slide-in-from-bottom duration-300 ease-out will-change-transform">
            <div className="w-12 h-1.5 bg-gray-700 rounded-full mx-auto mb-8" />
            <h3 className="text-2xl font-black mb-6">Adicionar Cartão</h3>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Número do Cartão</label>
                <div className="relative">
                  <input 
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-red-500/50 transition-colors"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    {cardBrand === 'visa' && <img src="https://cdn-icons-png.flaticon.com/512/349/349221.png" className="h-6" />}
                    {cardBrand === 'mastercard' && <img src="https://cdn-icons-png.flaticon.com/512/349/349228.png" className="h-6" />}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Nome no Cartão</label>
                <input 
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="EX: JOÃO DA SILVA"
                  className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-red-500/50 uppercase transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Validade</label>
                  <input 
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="MM/AA"
                    maxLength={5}
                    className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-red-500/50 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">CVV</label>
                  <input 
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    placeholder="***"
                    maxLength={3}
                    className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-red-500/50 transition-colors"
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowAddCardModal(false)}
              className="w-full mt-8 bg-red-600 text-white py-5 rounded-2xl font-black text-sm active:scale-95 transition-all shadow-xl shadow-red-900/20"
            >
              SALVAR CARTÃO
            </button>
          </div>
        </div>
      )}

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowCouponModal(false)} />
          <div className="relative w-full max-w-sm bg-[#1E1E1E] rounded-[2.5rem] p-8 border border-white/10 animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-black mb-2">Cupom de Desconto</h3>
            <p className="text-gray-500 text-xs mb-6 font-medium">Insira seu código promocional abaixo.</p>
            <input 
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Digite aqui..."
              className="w-full bg-black/20 border border-white/5 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-orange-500/50 mb-6 uppercase tracking-wider transition-colors"
              autoFocus
            />
            <div className="flex gap-3">
              <button 
                onClick={() => setShowCouponModal(false)}
                className="flex-1 py-4 bg-white/5 rounded-2xl text-xs font-black hover:bg-white/10 transition-colors"
              >
                CANCELAR
              </button>
              <button 
                onClick={handleApplyCoupon}
                className="flex-1 py-4 bg-orange-500 text-black rounded-2xl text-xs font-black shadow-lg shadow-orange-900/20 active:scale-95 transition-all"
              >
                APLICAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentSelectionView;
