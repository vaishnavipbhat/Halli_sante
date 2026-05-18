export type UserRole = 'artisan' | 'buyer';

export interface UserProfile {
  uid: string;
  mobile: string;
  name: string;
  role: UserRole;
  bio?: string;
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  images?: string[];
  artisanId: string;
  artisanName: string;
  artisanLocation?: string;
  description: string;
  isFeatured?: boolean;
  createdAt: Date;
}

export interface Message {
  id: string;
  buyerId: string;
  artisanId: string;
  productId: string;
  text: string;
  createdAt: Date;
}
