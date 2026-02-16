
import React from 'react';
import { Pizza } from '../types';

interface PizzaCardProps {
  pizza: Pizza;
  onAdd: (pizza: Pizza) => void;
  onViewDetails?: (pizza: Pizza) => void;
}

const PizzaCard: React.FC<PizzaCardProps> = ({ pizza, onAdd, onViewDetails }) => {
  return (
    <div 
      onClick={() => onViewDetails?.(pizza)}
      className="bg-[#1E1E1E] rounded-[2.2rem] p-4 flex gap-5 items-center group active:scale-[0.98] transition-transform duration-200 border border-white/5 hover:border-orange-500/20 cursor-pointer will-change-transform"
    >
      <div className="relative w-28 h-28 flex-shrink-0">
        <div className="absolute inset-0 bg-red-600/10 blur-xl rounded-full transition-opacity duration-300 opacity-50 group-hover:opacity-100"></div>
        <img 
          src={pizza.image} 
          alt={pizza.name}
          className="relative w-full h-full object-cover rounded-3xl shadow-xl z-10 transition-transform duration-500 group-hover:scale-105 will-change-transform"
        />
        <div className="absolute -top-2 -left-2 bg-black/80 backdrop-blur-md px-2 py-1 rounded-xl flex items-center gap-1 z-20 border border-white/10 shadow-lg">
          <svg className="w-2.5 h-2.5 text-yellow-400 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-[10px] font-black text-white">{pizza.rating}</span>
        </div>
      </div>
      
      <div className="flex-1 py-1">
        <div className="flex justify-between items-start mb-0.5">
          <h4 className="font-bold text-base leading-tight transition-colors duration-200 group-hover:text-orange-100">{pizza.name}</h4>
          <button className="text-gray-600 hover:text-red-500 transition-colors duration-200">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
          </button>
        </div>
        <p className="text-gray-500 text-[10px] line-clamp-1 mb-2 font-medium">
          {pizza.time} • <span className="text-orange-500/80">{pizza.category}</span>
        </p>
        <div className="flex justify-between items-center mt-2">
          <div className="flex flex-col">
            <span className="text-red-500 font-black text-lg">
              R$ {pizza.price.toFixed(2)}
            </span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAdd(pizza);
            }}
            className="bg-white hover:bg-orange-500 w-11 h-11 rounded-full flex items-center justify-center text-black hover:text-white shadow-lg transition-all duration-200 active:scale-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
