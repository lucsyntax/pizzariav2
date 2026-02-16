
import React from 'react';
import { Order } from '../types';

interface TrackingViewProps {
  onBack: () => void;
  latestOrder?: Order;
}

const TrackingView: React.FC<TrackingViewProps> = ({ onBack, latestOrder }) => {
  // Mock tracking data if no order exists
  const orderId = latestOrder?.id || 'PM-8A3B9';
  const status = latestOrder?.status || 'Em Rota'; // Defaulting to 'Em Rota' for visual feedback
  
  const steps = [
    { 
      id: 'received',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      ), 
      label: 'Recebido', 
      active: true, 
      completed: true 
    },
    { 
      id: 'kitchen',
      icon: <span className="text-xl">👨‍🍳</span>, 
      label: 'Cozinha', 
      active: status === 'Preparando', 
      completed: ['Preparando', 'Em Rota', 'Entregue'].includes(status),
      animate: status === 'Preparando'
    },
    { 
      id: 'delivery',
      icon: (
        <div className={status === 'Em Rota' ? 'animate-scooter-move will-change-transform' : ''}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
      ), 
      label: 'Entrega', 
      active: status === 'Em Rota', 
      completed: ['Em Rota', 'Entregue'].includes(status),
      animate: status === 'Em Rota'
    },
    { 
      id: 'home',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ), 
      label: 'Casa', 
      active: status === 'Entregue', 
      completed: status === 'Entregue' 
    }
  ];

  return (
    <div className="min-h-screen bg-[#121212] -mx-4 px-4 pt-4 pb-24 animate-in fade-in slide-in-from-bottom duration-300 ease-out will-change-opacity">
      <style>{`
        @keyframes scooter-move {
          0%, 100% { transform: translateX(-3px) translateY(0) rotate(-2deg); }
          50% { transform: translateX(3px) translateY(-1px) rotate(2deg); }
        }
        .animate-scooter-move {
          animation: scooter-move 1.5s ease-in-out infinite;
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.5; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        .animate-pulse-ring {
          animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>

      {/* Navbar Header */}
      <div className="flex items-center justify-between mb-8 px-2">
        <button onClick={onBack} className="w-10 h-10 bg-[#1E1E1E] rounded-full flex items-center justify-center border border-white/5 active:scale-90 transition-transform shadow-lg will-change-transform">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="text-green-500 text-sm font-bold hover:text-green-400 transition-colors duration-200">Precisa de ajuda?</button>
        <button className="w-10 h-10 bg-[#1E1E1E] rounded-full flex items-center justify-center border border-white/5 active:scale-90 transition-transform shadow-lg will-change-transform">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </div>

      <div className="max-w-md mx-auto space-y-6">
        {/* Main Status Card */}
        <div className="bg-[#1E1E1E] rounded-[2.5rem] p-8 shadow-2xl border border-white/5 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h2 className="text-2xl font-black text-white mb-1">22:20 - 22:45</h2>
              <p className="text-gray-400 text-xs font-bold flex items-center gap-2 uppercase tracking-tighter">
                <span className="text-green-500">• {status === 'Entregue' ? 'Entregue' : 'No prazo'}</span> 
                {status === 'Pendente' && 'Recebemos seu pedido!'}
                {status === 'Preparando' && 'Sua pizza está no forno!'}
                {status === 'Em Rota' && 'O entregador está a caminho!'}
                {status === 'Entregue' && 'Pedido concluído! Aproveite.'}
              </p>
            </div>
            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20 relative">
               {status !== 'Entregue' && <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse-ring opacity-20"></div>}
               <div className="relative z-10">
                 <svg className={`w-10 h-10 text-green-500 ${status === 'Em Rota' ? 'animate-scooter-move' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                 </svg>
                 <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-green-500 rounded-full p-0.5">
                    <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                    </svg>
                 </div>
               </div>
            </div>
          </div>

          {/* Custom Horizontal Progress Bar */}
          <div className="mt-12 mb-8 px-2">
            <div className="flex items-center justify-between relative">
              {/* Line background */}
              <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 h-1 bg-white/5 z-0 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-500 transition-all duration-1000 ease-out will-change-[width]" 
                  style={{ width: status === 'Pendente' ? '0%' : status === 'Preparando' ? '33%' : status === 'Em Rota' ? '66%' : '100%' }}
                />
              </div>
              
              {steps.map((step, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center gap-3">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center text-sm font-black transition-all duration-300 will-change-transform
                    ${step.completed ? 'bg-green-500 text-white shadow-lg shadow-green-900/20' : 'bg-[#2A2A2A] text-gray-500 border border-white/5'}
                    ${step.active && !step.completed ? 'ring-4 ring-green-500/20 border-green-500 text-green-500' : ''}
                    ${step.active ? 'scale-110' : 'scale-100'}
                  `}>
                    {step.icon}
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-widest absolute -bottom-6 whitespace-nowrap transition-colors duration-300 ${step.active ? 'text-green-500' : 'text-gray-600'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-gray-400 text-xs font-medium mt-14 text-center">
            {status === 'Preparando' ? 'Sua pizza está quase pronta! 🍕' : 'Obrigado por escolher a Pizza Master!'}
          </p>
        </div>

        {/* Order Details Accordion/Card */}
        <div className="bg-[#1E1E1E] rounded-[2rem] p-6 border border-white/5 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Número do Pedido</p>
              <h4 className="text-white font-black">#{orderId}</h4>
            </div>
            <button className="text-red-500 font-black text-xs uppercase hover:underline transition-all active:scale-95">Detalhes</button>
          </div>
          
          <div className="flex items-center gap-4 py-2">
            <div className="w-12 h-12 bg-red-600/10 rounded-2xl flex items-center justify-center text-red-500">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
               </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-0.5">Entregar em</p>
              <h4 className="text-white font-bold text-sm truncate max-w-[200px]">{latestOrder?.deliveryAddress || 'Rua das Pizzas, 123'}</h4>
            </div>
          </div>
        </div>

        {/* Support Action */}
        <div className="bg-gradient-to-r from-orange-500/10 to-transparent p-6 rounded-[2rem] border border-orange-500/10 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all will-change-transform">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-black shadow-lg shadow-orange-900/20 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
             </div>
             <div>
                <h4 className="text-white font-black text-sm">Chat com Suporte</h4>
                <p className="text-gray-500 text-[10px] font-medium">Resposta em até 2 minutos</p>
             </div>
          </div>
          <svg className="w-5 h-5 text-gray-700 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default TrackingView;
