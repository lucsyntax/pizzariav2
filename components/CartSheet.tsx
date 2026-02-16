
import React from 'react';
import { CartItem } from '../types';

interface CartSheetProps {
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  total: number;
  isInline?: boolean; // New prop for embedding
}

const CartSheet: React.FC<CartSheetProps> = ({
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
  total,
  isInline = false
}) => {
  const containerClass = isInline
    ? "w-full h-full flex flex-col bg-[#1E1E1E] rounded-[2.5rem]"
    : "fixed inset-0 z-[60] flex items-end justify-center px-0";

  if (isInline) {
     return (
        <div className={containerClass}>
           <h2 className="text-2xl font-bold mb-6 px-6 pt-6 text-white uppercase tracking-wider">Resumo do Pedido</h2>
           <div className="flex-1 overflow-y-auto px-6 custom-scrollbar">
              {items.length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                  <p>Seu carrinho está vazio.</p>
                </div>
              ) : (
                <div className="space-y-4 pb-6">
                  {items.map(item => (
                    <div key={`${item.id}-${JSON.stringify(item.customization)}`} className="flex gap-4 text-white">
                      {/* ... existing item display ... */}
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex-shrink-0 overflow-hidden">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-white line-clamp-1">{item.name}</h4>
                        <div className="flex items-center gap-3 mt-2">
                           <button onClick={() => onUpdateQty(item.id, -1)} className="w-6 h-6 bg-white/10 rounded-lg flex items-center justify-center text-white text-xs hover:bg-white/20">-</button>
                           <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                           <button onClick={() => onUpdateQty(item.id, 1)} className="w-6 h-6 bg-white/10 rounded-lg flex items-center justify-center text-white text-xs hover:bg-white/20">+</button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between py-1">
                         <span className="font-bold text-sm">R$ {(item.price * item.quantity).toFixed(2)}</span>
                                                 <button onClick={() => onRemove(item.id)} className="text-[10px] text-red-500 font-bold uppercase hover:text-red-400">Remover</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
           </div>

           <div className="p-6 border-t border-white/10 mt-auto">
             <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">Total</span>
                <span className="text-2xl font-black text-white">R$ {total.toFixed(2)}</span>
              </div>
              <button
                disabled={items.length === 0}
                onClick={onCheckout}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl transition-all active:scale-95 uppercase tracking-widest shadow-lg shadow-red-900/20"
              >
                Prosseguir para Checkout
              </button>
           </div>
        </div>
     );
  }

  return (
    <div className={containerClass}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#1E1E1E] rounded-t-[2.5rem] p-6 animate-in slide-in-from-bottom duration-300">
         {/* ... (existing mobile implementation) ... */}
         <div className="w-12 h-1.5 bg-gray-600 rounded-full mx-auto mb-6" onClick={onClose} />

           <h2 className="text-xl font-bold mb-6 text-white uppercase tracking-wider">Resumo do Pedido</h2>

           {items.length === 0 ? (
          <div className="py-12 text-center text-gray-500 font-medium">
            Nenhum item selecionado.
          </div>
        ) : (
          <div className="space-y-4 max-h-[50vh] overflow-y-auto mb-6 pr-2">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-4 border-b border-white/5 pb-4 last:border-0">
                <img src={item.image} className="w-16 h-16 rounded-lg object-cover grayscale opacity-80" alt={item.name} />
                <div className="flex-1">
                  <h4 className="font-bold text-sm tracking-wide text-white">{item.name}</h4>
                  <p className="text-white/60 font-medium text-xs">R$ {item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-none border border-white/10 px-3 py-1">
                  <button onClick={() => onUpdateQty(item.id, -1)} className="text-white/60 hover:text-white font-medium text-lg">-</button>
                  <span className="text-sm font-medium min-w-[1rem] text-center text-white">{item.quantity}</span>
                  <button onClick={() => onUpdateQty(item.id, 1)} className="text-white/60 hover:text-white font-medium text-lg">+</button>
                </div>
              </div>
            ))}
          </div>
        )}
             	      <div className="border-t border-white/10 pt-6 space-y-4">
	        {/* ... totals */}
            <div className="flex justify-between items-center text-gray-400 text-xs uppercase tracking-wider">
            <span>Subtotal</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-gray-400 text-xs uppercase tracking-wider">
            <span>Taxa de Entrega</span>
            <span className="text-white/80 font-medium">GRÁTIS</span>
          </div>
            <div className="flex justify-between items-center text-xl font-bold text-white border-y border-white/10 py-4 my-2">
                <span>Total Estimado</span>
                <span>R$ {total.toFixed(2)}</span>
            </div>
	        <button
	          disabled={items.length === 0}
	          onClick={onCheckout}
	          className="w-full bg-white text-black hover:bg-gray-200 disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed font-medium uppercase tracking-widest text-xs py-5 rounded-none transition-all active:scale-[0.98]"
	        >
	          Prosseguir para Checkout
	        </button>
	      </div>
      </div>
    </div>
  );
};

export default CartSheet;
