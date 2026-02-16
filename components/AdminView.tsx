
import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Order } from '../types';

interface AdminViewProps {
  onBack: () => void;
}

const AdminView: React.FC<AdminViewProps> = ({ onBack }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000); // Poll every 30s
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            pizzas (name, image_url)
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Map DB structure to App Order type if needed, or use a new type.
      // For now, let's just display what we have.
      // We need to adhere to the Order interface roughly or cast it.
      // The DB 'status' fields match mostly.
      
      const mappedOrders = data.map((d: any) => ({
        id: d.id,
        date: new Date(d.created_at).toLocaleDateString('pt-BR') + ' ' + new Date(d.created_at).toLocaleTimeString('pt-BR'),
        items: d.order_items.map((i: any) => ({
          name: i.pizzas?.name || 'Pizza',
          quantity: i.quantity,
          price: 0, // Not needed for display here
          image: i.pizzas?.image_url || '',
          id: i.pizza_id,
          customization: i.customization
        })),
        total: d.total,
        status: d.status,
        paymentStatus: d.payment_status,
        paymentMethod: d.payment_method,
        deliveryAddress: d.delivery_address
      }));

      setOrders(mappedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    await supabase.from('orders').update({ status: newStatus }).eq('id', id);
    fetchOrders();
  };

  return (
    <div className="flex flex-col h-full bg-[#121212] animate-in slide-in-from-right duration-300">
      <div className="flex items-center gap-4 p-6 border-b border-white/10">
        <button onClick={onBack} className="text-white hover:text-red-500 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-white uppercase tracking-wider">Painel Administrativo</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {loading ? (
          <div className="text-center text-gray-500">Carregando pedidos...</div>
        ) : orders.length === 0 ? (
          <div className="text-center text-gray-500">Nenhum pedido encontrado.</div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="bg-[#1E1E1E] p-4 border border-white/5 rounded-none">
              <div className="flex justify-between items-start mb-4">
                 <div>
                   <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">ID: {order.id.slice(0, 8)}...</span>
                   <p className="text-xs text-white uppercase font-bold">{order.date}</p>
                 </div>
                 <div className="flex flex-col items-end">
                   <select 
                     value={order.status}
                     onChange={(e) => updateStatus(order.id, e.target.value)}
                     className="bg-black/30 text-white text-xs border border-white/10 p-1 rounded uppercase font-bold outline-none"
                   >
                     <option value="Pendente">Pendente</option>
                     <option value="Preparando">Preparando</option>
                     <option value="Em Rota">Em Rota</option>
                     <option value="Entregue">Entregue</option>
                   </select>
                 </div>
              </div>

              <div className="space-y-2 mb-4 border-t border-white/5 pt-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm text-gray-300">
                    <span>{item.quantity}x {item.name}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-xs text-gray-400 border-t border-white/5 pt-2 uppercase tracking-wide">
                <span>{order.paymentMethod}</span>
                <span className="text-white font-bold">R$ {order.total.toFixed(2)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminView;
