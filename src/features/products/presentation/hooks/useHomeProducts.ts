
import { useEffect, useState } from 'react';

import type { Product } from '../../domain/models/Product';
import { MockProductRepository } from '../../data/repositories/MockProductRepository';

const repository = new MockProductRepository();

export function useHomeProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const result = await repository.getProducts();

        if (active) {
          setProducts(result);
        }
      } catch {
        if (active) {
          setError('No se pudieron cargar los productos');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  return {
    products,
    loading,
    error,
  };
}
