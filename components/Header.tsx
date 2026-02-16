
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onTrackingClick: () => void;
  address?: string;
  onAddressClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onTrackingClick, address, onAddressClick }) => {
  const [isBumping, setIsBumping] = useState(false);

  useEffect(() => {
    if (cartCount === 0) return;
    setIsBumping(true);
    const timer = setTimeout(() => setIsBumping(false), 300);
    return () => clearTimeout(timer);
  }, [cartCount]);

  return (
    <header className="px-4 py-6 flex items-center justify-between z-10">
      <div 
        className="flex flex-col cursor-pointer group active:scale-[0.98] transition-transform duration-200"
        onClick={onAddressClick}
      >
        <div className="flex items-center gap-1 text-gray-500 text-[10px] font-black uppercase tracking-wider">
          <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          Sua Localização
        </div>
        <div className="flex items-center gap-1">
          <span className="font-black text-sm max-w-[150px] truncate">{address || 'Selecionar endereço'}</span>
          <svg className="w-4 h-4 text-orange-500 group-hover:translate-y-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={onTrackingClick}
          className="w-12 h-12 bg-[#1E1E1E] rounded-full flex items-center justify-center border border-white/5 transition-transform duration-200 active:scale-90"
          title="Rastrear Pedido"
        >
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>

        <button 
          onClick={onCartClick}
          className={`relative w-12 h-12 bg-[#1E1E1E] rounded-full flex items-center justify-center border border-white/5 transition-transform duration-300 active:scale-90 will-change-transform ${isBumping ? 'scale-110 border-red-500/50' : 'scale-100'}`}
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {cartCount > 0 && (
            <span className={`absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#121212] shadow-lg shadow-red-900/40 transition-transform duration-300 ${isBumping ? 'scale-125' : 'scale-100'}`}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
