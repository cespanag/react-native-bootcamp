
import type { Product } from '../../domain/models/Product';
import type { ProductRepository } from '../../domain/repositories/ProductRepository';

import mockData from '../mocks/products.mock.json';

export class MockProductRepository implements ProductRepository {
  private readonly products: Product[] = mockData.products;

  async getProducts(): Promise<Product[]> {
    return [...this.products];
  }

  async getProductById(id: number): Promise<Product | null> {
    return this.products.find(product => product.id === id) ?? null;
  }

  async searchProducts(query: string): Promise<Product[]> {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return this.getProducts();
    }

    return this.products.filter(product =>
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery),
    );
  }
}
