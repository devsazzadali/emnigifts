
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  stock: number;
  isFeatured?: boolean;
}

// Added CartItem interface which was missing
export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  customerPhone: string;
  date: string;
  status: 'pending' | 'delivered';
  platform: 'whatsapp' | 'messenger';
  total: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export type ThemeMode = 'light' | 'dark' | 'romantic';

export interface AppState {
  theme: ThemeMode;
  products: Product[];
  categories: Category[];
  orders: Order[];
}