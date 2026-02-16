
import React, { useState } from 'react';
import { Pizza, CartItem } from '../types';

interface PizzaDetailsProps {
  pizza: Pizza;
  onBack: () => void;
  onAddToCart: (pizza: Pizza, quantity: number, customization: CartItem['customization']) => void;
}

const PizzaDetails: React.FC<PizzaDetailsProps> = ({ pizza, onBack, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showCustomizer, setShowCustomizer] = useState(false);
  
  const [selectedSize, setSelectedSize] = useState('Grande');
  const [selectedCrust, setSelectedCrust] = useState('Tradicional');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const sizes = [
    { name: 'Brotinho', slices: '4 fatias', price: -5 },
    { name: 'Média', slices: '6 fatias', price: 0 },
    { name: 'Grande', slices: '8 fatias', price: 10 },
    { name: 'Gigante', slices: '12 fatias', price: 20 },
  ];

  const crusts = [
    { name: 'Tradicional', price: 0 },
    { name: 'Catupiry', price: 8.50 },
    { name: 'Cheddar', price: 8.50 },
    { name: 'Chocolate', price: 12.00 },
  ];

  const extras = [
    { name: 'Mais Queijo', price: 6.90 },
    { name: 'Bacon Crocante', price: 7.50 },
    { name: 'Cebola Roxa', price: 3.00 },
  ];

  const toggleExtra = (name: string) => {
    setSelectedExtras(prev => 
      prev.includes(name) ? prev.filter(e => e !== name) : [...prev, name]
    );
  };

  const handleAddToCart = () => {
    const customization: CartItem['customization'] = {
      size: selectedSize,
      crust: selectedCrust,
      extras: selectedExtras,
      notes: notes
    };
    onAddToCart(pizza, quantity, customization);
    onBack();
  };

  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] overflow-y-auto animate-in slide-in-from-right duration-300">
      <div className="px-6 py-6 flex items-center justify-between">
        <button onClick={onBack} className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 active:scale-90 transition-transform">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-lg font-bold">Detalhes</h2>
        <button onClick={() => setIsFavorite(!isFavorite)} className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 active:scale-90 transition-transform">
          <svg className={`w-6 h-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <div className="relative px-6 flex justify-center py-8">
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/10 via-transparent to-transparent opacity-50 blur-3xl rounded-full"></div>
        <div className="relative w-72 h-72">
          <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white/5" />
        </div>
      </div>

      <div className="flex justify-center gap-1.5 mb-8">
        <div className="w-1.5 h-1.5 rounded-full bg-gray-600"></div>
        <div className="w-6 h-1.5 rounded-full bg-orange-500"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-gray-600"></div>
      </div>

      <div className="px-8 space-y-6 pb-32">
        <div className="flex justify-between items-start">
          <h1 className="text-3xl font-black max-w-[70%] leading-tight">{pizza.name}</h1>
          <span className="text-2xl font-black text-orange-500">R$ {pizza.price.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-center text-gray-400 border-y border-white/5 py-4 gap-12">
          <div className="flex items-center gap-2">
            <span className="text-orange-500 text-sm">🕒</span>
            <span className="text-xs font-bold">{pizza.time}</span>
          </div>
          <div className="w-px h-4 bg-white/10"></div>
          <div className="flex items-center gap-2">
            <span className="text-orange-500 text-sm">⭐</span>
            <span className="text-xs font-bold">{pizza.rating} Avaliação</span>
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold">Descrição</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{pizza.longDescription || pizza.description}</p>
        </div>
        <button onClick={() => setShowCustomizer(true)} className="w-full flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5 active:bg-white/10 transition-colors">
          <span className="font-bold">Personalizar Pedido</span>
          <div className="flex items-center gap-1 text-orange-500 text-xs font-bold">Editar Opções<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></div>
        </button>
      </div>

      {showCustomizer && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowCustomizer(false)} />
          <div className="relative w-full max-w-md bg-[#1E1E1E] rounded-t-[3rem] p-8 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            <div className="w-12 h-1.5 bg-gray-700 rounded-full mx-auto mb-8" onClick={() => setShowCustomizer(false)} />
            <h2 className="text-2xl font-black mb-6">Personalizar</h2>
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Tamanho da Pizza</h3>
              <div className="space-y-3">
                {sizes.map(size => (
                  <label key={size.name} className="flex justify-between items-center cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedSize === size.name ? 'border-orange-500 bg-orange-500' : 'border-gray-600'}`}>
                        {selectedSize === size.name && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div>
                        <span className={`font-bold block ${selectedSize === size.name ? 'text-white' : 'text-gray-400'}`}>{size.name}</span>
                        <span className="text-[10px] text-gray-500 font-medium">{size.slices}</span>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-orange-500">{size.price >= 0 ? `+ R$ ${size.price.toFixed(2)}` : `- R$ ${Math.abs(size.price).toFixed(2)}`}</span>
                    <input type="radio" className="hidden" name="size" checked={selectedSize === size.name} onChange={() => setSelectedSize(size.name)} />
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Opções de Borda</h3>
              <div className="space-y-3">
                {crusts.map(crust => (
                  <label key={crust.name} className="flex justify-between items-center cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedCrust === crust.name ? 'border-orange-500 bg-orange-500' : 'border-gray-600'}`}>
                        {selectedCrust === crust.name && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <span className={`font-bold ${selectedCrust === crust.name ? 'text-white' : 'text-gray-400'}`}>{crust.name}</span>
                    </div>
                    <span className="text-sm font-bold text-orange-500">+ R$ {crust.price.toFixed(2)}</span>
                    <input type="radio" className="hidden" name="crust" checked={selectedCrust === crust.name} onChange={() => setSelectedCrust(crust.name)} />
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Adicionais Extras</h3>
              <div className="space-y-3">
                {extras.map(extra => (
                  <label key={extra.name} className="flex justify-between items-center cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${selectedExtras.includes(extra.name) ? 'border-orange-500 bg-orange-500' : 'border-gray-600'}`}>{selectedExtras.includes(extra.name) && (<svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>)}</div>
                      <span className={`font-bold ${selectedExtras.includes(extra.name) ? 'text-white' : 'text-gray-400'}`}>{extra.name}</span>
                    </div>
                    <span className="text-sm font-bold text-orange-500">+ R$ {extra.price.toFixed(2)}</span>
                    <input type="checkbox" className="hidden" checked={selectedExtras.includes(extra.name)} onChange={() => toggleExtra(extra.name)} />
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-10">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Observações</h3>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ex: Sem cebola, bem passada..." className="w-full bg-black/20 border border-white/5 rounded-2xl p-4 text-sm text-white outline-none focus:border-orange-500/50 min-h-[100px] resize-none" />
            </div>
            <button onClick={() => setShowCustomizer(false)} className="w-full bg-orange-500 hover:bg-orange-600 text-black font-black py-5 rounded-2xl shadow-xl transition-all active:scale-95">SALVAR CONFIGURAÇÃO</button>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-[#121212]/90 backdrop-blur-xl border-t border-white/5 px-6 py-6 max-w-md mx-auto z-[80] flex items-center gap-4">
        <div className="flex items-center bg-white/5 rounded-2xl p-1 gap-4 border border-white/10 h-14">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center text-white text-xl font-bold">-</button>
          <span className="text-lg font-black min-w-[1.5rem] text-center">{quantity.toString().padStart(2, '0')}</span>
          <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-black"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg></button>
        </div>
        <button onClick={handleAddToCart} className="flex-1 bg-red-600 hover:bg-orange-600 text-white h-14 rounded-2xl font-black text-sm shadow-xl shadow-red-900/20 active:scale-95 transition-all">ADICIONAR AO CARRINHO</button>
      </div>
    </div>
  );
};

export default PizzaDetails;
