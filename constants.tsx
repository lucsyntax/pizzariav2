
import { Pizza } from './types';

export const PIZZAS: Pizza[] = [
  {
    id: '1',
    name: 'Pepperoni Classic',
    description: 'Muçarela, muito pepperoni e orégano.',
    longDescription: 'Nossa clássica pizza de pepperoni é feita com uma massa artesanal de fermentação lenta, coberta com molho de tomate pelado italiano, muçarela premium e fatias generosas de pepperoni selecionado.',
    price: 45.90,
    rating: 4.8,
    reviews: '1.2k',
    time: '25-30 min',
    calories: '280 kcal',
    category: 'Clássicas',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'Margherita Premium',
    description: 'Molho de tomate pelado, muçarela de búfala e manjericão fresco.',
    longDescription: 'A autêntica experiência italiana. Ingredientes simples e de altíssima qualidade: muçarela de búfala fresca, manjericão colhido na hora e azeite extra virgem.',
    price: 52.00,
    rating: 4.9,
    reviews: '850',
    time: '20-25 min',
    calories: '220 kcal',
    category: 'Artesanais',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    name: 'Frango com Catupiry',
    description: 'Frango desfiado temperado com o legítimo Catupiry.',
    longDescription: 'O sabor favorito dos brasileiros. Peito de frango desfiado e temperado com ervas finas, finalizado com uma camada generosa do autêntico requeijão Catupiry.',
    price: 48.50,
    rating: 4.7,
    reviews: '2.3k',
    time: '30-35 min',
    calories: '310 kcal',
    category: 'Favoritas',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    name: 'Quattro Formaggi',
    description: 'Muçarela, gorgonzola, parmesão e provolone.',
    longDescription: 'Uma explosão de sabores para os amantes de queijo. Combinamos o frescor da muçarela, a intensidade do gorgonzola, o salgado do parmesão e o defumado do provolone.',
    price: 55.00,
    rating: 4.6,
    reviews: '900',
    time: '25-30 min',
    calories: '340 kcal',
    category: 'Especiais',
    image: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '5',
    name: 'Calabresa Especial',
    description: 'Calabresa fatiada, cebola roxa e azeitonas pretas.',
    longDescription: 'Massa crocante coberta com calabresa artesanal levemente picante, fatias finas de cebola roxa e azeitonas pretas chilenas de alta qualidade.',
    price: 42.90,
    rating: 4.7,
    reviews: '1.5k',
    time: '20-25 min',
    calories: '295 kcal',
    category: 'Clássicas',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80'
  }
];

export const CATEGORIES = ['Tudo', 'Clássicas', 'Artesanais', 'Favoritas', 'Especiais', 'Bebidas'];
