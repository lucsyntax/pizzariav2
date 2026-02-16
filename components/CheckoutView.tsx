
import React, { useState } from 'react';
import { CartItem, AppView } from '../types';

interface CheckoutViewProps {
  items: CartItem[];
  total: number;
  onBack: () => void;
  onComplete: (paymentMethod: string, address: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  address: string;
  onNavigate: (view: AppView) => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ items, total, onBack, onComplete, onUpdateQty, address, onNavigate }) => {
  const [cutleryQty, setCutleryQty] = useState(1);
  const [paymentType, setPaymentType] = useState<'entrega' | 'online'>('online');
  const [selectedMethod, setSelectedMethod] = useState('Cartão');
  const [cashChange, setCashChange] = useState('');
  const [isCashSelected, setIsCashSelected] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const deliveryFee = 5.00;
  const finalTotal = total + deliveryFee;

  const paymentMethods = {
    entrega: ['Pix', 'Cartão', 'Dinheiro'],
    online: ['Pix', 'Cartão']
  };

  const handleMethodChange = (method: string) => {
    setSelectedMethod(method);
    setIsCashSelected(method === 'Dinheiro');
  };

  const handleBackAttempt = () => {
    setShowExitConfirm(true);
  };

  return (
    <div className="flex flex-col min-h-full pb-32 animate-in slide-in-from-bottom duration-500">
      {/* Back Header */}
      <div className="flex items-center gap-4 py-4 mb-2">
        <button onClick={handleBackAttempt} className="text-white hover:text-red-500 transition-colors w-10 h-10 flex items-center justify-center bg-[#1E1E1E] rounded-none border border-white/5 active:scale-90 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-xl font-bold uppercase tracking-wider text-white">Conclusão de Pedido</h1>
      </div>

      {/* Delivery Summary */}
      <div className="bg-[#1E1E1E] border border-white/10 p-6 mb-6 shadow-xl shadow-black/20 text-white">
        <h2 className="text-xs font-bold mb-2 uppercase tracking-widest text-gray-400">
          Previsão de Entrega: <span className="text-white">24 minutos</span>
        </h2>
        <div className="flex justify-between items-start border-t border-white/5 pt-4">
          <div>
            <span className="text-[10px] uppercase text-gray-500 font-bold block mb-1">Endereço de Entrega</span>
            <p className="font-medium text-white text-sm truncate mr-2">{address}</p>
          </div>
          <button 
            onClick={() => onNavigate('address_selection')}
            className="text-white/60 text-[10px] uppercase font-bold whitespace-nowrap border border-white/10 px-3 py-1 hover:bg-white/5 transition-colors"
          >
            Alterar
          </button>
        </div>
      </div>

      {/* Cart Items List */}
      <div className="space-y-4 mb-8">
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-4 bg-[#1E1E1E] p-4 border border-white/5">
            <img src={item.image} className="w-16 h-16 grayscale opacity-80 object-cover" alt={item.name} />
            <div className="flex-1">
              <h4 className="font-bold text-sm tracking-wide text-white">{item.name}</h4>
              <p className="text-white/60 font-medium text-xs">R$ {item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-2 py-1">
              <button onClick={() => onUpdateQty(item.id, -1)} className="text-gray-400 hover:text-white font-bold text-lg px-1">-</button>
              <span className="text-sm font-medium min-w-[1rem] text-center text-white">{item.quantity}</span>
              <button onClick={() => onUpdateQty(item.id, 1)} className="text-gray-400 hover:text-white font-bold text-lg px-1">+</button>
            </div>
          </div>
        ))}

        {/* Cutlery Option */}
        <div className="flex items-center gap-4 bg-[#1E1E1E] p-4 border border-white/5">
          <div className="bg-white/5 p-3">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-white uppercase tracking-wide">Talheres</h4>
            <p className="text-[10px] text-gray-500 uppercase">Solicitação opcional</p>
          </div>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-2 py-1">
            <button onClick={() => setCutleryQty(Math.max(0, cutleryQty - 1))} className="text-gray-400 hover:text-white font-bold text-lg px-1">-</button>
            <span className="text-sm font-medium min-w-[1rem] text-center text-white">{cutleryQty}</span>
            <button onClick={() => setCutleryQty(cutleryQty + 1)} className="text-gray-400 hover:text-white font-bold text-lg px-1">+</button>
          </div>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="bg-[#1E1E1E] p-6 mb-8 border border-white/5">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Método de Pagamento</h3>
        
        <div className="flex gap-2 mb-6">
          <button 
            onClick={() => { setPaymentType('online'); setSelectedMethod('Cartão'); setIsCashSelected(false); }}
            className={`flex-1 py-3 font-bold text-xs uppercase tracking-wider transition-all border ${paymentType === 'online' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-500 border-white/10 hover:border-white/30'}`}
          >
            Pagamento Online
          </button>
          <button 
            onClick={() => { setPaymentType('entrega'); setSelectedMethod('Cartão'); setIsCashSelected(false); }}
            className={`flex-1 py-3 font-bold text-xs uppercase tracking-wider transition-all border ${paymentType === 'entrega' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-500 border-white/10 hover:border-white/30'}`}
          >
            Pagamento na Entrega
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {paymentMethods[paymentType].map(method => (
            <button
              key={method}
              onClick={() => handleMethodChange(method)}
              className={`px-4 py-2 text-xs font-bold uppercase transition-all border ${selectedMethod === method ? 'border-white bg-white/10 text-white' : 'border-white/5 bg-transparent text-gray-500 hover:border-white/20'}`}
            >
              {method}
            </button>
          ))}
        </div>

        {isCashSelected && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-300 bg-black/20 p-4 border border-white/5">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Necessita de troco? Informe o valor:</p>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white font-bold text-xs">R$</span>
              <input 
                type="number" 
                value={cashChange}
                onChange={(e) => setCashChange(e.target.value)}
                placeholder="Ex: 50.00"
                className="w-full bg-black/40 border border-white/10 py-3 pl-10 pr-4 text-sm font-bold text-white outline-none focus:border-white/30"
              />
            </div>
          </div>
        )}
      </div>

      {/* Summary Section */}
      <div className="space-y-3 mb-8 px-2">
        <div className="flex justify-between items-center text-gray-500 text-xs uppercase tracking-wider">
          <span>Subtotal</span>
          <span className="font-bold">R$ {total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center text-xs uppercase tracking-wider">
          <span className="text-gray-500">Taxa de Entrega</span>
          <span className="text-white/80 font-bold">R$ {deliveryFee.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center text-xl font-bold text-white border-y border-white/10 py-4 my-2">
          <span className="uppercase tracking-widest text-sm">Total Estimado</span>
          <span>R$ {finalTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Final Pay Button */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-0 bg-[#121212] border-t border-white/10 z-[90]">
        <button 
          onClick={() => onComplete(`${paymentType === 'online' ? 'Online' : 'Entrega'} - ${selectedMethod}`, address)}
          className="w-full bg-white hover:bg-gray-200 text-black h-16 flex items-center justify-between px-8 transition-all active:bg-gray-300"
        >
          <span className="font-bold text-sm uppercase tracking-widest">Confirmar Pedido</span>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-500 uppercase font-bold">Total</span>
              <span className="text-lg font-bold text-black">R$ {finalTotal.toFixed(2)}</span>
            </div>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </button>
      </div>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setShowExitConfirm(false)} />
          <div className="relative w-full max-w-xs bg-[#121212] border border-white/10 p-8 text-center animate-in zoom-in-95 duration-300">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-4">Cancelar Operação?</h3>
            <p className="text-gray-500 text-xs mb-8 uppercase tracking-wide">O processo atual será interrompido.</p>
            <div className="space-y-3">
              <button 
                onClick={() => setShowExitConfirm(false)}
                className="w-full py-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors"
              >
                Retornar
              </button>
              <button 
                onClick={onBack}
                className="w-full py-4 bg-transparent border border-white/10 text-gray-400 font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutView;
