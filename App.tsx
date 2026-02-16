
import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from './supabase';
import { AppView, Pizza, CartItem, Order } from './types';
import Header from './components/Header';
import Banner from './components/Banner';
import CategorySlider from './components/CategorySlider';
import PizzaCard from './components/PizzaCard';
import BottomNav from './components/BottomNav';
import CartSheet from './components/CartSheet';
import OrdersView from './components/OrdersView';
import DeliveryInfo from './components/DeliveryInfo';
import PizzaDetails from './components/PizzaDetails';
import CheckoutView from './components/CheckoutView';
import PaymentSelectionView from './components/PaymentSelectionView';
import AddressSelectionView from './components/AddressSelectionView';
import FilterSheet from './components/FilterSheet';
import WalletView from './components/WalletView';
import ProfileView from './components/ProfileView';
import TrackingView from './components/TrackingView';
import AdminView from './components/AdminView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [previousView, setPreviousView] = useState<AppView | null>(null);
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [pendingPaymentOrder, setPendingPaymentOrder] = useState<Order | null>(null);
  const [activeCategory, setActiveCategory] = useState('Tudo');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState('Rua das Pizzas, 123 - Centro');
  const [showToast, setShowToast] = useState(false);
  const [showAddToast, setShowAddToast] = useState(false);
  const [showFinalSuccessModal, setShowFinalSuccessModal] = useState(false);
  
  const [sortBy, setSortBy] = useState<'rating' | 'price_asc' | 'price_desc' | 'none'>('none');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under_45' | 'above_55'>('all');

  // Supabase Data
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [categories, setCategories] = useState<string[]>(['Tudo']);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch Categories
        const { data: catData } = await supabase.from('categories').select('name').order('display_order');
        if (catData) {
           setCategories(['Tudo', ...catData.map(c => c.name)]);
        }

        // Fetch Pizzas
        const { data: pizzaData } = await supabase.from('pizzas').select(`
          *,
          categories (name)
        `);
        
        if (pizzaData) {
          const mappedPizzas: Pizza[] = pizzaData.map(p => ({
            id: p.id,
            name: p.name,
            description: p.description,
            longDescription: p.long_description,
            price: p.price,
            rating: p.rating,
            reviews: p.reviews_count,
            time: p.time_estimate,
            calories: p.calories,
            category: p.categories?.name || 'Geral',
            image: p.image_url
          }));
          setPizzas(mappedPizzas);
        }
      } catch (e) {
        console.error('Error fetching data', e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  const filteredPizzas = useMemo(() => {
    let result = pizzas.filter(pizza => {
      const matchesCategory = activeCategory === 'Tudo' || pizza.category === activeCategory;
      const matchesSearch = pizza.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesPrice = true;
      if (priceFilter === 'under_45') matchesPrice = pizza.price < 45;
      if (priceFilter === 'above_55') matchesPrice = pizza.price > 55;
      
      return matchesCategory && matchesSearch && matchesPrice;
    });

    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [pizzas, activeCategory, searchQuery, sortBy, priceFilter]);

  const addToCart = (pizza: Pizza, quantity: number = 1, customization?: CartItem['customization']) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.id === pizza.id && 
        JSON.stringify(item.customization) === JSON.stringify(customization)
      );
      if (existing) {
        return prev.map(item => 
          (item.id === pizza.id && JSON.stringify(item.customization) === JSON.stringify(customization)) 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prev, { ...pizza, quantity, customization }];
    });

    setShowAddToast(true);
    setTimeout(() => setShowAddToast(false), 2000);
  };

  const removeFromCart = (pizzaId: string) => {
    setCart(prev => prev.filter(item => item.id !== pizzaId));
  };

  const updateQuantity = (pizzaId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === pizzaId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

  const goToCheckout = () => {
    setIsCartOpen(false);
    handleNavigate('checkout');
  };

  const completeOrder = async (paymentMethod: string, address: string) => {
    if (cart.length === 0) return;
    
    // Convert paymentMethod string to backend enum/string
    const isOnlineCard = paymentMethod.includes('Online') && paymentMethod.includes('Cartão');
    const status = 'Pendente'; 
    const paymentStatus = isOnlineCard ? 'Aguardando' : 'Aguardando'; 

    // Insert into Supabase
    try {
      const { data: orderData, error: orderError } = await supabase.from('orders').insert({
        total: cartTotal + 5.00,
        status,
        payment_method: paymentMethod,
        payment_status: paymentStatus,
        delivery_address: address
      }).select().single();

      if (orderError || !orderData) throw orderError;

      const orderItems = cart.map(item => ({
        order_id: orderData.id,
        pizza_id: item.id,
        quantity: item.quantity,
        customization: item.customization || {}
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);

      if (itemsError) throw itemsError;

      // Local State Update
      const newOrder: Order = {
        id: orderData.id,
        date: new Date(orderData.created_at).toLocaleDateString('pt-BR'),
        items: [...cart],
        total: orderData.total,
        status: 'Pendente',
        paymentStatus: isOnlineCard ? 'Aguardando' : 'Aguardando',
        paymentMethod,
        deliveryAddress: address
      };

      setOrders(prev => [newOrder, ...prev]);
      setCart([]);

      if (isOnlineCard) {
        setPendingPaymentOrder(newOrder);
        setCurrentView('payment_selection');
      } else {
        setShowFinalSuccessModal(true);
      }

    } catch (e) {
      console.error('Error creating order:', e);
      alert('Erro ao processar pedido. Tente novamente.');
    }
  };

  const handleFinalPaymentComplete = () => {
    if (pendingPaymentOrder) {
      // In real world, we would update Supabase here too
      // For now, mostly visual
      const updateOrder = async () => {
         await supabase.from('orders').update({ payment_status: 'Pago' }).eq('id', pendingPaymentOrder.id);
         setOrders(prev => prev.map(o => o.id === pendingPaymentOrder.id ? { ...o, paymentStatus: 'Pago' } : o));
      };
      updateOrder();
    }
  };

  const clearPendingOrder = () => {
    setPendingPaymentOrder(null);
  };

  const handleNavigate = (view: AppView) => {
    if (view !== 'payment_selection' && view !== 'address_selection') {
      clearPendingOrder();
    }
    if (view === 'address_selection') {
      setPreviousView(currentView);
    }
    setCurrentView(view);
  };

  const handleAddressSelect = (address: string) => {
    setDeliveryAddress(address);
    if (pendingPaymentOrder) {
      setCurrentView('payment_selection');
    } else if (previousView === 'checkout') {
      setCurrentView('checkout');
    } else {
      setCurrentView('home');
    }
    setPreviousView(null);
  };

  const openDetails = (pizza: Pizza) => {
    setSelectedPizza(pizza);
    setCurrentView('details');
  };

  const startPaymentForExistingOrder = (order: Order) => {
    setPendingPaymentOrder(order);
    setCurrentView('payment_selection');
  };

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col max-w-md mx-auto shadow-2xl relative overflow-hidden pb-24">
      {/* Toast Overlay */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] w-[90%] max-w-xs pointer-events-none">
        {showToast && (
          <div className="bg-[#1E1E1E] border border-green-500/30 shadow-2xl rounded-2xl p-4 flex items-center gap-3 animate-in slide-in-from-top duration-300 ease-out fill-mode-forwards will-change-transform">
            <div className="bg-green-500 rounded-full p-1">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-white font-bold text-sm">Pedido realizado com sucesso!</span>
          </div>
        )}

        {showAddToast && (
          <div className="bg-[#1E1E1E] border border-red-500/30 shadow-2xl rounded-2xl p-4 flex items-center gap-3 animate-in slide-in-from-top duration-300 ease-out fill-mode-forwards will-change-transform">
            <div className="bg-red-600 rounded-full p-1">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="text-white font-bold text-sm">Item adicionado ao carrinho!</span>
          </div>
        )}
      </div>

      {/* Global Success Modal for Non-online Payments */}
      {showFinalSuccessModal && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" />
          <div className="relative w-full max-w-sm bg-[#121212] border border-white/10 p-10 text-center animate-in zoom-in-95 duration-500 ease-out">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 bg-white/5 rounded-full blur-xl animate-pulse" />
              <div className="relative w-full h-full border border-white/10 flex items-center justify-center">
                 <div className="w-16 h-16 bg-white flex items-center justify-center">
                    <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                 </div>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-4 text-white uppercase tracking-widest">Confirmação de Pedido</h3>
            <p className="text-gray-400 text-xs font-medium leading-relaxed mb-10 uppercase tracking-wide">
              Sua solicitação foi processada com êxito. O pagamento será realizado no ato da entrega.
            </p>
            <div className="space-y-3">
              <button 
                onClick={() => { setShowFinalSuccessModal(false); setCurrentView('home'); }}
                className="w-full bg-white hover:bg-gray-200 text-black py-4 font-bold text-xs uppercase tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Novo Pedido
              </button>
              <button 
                onClick={() => { setShowFinalSuccessModal(false); setCurrentView('tracking'); }}
                className="w-full bg-transparent border border-white/10 hover:bg-white/5 text-white py-4 font-bold text-xs uppercase tracking-widest transition-all active:scale-[0.98]"
              >
                Acompanhar Solicitação
              </button>
            </div>
          </div>
        </div>
      )}

      {!['details', 'checkout', 'payment_selection', 'address_selection', 'tracking', 'admin'].includes(currentView) && (
        <Header 
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
          onCartClick={() => setIsCartOpen(true)}
          onTrackingClick={() => handleNavigate('tracking')}
          address={deliveryAddress}
          onAddressClick={() => handleNavigate('address_selection')}
        />
      )}

      <main className="flex-1 px-4 py-2 overflow-y-auto">
        <div className="animate-in fade-in duration-300 ease-out will-change-opacity">
          {currentView === 'home' && (
            <div className="space-y-6">
              <DeliveryInfo />
               <div className="flex justify-end pr-2">
                  <button onClick={() => setCurrentView('admin')} className="text-[10px] text-gray-800 uppercase hover:text-gray-600">Admin</button>
               </div>
              <div className="relative flex items-center gap-2">
                <div className="flex-1 bg-[#1E1E1E] rounded-2xl flex items-center px-4 h-12 border border-white/5 focus-within:border-red-500/50 transition-colors duration-200">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input 
                    type="text" 
                    placeholder="Pesquisar pizzas..." 
                    className="bg-transparent border-none outline-none text-white text-sm px-3 w-full placeholder:text-gray-600"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button 
                  onClick={() => setIsFilterOpen(true)}
                  className={`bg-[#1E1E1E] w-12 h-12 flex items-center justify-center rounded-2xl border transition-all duration-200 active:scale-90 ${isFilterOpen || sortBy !== 'none' || priceFilter !== 'all' ? 'border-red-500 bg-red-600/10' : 'border-white/5'}`}
                >
                  <svg className={`w-6 h-6 ${sortBy !== 'none' || priceFilter !== 'all' ? 'text-red-500' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </button>
              </div>
              <Banner />
              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <h2 className="text-xl font-bold">Categorias</h2>
                  <button className="text-red-500 text-sm font-semibold hover:text-red-400 transition-colors duration-200">Ver todas</button>
                </div>
                {loading ? <div className="text-gray-500 text-center py-4">Carregando categorias...</div> : (
                  <CategorySlider categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />
                )}
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <h2 className="text-xl font-bold flex items-center gap-2">Escolhas para Você 🔥</h2>
                  <button className="text-red-500 text-sm font-semibold hover:text-red-400 transition-colors duration-200">Ver todas</button>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {loading ? <div className="text-gray-500 text-center py-20">Carregando cardápio...</div> : filteredPizzas.length > 0 ? (
                    filteredPizzas.map(pizza => (
                      <PizzaCard key={pizza.id} pizza={pizza} onAdd={(p) => addToCart(p, 1)} onViewDetails={openDetails} />
                    ))
                  ) : (
                    <div className="py-20 text-center text-gray-500 animate-pulse">
                      Nenhuma pizza encontrada.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {currentView === 'orders' && <OrdersView orders={orders} onFinishPayment={startPaymentForExistingOrder} />}
          {currentView === 'payment' && <WalletView />}
          {currentView === 'profile' && <ProfileView onNavigate={handleNavigate} onEditAddress={() => handleNavigate('address_selection')} />}
          {currentView === 'tracking' && <TrackingView onBack={() => setCurrentView('home')} latestOrder={orders[0]} />}
          {currentView === 'details' && selectedPizza && <PizzaDetails pizza={selectedPizza} onBack={() => setCurrentView('home')} onAddToCart={(p, q, c) => addToCart(p, q, c)} />}
          {currentView === 'checkout' && <CheckoutView items={cart} total={cartTotal} onBack={() => setCurrentView('home')} onComplete={completeOrder} onUpdateQty={updateQuantity} address={deliveryAddress} onNavigate={handleNavigate} />}
          {currentView === 'payment_selection' && pendingPaymentOrder && <PaymentSelectionView total={pendingPaymentOrder.total} address={deliveryAddress} onBack={() => { clearPendingOrder(); setCurrentView('orders'); }} onPay={() => {}} onNavigate={handleNavigate} onCompletePayment={handleFinalPaymentComplete} onChangeAddress={() => handleNavigate('address_selection')} />}
          {currentView === 'address_selection' && <AddressSelectionView onBack={() => { if (pendingPaymentOrder) setCurrentView('payment_selection'); else if (previousView === 'checkout') setCurrentView('checkout'); else setCurrentView('home'); setPreviousView(null); }} onSelect={handleAddressSelect} currentAddress={deliveryAddress} />}
          {currentView === 'admin' && <AdminView onBack={() => setCurrentView('home')} />}
        </div>
      </main>

      {!['details', 'checkout', 'payment_selection', 'address_selection', 'tracking', 'admin'].includes(currentView) && (
        <BottomNav activeView={currentView} onNavigate={handleNavigate} />
      )}

      {isCartOpen && (
        <CartSheet 
          items={cart} 
          onClose={() => setIsCartOpen(false)} 
          onUpdateQty={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={goToCheckout}
          total={cartTotal}
        />
      )}

      {isFilterOpen && (
        <FilterSheet 
          sortBy={sortBy}
          onSortChange={setSortBy}
          priceFilter={priceFilter}
          onPriceFilterChange={setPriceFilter}
          onClose={() => setIsFilterOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
