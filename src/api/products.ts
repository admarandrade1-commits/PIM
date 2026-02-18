import { apiFetch } from './client';
import type { Product } from '@/data/mockProducts';

export async function fetchProducts(): Promise<Product[]> {
  return apiFetch<Product[]>('/products');
}

export async function fetchProduct(id: string): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`);
}

export async function updateProduct(id: string, updates: Record<string, unknown>): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}
