import { apiFetch } from '@/api/client';
import type { Product, ProductMedia } from '@/types/product';


export interface ProductsParams {
  per_page?: number;
  after_id?: number;
  search?: string;
  sku?: string;
  ean?: string;
  brand?: string;
  category?: string;
  supplier?: string;
  status?: 'active' | 'inactive' | 'draft';
  min_price?: number;
  max_price?: number;
  in_stock?: boolean;
}

export interface ProductsPage {
  data: Product[];
  next_cursor: number | null;
  has_more: boolean;
  per_page: number;
  total_pages: number;
  total: number;
}

export interface PricePoint {
  date: string;
  salePrice: number;
  costPrice: number;
  competitors: Record<string, number>;
}

export interface UpdateProductPayload {
  status?: 'active' | 'inactive' | 'draft';
  cost_price?: number;
  sale_price?: number;
  pricing_mode?: 'auto' | 'manual';
  attributes?: Record<string, string>;
  descriptions?: Record<string, { title: string; description: string }>;
  winner_supplier_name?: string;
}


export async function fetchProducts(params: ProductsParams = {}): Promise<ProductsPage> {
  const query = new URLSearchParams();
  const entries = Object.entries(params) as [string, string | number | boolean | undefined][];
  for (const [key, value] of entries) {
    if (value !== undefined && value !== '') query.set(key, String(value));
  }
  const qs = query.toString();
  return apiFetch<ProductsPage>(`/products${qs ? `?${qs}` : ''}`);
}

export async function fetchProduct(id: string): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`);
}

export async function updateProduct(
  id: string,
  payload: UpdateProductPayload
): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function uploadProductMedia(
  id: string,
  files: File[]
): Promise<{ media: ProductMedia[] }> {
  const formData = new FormData();
  files.forEach((file) => formData.append('images[]', file));

  const res = await fetch(`/api/products/${id}/media`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Upload error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<{ media: ProductMedia[] }>;
}

export async function setProductMediaCover(
  productId: string,
  mediaId: number
): Promise<{ media: ProductMedia[] }> {
  return apiFetch<{ media: ProductMedia[] }>(
    `/products/${productId}/media/${mediaId}/cover`,
    { method: 'PATCH' }
  );
}

export async function getProductPriceHistory(id: string): Promise<PricePoint[]> {
  return apiFetch<PricePoint[]>(`/products/${id}/price-history`);
}
