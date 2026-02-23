import { apiFetch } from './client';
import type { Product } from '@/types/product';

export interface PricePoint {
  date: string;
  salePrice: number;
  costPrice: number;
  competitors: Record<string, number>;
}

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

export async function uploadProductMedia(
  id: string,
  files: File[]
): Promise<{ media: import('@/types/product').ProductMedia[] }> {
  const formData = new FormData();
  files.forEach((file) => formData.append('images[]', file));

  // IMPORTANTE: NO usar apiFetch aquí porque pone Content-Type: application/json
  // Para multipart/form-data, el navegador debe poner el Content-Type con el boundary correcto
  const res = await fetch(`/api/products/${id}/media`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Upload error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getProductPriceHistory(id: string): Promise<PricePoint[]> {
  return apiFetch<PricePoint[]>(`/products/${id}/price-history`);
}

export async function setProductMediaCover(
  productId: string,
  mediaId: number
): Promise<{ media: import('@/types/product').ProductMedia[] }> {
  return apiFetch<{ media: import('@/types/product').ProductMedia[] }>(
    `/products/${productId}/media/${mediaId}/cover`,
    { method: 'PATCH' }
  );
}
