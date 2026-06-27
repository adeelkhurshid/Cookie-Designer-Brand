export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  details: string[];
  sizes: string[];
  colors: ColorOption[];
  isNew?: boolean;
  isFeatured?: boolean;
  isSignature?: boolean;
  rating?: number;
}

export interface CartItem {
  id: string; // unique for item + size + color combination
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: ColorOption;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string[];
  image: string;
}

export interface JournalPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}
