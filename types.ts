
export interface ProductVariant {
  id: string;
  name: string;
  size: string;
  price: number;
}

export interface Product {
  id: string;
  baseName: string;
  chemicalName: string;
  purity: string;
  description: string;
  category: 'Healing' | 'Performance' | 'Fat Loss' | 'Cognitive';
  image: string;
  hplcChart?: number[];
  variants: ProductVariant[];
}

export interface CartItem {
  id: string;
  name: string;
  chemicalName: string;
  purity: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
