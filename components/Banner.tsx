
import React from 'react';

const Banner: React.FC = () => {
  return (
    <div className="relative w-full h-52 bg-gradient-to-br from-red-600 via-red-600 to-orange-500 rounded-[2.5rem] overflow-hidden flex items-center p-8 group shadow-2xl shadow-red-900/20">
      <div className="flex-1 z-10">
        <div className="inline-block bg-yellow-400 text-black text-[10px] font-black px-2 py-0.5 rounded-full mb-2 animate-pulse">
          HOT DEAL
        </div>
        <h3 className="text-2xl font-black text-white mb-1 leading-tight tracking-tight">Vai ser um dia ótimo!</h3>
        <p className="text-white/90 text-xs mb-5 font-medium">Entrega grátis e <span className="text-yellow-300 font-bold">10% de cashback</span></p>
        <button className="bg-white text-red-600 px-6 py-2.5 rounded-2xl text-xs font-black shadow-lg shadow-black/10 transition-all active:scale-95 hover:bg-yellow-400 hover:text-black">
          PEDIR AGORA
        </button>
      </div>
      
      {/* Decorative larger image */}
      <div className="absolute right-[-40px] top-[-10px] w-52 h-52 transform rotate-[15deg] transition-all duration-700 group-hover:rotate-0 group-hover:scale-110 pointer-events-none">
        <div className="absolute inset-0 bg-black/20 blur-2xl rounded-full scale-75 transform translate-y-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" 
          alt="Delicious Pizza"
          className="w-full h-full object-cover rounded-[3rem] shadow-2xl border-4 border-white/10"
        />
      </div>
      
      {/* Subtle light effects */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 blur-[60px] rounded-full -translate-x-10 -translate-y-10"></div>
      <div className="absolute bottom-0 right-1/2 w-20 h-20 bg-orange-400/20 blur-[40px] rounded-full translate-y-10"></div>
    </div>
  );
};

export default Banner;
