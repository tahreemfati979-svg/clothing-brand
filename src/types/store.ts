export type Gender = 'women';
export type WearCorner = 'traditional' | 'western';

export type AdultSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';
export type ProductSize = AdultSize;

export type ProductCategory =
  | 'Sarees'
  | 'Lehengas'
  | 'Maxis'
  | 'Shalwar Kameez'
  | 'Traditional Wear'
  | 'Dresses'
  | 'Tops'
  | 'Shirts'
  | 'Trousers'
  | 'Jeans'
  | 'Jackets'
  | 'Hoodies'
  | 'Casual Wear'
  | 'Formal Wear';

export interface ColorOption {
  name: string;
  hex: string;
  image: string;
}

export interface SizeAvailability {
  size: ProductSize;
  inStock: boolean;
  stockCount: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  gender: Gender;
  corner: WearCorner;
  category: ProductCategory;
  price: number;
  discountPrice?: number;
  description: string;
  fabric: string;
  care: string;
  fitNote: string;
  images: string[];
  colors: ColorOption[];
  sizes: SizeAvailability[];
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  rating: number;
  reviewCount: number;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: ProductSize;
  selectedColor: ColorOption;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  garment: string;
  rating: number;
  comment: string;
  date: string;
}

export interface OrderDetails {
  orderId: string;
  placedAt: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  shippingMethod: 'standard' | 'express';
  paymentMethod: 'card' | 'cod';
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;
  estimatedDelivery: string;
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'bestsellers';

export type PriceRangeFilter = 'all' | 'under-150' | '150-300' | 'over-300';

export type CuratedFilter = 'all' | 'new-arrivals' | 'best-sellers' | 'trending' | 'offers';

export interface CatalogFilters {
  gender: Gender | 'all';
  corner: WearCorner | 'all';
  category: ProductCategory | 'all';
  size: ProductSize | 'all';
  color: string | 'all';
  priceRange: PriceRangeFilter;
  curated: CuratedFilter;
  searchQuery: string;
  sortBy: SortOption;
}
