
import React, { ReactNode } from 'react';

interface ResponsiveContainerProps {
  children: ReactNode;
  detailView?: ReactNode;
  showDetailOnDesktop?: boolean;
}

const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({ 
  children, 
  detailView,
  showDetailOnDesktop = true 
}) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex justify-center overflow-hidden">
      {/* Background Ambience (Desktop Only) */}
      <div className="fixed inset-0 z-0 hidden lg:block pointer-events-none opacity-20">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-red-600/20 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[1200px] flex h-screen relative z-10">
        {/* Left Panel (Master) - Mobile View */}
        <div className="w-full lg:w-[420px] lg:min-w-[420px] h-full flex flex-col bg-[#121212] lg:border-r lg:border-white/5 relative shadow-2xl z-20">
          {children}
        </div>

        {/* Right Panel (Detail) - Desktop View */}
        <div className="hidden lg:flex flex-1 h-full bg-[#121212]/50 backdrop-blur-sm p-8 flex-col justify-center items-center relative overflow-hidden">
          {showDetailOnDesktop && detailView ? (
             <div className="w-full max-w-md h-full flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                {detailView}
             </div>
          ) : (
            <div className="text-center opacity-30 select-none pointer-events-none">
              <h1 className="text-6xl font-black mb-4 tracking-tighter uppercase text-white/10">PIZZA<br/>MASTER</h1>
              <p className="text-sm font-bold uppercase tracking-[0.5em]">Selecione um item</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResponsiveContainer;
