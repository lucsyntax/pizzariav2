
import React from 'react';

const WalletView: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#121212] -mx-4 px-4 pt-4 pb-48 animate-in fade-in slide-in-from-right duration-500">
      <div className="max-w-md mx-auto space-y-4">
        
        {/* Header - Cashback Card (Inspired by "Want more flexibility?") */}
        <div className="bg-[#1E1E1E] rounded-[1.5rem] p-5 flex items-start justify-between shadow-xl border border-white/5">
          <div className="flex-1 pr-4">
            <h3 className="text-white font-black text-sm mb-1">Deseja mais cashback?</h3>
            <p className="text-gray-400 text-[11px] leading-relaxed">
              Peça agora para acumular o melhor saldo de recompensas e descontos para você.
            </p>
          </div>
          <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-red-500">
            <svg className="w-5 h-5 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
        </div>

        {/* Coupons Card (Inspired by Address Section) */}
        <div className="bg-[#1E1E1E] rounded-[1.5rem] p-5 shadow-xl border border-white/5">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center flex-shrink-0 text-orange-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
            </div>
            <div className="flex-1 flex justify-between items-center">
              <div>
                <h4 className="text-white font-black text-xs">Cupom Ativo: PIZZA10</h4>
                <p className="text-gray-500 text-[10px]">10% de desconto aplicado no carrinho</p>
              </div>
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          {/* Add Coupon Bar (Inspired by "Add address details" bar) */}
          <div className="bg-black/20 rounded-2xl p-3 flex items-center justify-between border border-white/5">
            <span className="text-gray-500 text-[11px] font-medium ml-2">Adicionar novo código de desconto</span>
            <button className="text-red-500 font-black text-[11px] px-3 active:scale-90 transition-transform">Add</button>
          </div>
        </div>

        {/* Payment Methods Section (Inspired by Delivery Options) */}
        <div className="bg-[#1E1E1E] rounded-[1.5rem] p-5 shadow-xl border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-red-600/10 rounded-full overflow-hidden flex items-center justify-center border border-white/5">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Pizza" alt="wallet" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-white font-black text-sm">Métodos de Pagamento</h3>
          </div>

          <div className="space-y-3">
            {/* Method 1: Priority Layout Style */}
            <div className="border border-white/5 rounded-2xl p-4 flex justify-between items-start relative bg-black/20">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-white font-black text-xs">MasterCard</span>
                  <span className="text-gray-500 text-[10px]">•••• 8463</span>
                  <div className="w-4 h-4 text-gray-600">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>
                <p className="text-gray-500 text-[10px] leading-relaxed pr-8">
                  Usamos este cartão para checkout rápido. Você ganhará um voucher se houver erro no processamento.
                </p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-red-500 font-black text-[10px] uppercase tracking-tighter">Principal</span>
                <div className="mt-2 w-5 h-5 rounded-full border-2 border-red-600 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-red-600 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Method 2: Standard Layout Style */}
            <div className="border border-white/5 rounded-2xl p-4 flex justify-between items-center bg-black/10">
              <div className="flex flex-col">
                <span className="text-gray-300 font-black text-xs">Visa Gold</span>
                <span className="text-gray-600 text-[10px]">•••• 1122</span>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-white/10"></div>
            </div>
          </div>
        </div>

        {/* Cashback Balance Section */}
        <div className="bg-[#1E1E1E] rounded-[1.5rem] p-6 shadow-xl border border-white/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Saldo Cashback</span>
            <span className="text-2xl font-black text-white">R$ 42,50</span>
          </div>
          <button className="bg-red-600/10 text-red-500 border border-red-500/20 px-6 py-3 rounded-2xl text-[11px] font-black active:scale-95 transition-all">
            RESGATAR AGORA
          </button>
        </div>
      </div>

      {/* Fixed Bottom Action - Positioned above the BottomNav (approx 72px from bottom) */}
      <div className="fixed bottom-[72px] left-0 right-0 max-w-md mx-auto p-6 bg-[#121212]/95 backdrop-blur-xl border-t border-white/5 z-40">
        <div className="flex justify-between items-center mb-4 px-1">
          <span className="text-gray-500 font-bold text-sm">Créditos Totais</span>
          <span className="text-white font-black text-xl">R$ 52,50</span>
        </div>
        <button className="w-full bg-red-600 text-white h-14 rounded-2xl font-black text-sm active:scale-95 transition-all shadow-xl shadow-red-900/20">
          ADICIONAR CARTÃO
        </button>
      </div>
    </div>
  );
};

export default WalletView;
