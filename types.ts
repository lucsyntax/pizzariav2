
export interface Pizza {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  rating: number;
  reviews: string;
  time: string;
  calories?: string;
  category: string;
  image: string;
}

export interface CartItem extends Pizza {
  quantity: number;
  customization?: {
    size: string;
    crust: string;
    extras: string[];
    notes: string;
  };
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Pendente' | 'Preparando' | 'Em Rota' | 'Entregue';
  paymentStatus: 'Aguardando' | 'Pago' | 'Falhou';
  paymentMethod: string;
  deliveryAddress: string;
}

export type AppView = 'home' | 'orders' | 'payment' | 'profile' | 'details' | 'checkout' | 'payment_selection' | 'address_selection' | 'tracking' | 'admin';
