export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'iPhone' | 'Samsung' | 'Motorola';
  stock: number;
  storage: string;
  condition: 'Novo' | 'Semi-novo';
  batteryHealth?: number;
  faceIdStatus?: 'OK' | 'OFF';
  active: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string | {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  role: 'customer';
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}
