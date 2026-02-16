
import React from 'react';

interface FilterSheetProps {
  sortBy: 'rating' | 'price_asc' | 'price_desc' | 'none';
  onSortChange: (sort: 'rating' | 'price_asc' | 'price_desc' | 'none') => void;
  priceFilter: 'all' | 'under_45' | 'above_55';
  onPriceFilterChange: (filter: 'all' | 'under_45' | 'above_55') => void;
  onClose: () => void;
}

const FilterSheet: React.FC<FilterSheetProps> = ({ 
  sortBy, 
  onSortChange, 
  priceFilter, 
  onPriceFilterChange, 
  onClose 
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-[#1E1E1E] rounded-t-[2.5rem] p-8 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-gray-700 rounded-full mx-auto mb-8" onClick={onClose} />
        
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black">Filtros</h2>
          <button 
            onClick={() => {
              onSortChange('none');
              onPriceFilterChange('all');
            }}
            className="text-red-500 text-xs font-black uppercase tracking-widest"
          >
            Limpar
          </button>
        </div>
        
        <div className="space-y-8 mb-10">
          {/* Sort Options */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">Ordenar por</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'rating', label: 'Maior Avaliação' },
                { id: 'price_asc', label: 'Menor Preço' },
                { id: 'price_desc', label: 'Maior Preço' },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => onSortChange(opt.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${sortBy === opt.id ? 'bg-red-600 border-red-600 text-white' : 'bg-black/20 border-white/5 text-gray-400'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">Faixa de Preço</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'under_45', label: 'Até R$ 45' },
                { id: 'above_55', label: 'Acima de R$ 55' },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => onPriceFilterChange(opt.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${priceFilter === opt.id ? 'bg-red-600 border-red-600 text-white' : 'bg-black/20 border-white/5 text-gray-400'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-sm active:scale-95 transition-all shadow-xl shadow-red-900/20"
        >
          APLICAR FILTROS
        </button>
      </div>
    </div>
  );
};

export default FilterSheet;
