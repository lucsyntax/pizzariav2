
import React, { useState } from 'react';

interface AddressSelectionViewProps {
  onBack: () => void;
  onSelect: (address: string) => void;
  currentAddress: string;
}

const AddressSelectionView: React.FC<AddressSelectionViewProps> = ({ onBack, onSelect, currentAddress }) => {
  const [search, setSearch] = useState('');
  
  const recentAddresses = [
    "Rua das Pizzas, 123 - Centro",
    "Av. Paulista, 1000 - Bela Vista",
    "Rua Augusta, 500 - Consolação"
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#121212] text-white animate-in slide-in-from-bottom duration-500">
      <div className="px-6 py-6 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 bg-[#1E1E1E] rounded-xl flex items-center justify-center border border-white/5">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-xl font-black">Endereço de Entrega</h2>
      </div>

      <div className="px-6 space-y-6">
        {/* Search Input */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar novo endereço..."
            className="w-full bg-[#1E1E1E] border border-white/5 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-red-500/50 transition-all font-medium"
          />
        </div>

        {/* Current Location Button */}
        <button className="w-full flex items-center gap-4 p-4 bg-red-600/10 border border-red-500/20 rounded-2xl text-red-500 font-bold active:scale-[0.98] transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Usar localização atual
        </button>

        {/* Recent Addresses */}
        <div className="space-y-4">
          <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">Endereços Recentes</h3>
          <div className="space-y-2">
            {recentAddresses.map((addr, i) => (
              <button 
                key={i}
                onClick={() => onSelect(addr)}
                className="w-full flex items-start gap-4 p-4 bg-[#1E1E1E] border border-white/5 rounded-2xl hover:bg-white/5 active:scale-[0.99] transition-all text-left group"
              >
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-500 group-hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-bold text-sm truncate">{addr}</p>
                  <p className="text-[10px] text-gray-500 font-medium">Salvo anteriormente</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressSelectionView;
