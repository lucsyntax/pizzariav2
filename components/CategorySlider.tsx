
import React from 'react';

interface CategorySliderProps {
  categories: string[];
  activeCategory: string;
  onSelect: (cat: string) => void;
}

const CategorySlider: React.FC<CategorySliderProps> = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all snap-start
              ${isActive ? 'bg-red-600 text-white' : 'bg-[#1E1E1E] text-gray-400'}
            `}
          >
            <div className={`w-6 h-6 rounded-full overflow-hidden ${isActive ? 'bg-white/20' : 'bg-gray-800'}`}>
              <img 
                src={
                  cat === 'Tudo' ? 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=100&q=80' :
                  cat === 'Clássicas' ? 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=100&q=80' :
                  cat === 'Artesanais' ? 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=100&q=80' :
                  `https://picsum.photos/seed/${cat}/100/100`
                } 
                alt={cat}
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <span className="text-xs font-semibold">{cat}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategorySlider;
