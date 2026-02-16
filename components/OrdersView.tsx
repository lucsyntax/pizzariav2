
import React from 'react';
import { Order } from '../types';

interface OrdersViewProps {
  orders: Order[];
  onFinishPayment: (order: Order) => void;
}

const OrdersView: React.FC<OrdersViewProps> = ({ orders, onFinishPayment }) => {
  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <h2 className="text-xl font-bold text-white uppercase tracking-wider">Histórico de Pedidos</h2>
      
      {orders.length === 0 ? (
        <div className="py-20 text-center text-gray-500">
           <div className="bg-[#1E1E1E] w-20 h-20 flex items-center justify-center mx-auto mb-4 border border-white/10">
              <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
           </div>
           <p className="text-sm font-medium uppercase tracking-wide">Nenhum registro encontrado.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-[#1E1E1E] p-5 border border-white/5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] text-gray-500 block mb-1 uppercase tracking-wider">ID da Solicitação: {order.id}</span>
                  <h3 className="font-bold text-white uppercase tracking-wide text-sm">{order.items.length} {order.items.length === 1 ? 'Item' : 'Itens'}</h3>
                  <p className="text-[10px] text-gray-400 font-medium">{order.date}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`
                    px-2 py-1 text-[10px] font-bold uppercase tracking-wider border
                    ${order.status === 'Pendente' ? 'border-orange-500/30 text-orange-500' : 'border-green-500/30 text-green-500'}
                  `}>
                    {order.status}
                  </span>
                  <span className={`text-[9px] font-bold uppercase tracking-widest ${order.paymentStatus === 'Pago' ? 'text-green-500' : 'text-red-500'}`}>
                    {order.paymentStatus === 'Pago' ? 'QUITADO' : 'PENDENTE DE PAGAMENTO'}
                  </span>
                </div>
              </div>
              
              <div className="flex -space-x-2 mb-4">
                {order.items.map((item, idx) => (
                  <img 
                    key={idx} 
                    src={item.image} 
                    className="w-10 h-10 grayscale opacity-80 border-2 border-[#1E1E1E] object-cover"
                    alt={item.name}
                  />
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-white">R$ {order.total.toFixed(2)}</span>
                  <button className="text-white/60 text-xs font-bold uppercase tracking-wider hover:text-white transition-colors">Detalhes</button>
                </div>
                {order.paymentStatus === 'Aguardando' && (
                  <button 
                    onClick={() => onFinishPayment(order)}
                    className="w-full bg-white text-black hover:bg-gray-200 font-bold py-3 text-xs uppercase tracking-widest transition-all active:scale-[0.98]"
                  >
                    Conclusão de Pagamento
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersView;
