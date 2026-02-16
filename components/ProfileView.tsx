
import React from 'react';
import { AppView } from '../types';

interface ProfileViewProps {
  onNavigate: (view: AppView) => void;
  onEditAddress: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate, onEditAddress }) => {
  return (
    <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-right duration-500">
      <h2 className="text-2xl font-black mb-4 px-1 text-white">Meu Perfil</h2>

      {/* User Info Header Section */}
      <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
        <div className="flex flex-col gap-2 relative z-10">
          <div className="flex-1">
            <h3 className="text-3xl font-black text-white leading-tight">João Silva</h3>
            <p className="text-white/80 text-xs font-bold uppercase tracking-wider mt-1">Membro Gold 🔥</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-2 flex-1 bg-black/20 rounded-full overflow-hidden">
                <div className="h-full w-[70%] bg-white rounded-full" />
              </div>
              <span className="text-[10px] text-white font-black whitespace-nowrap">7/10 Pedidos</span>
            </div>
          </div>
        </div>
        {/* Background Decoration */}
        <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* Account Data Section */}
      <div className="space-y-3">
        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">Dados da Conta</h3>
        <div className="bg-[#1E1E1E] rounded-[2rem] overflow-hidden border border-white/5 divide-y divide-white/5">
          {/* WhatsApp */}
          <div className="p-5 flex items-center justify-between group cursor-pointer active:bg-white/5 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.633 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm text-white">+55 (11) 98765-4321</h4>
                <p className="text-gray-500 text-[10px] font-medium uppercase tracking-tighter">WhatsApp Registrado</p>
              </div>
            </div>
            <button className="text-red-500 font-black text-[10px] uppercase">Alterar</button>
          </div>

          {/* Email */}
          <div className="p-5 flex items-center justify-between group cursor-pointer active:bg-white/5 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 00-2 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm text-white">joao.silva@email.com</h4>
                <p className="text-gray-500 text-[10px] font-medium uppercase tracking-tighter">Email Registrado</p>
              </div>
            </div>
            <button className="text-red-500 font-black text-[10px] uppercase">Alterar</button>
          </div>
        </div>
      </div>

      {/* Saved Addresses Section */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest">Endereços Salvos</h3>
          <button onClick={onEditAddress} className="text-red-500 text-[10px] font-black uppercase">Gerenciar</button>
        </div>
        <div className="bg-[#1E1E1E] rounded-[2rem] p-5 border border-white/5 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center text-red-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm text-white">Casa (Principal)</h4>
              <p className="text-gray-500 text-[10px] font-medium leading-tight">Rua das Pizzas, 123 - Centro, São Paulo/SP</p>
            </div>
          </div>
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Connections Section */}
      <div className="space-y-3">
        <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">Conexões</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-[#1E1E1E] p-4 rounded-2xl border border-white/5 flex items-center gap-3 active:scale-95 transition-all">
            <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" className="w-5 h-5" alt="Google" />
            <span className="text-[10px] font-black uppercase text-white">Google</span>
          </button>
          <button className="bg-[#1E1E1E] p-4 rounded-2xl border border-white/5 flex items-center gap-3 active:scale-95 transition-all">
            <img src="https://cdn-icons-png.flaticon.com/512/0/747.png" className="w-5 h-5 invert" alt="Apple" />
            <span className="text-[10px] font-black uppercase text-white">Apple ID</span>
          </button>
        </div>
      </div>

      {/* Actions / Logout */}
      <div className="pt-4 space-y-3">
        <button className="w-full bg-[#1E1E1E] text-white py-5 rounded-[1.5rem] font-black text-xs uppercase border border-white/5 active:bg-white/5 transition-all flex items-center justify-center gap-2">
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Segurança e Senha
        </button>
        <button className="w-full bg-red-600/10 text-red-600 py-5 rounded-[1.5rem] font-black text-xs uppercase border border-red-500/20 active:bg-red-600 active:text-white transition-all">
          Sair da Conta
        </button>
      </div>

      {/* Theme Toggle or Settings Footer (Optional) */}
      <div className="text-center pb-8">
        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.2em]">Pizza Master v1.0.4</p>
      </div>
    </div>
  );
};

export default ProfileView;
