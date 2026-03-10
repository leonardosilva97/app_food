import type { Product, Category } from '@/types';

export const categories: Category[] = [
  { id: 'combos', name: 'COMBOS', icon: 'Package' },
  { id: 'hamburgers', name: 'HAMBÚRGUERES', icon: 'Beef' },
  { id: 'hotdogs', name: 'HOT DOGS', icon: 'Sandwich' },
  { id: 'portions', name: 'PORÇÕES', icon: 'Croissant' },
  { id: 'drinks', name: 'BEBIDAS', icon: 'CupSoda' },
  { id: 'desserts', name: 'SOBREMESAS', icon: 'IceCream' },
];

export const products: Product[] = [
  // COMBOS
  {
    id: 1,
    name: 'Combo Família',
    description: '4 hambúrgueres + 4 batatas médias + 4 refrigerantes lata',
    price: 89.90,
    category: 'combos',
  },
  {
    id: 2,
    name: 'Combo Casal',
    description: '2 hambúrgueres + 2 batatas médias + 2 refrigerantes lata',
    price: 49.90,
    category: 'combos',
  },
  {
    id: 3,
    name: 'Combo Individual',
    description: '1 hambúrguer + 1 batata média + 1 refrigerante lata',
    price: 29.90,
    category: 'combos',
  },
  
  // HAMBÚRGUERES
  {
    id: 4,
    name: 'STOP Burguer',
    description: 'Pão brioche, carne 180g, queijo, alface, tomate, molho especial da casa',
    price: 24.90,
    category: 'hamburgers',
  },
  {
    id: 5,
    name: 'Double STOP',
    description: 'Pão brioche, 2 carnes 180g, 2 queijos, bacon crocante, alface, tomate',
    price: 34.90,
    category: 'hamburgers',
  },
  {
    id: 6,
    name: 'Chicken Burguer',
    description: 'Pão brioche, peito de frango grelhado, queijo, alface, tomate, maionese',
    price: 22.90,
    category: 'hamburgers',
  },
  {
    id: 7,
    name: 'Bacon Supreme',
    description: 'Pão brioche, carne 180g, bacon crocante, queijo cheddar, cebola caramelizada',
    price: 29.90,
    category: 'hamburgers',
  },
  {
    id: 8,
    name: 'Veggie Burguer',
    description: 'Pão brioche, hambúrguer de grão-de-bico, queijo, alface, tomate, molho',
    price: 26.90,
    category: 'hamburgers',
  },
  
  // HOT DOGS
  {
    id: 9,
    name: 'Dog Simples',
    description: 'Pão de hot dog, salsicha, molho especial, batata palha',
    price: 12.90,
    category: 'hotdogs',
  },
  {
    id: 10,
    name: 'Dog Completo',
    description: 'Pão de hot dog, 2 salsichas, molho, batata palha, queijo, milho, ervilha',
    price: 18.90,
    category: 'hotdogs',
  },
  {
    id: 11,
    name: 'Dog Bacon',
    description: 'Pão de hot dog, salsicha, bacon crocante, molho, batata palha, queijo',
    price: 21.90,
    category: 'hotdogs',
  },
  {
    id: 12,
    name: 'Dog Calabresa',
    description: 'Pão de hot dog, calabresa fatiada, molho, batata palha, queijo, cebola',
    price: 19.90,
    category: 'hotdogs',
  },
  
  // PORÇÕES
  {
    id: 13,
    name: 'Batata Frita P',
    description: 'Porção pequena de batatas fritas crocantes',
    price: 15.90,
    category: 'portions',
  },
  {
    id: 14,
    name: 'Batata Frita G',
    description: 'Porção grande de batatas fritas crocantes',
    price: 24.90,
    category: 'portions',
  },
  {
    id: 15,
    name: 'Batata com Cheddar e Bacon',
    description: 'Batatas fritas cobertas com cheddar cremoso e bacon crocante',
    price: 32.90,
    category: 'portions',
  },
  {
    id: 16,
    name: 'Onion Rings',
    description: 'Anéis de cebola empanados e fritos até ficarem dourados',
    price: 19.90,
    category: 'portions',
  },
  {
    id: 17,
    name: 'Mandioca Frita',
    description: 'Porção de mandioca frita crocante',
    price: 18.90,
    category: 'portions',
  },
  
  // BEBIDAS
  {
    id: 18,
    name: 'Refrigerante Lata 350ml',
    description: 'Coca-Cola, Guaraná Antarctica, Fanta Laranja, Sprite',
    price: 6.00,
    category: 'drinks',
  },
  {
    id: 19,
    name: 'Refrigerante 1L',
    description: 'Coca-Cola, Guaraná Antarctica, Fanta Laranja',
    price: 8.00,
    category: 'drinks',
  },
  {
    id: 20,
    name: 'Refrigerante 2L',
    description: 'Coca-Cola, Guaraná Antarctica, Fanta Laranja, Sprite',
    price: 12.00,
    category: 'drinks',
  },
  {
    id: 21,
    name: 'Suco Natural 300ml',
    description: 'Laranja, Limão, Maracujá, Acerola, Goiaba',
    price: 8.00,
    category: 'drinks',
  },
  {
    id: 22,
    name: 'Suco Natural 500ml',
    description: 'Laranja, Limão, Maracujá, Acerola, Goiaba',
    price: 12.00,
    category: 'drinks',
  },
  {
    id: 23,
    name: 'Água 500ml',
    description: 'Água mineral sem gás',
    price: 4.00,
    category: 'drinks',
  },
  
  // SOBREMESAS
  {
    id: 24,
    name: 'Milk Shake 300ml',
    description: 'Chocolate, Morango, Baunilha ou Ovomaltine',
    price: 14.90,
    category: 'desserts',
  },
  {
    id: 25,
    name: 'Milk Shake 500ml',
    description: 'Chocolate, Morango, Baunilha ou Ovomaltine',
    price: 19.90,
    category: 'desserts',
  },
  {
    id: 26,
    name: 'Sundae de Morango',
    description: 'Sorvete de creme com calda de morango',
    price: 9.90,
    category: 'desserts',
  },
  {
    id: 27,
    name: 'Sundae de Chocolate',
    description: 'Sorvete de creme com calda de chocolate',
    price: 9.90,
    category: 'desserts',
  },
];

export const storeInfo = {
  name: 'STOP Lanche',
  address: 'Av. Principal, 123 - Centro',
  phone: '(92) 99999-9999',
  openingHours: {
    weekdays: '17:00 às 23:00',
    weekend: '17:00 às 00:00',
  },
  deliveryTime: '30-50min',
  deliveryFee: 5.00,
};
