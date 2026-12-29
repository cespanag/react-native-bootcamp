
import type { Product } from '../models/Product';

export interface ProductRepository {
  getProducts(): Promise<Product[]>;
  getProductById(id: number): Promise<Product | null>;
  searchProducts(query: string): Promise<Product[]>;
}
