import { pimApi } from '@/shared/api/client';
import { GetProductsResponse } from '@/shared/types/product';


export interface ProductsParams {
  page?: number;
  per_page?: number;
  search?: string;
  sku?: string;
  ean?: string;
  brand?: string | string[];
  category?: string | string[];
  supplier?: string;
  status?: ProductStatus;
  min_price?: number;
  max_price?: number;
  in_stock?: boolean;
  has_images?: boolean;
}

export type ProductStatus = 'active' | 'inactive' | 'draft';



export async function getProductsAction(params: ProductsParams = {}): Promise<GetProductsResponse> {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === '') continue;
    if (Array.isArray(value)) {
      value.forEach((v) => query.append(key, String(v)));
    } else {
      query.set(key, String(value));
    }
  }
  const qs = query.toString();
 
  const { data } = await pimApi.get<GetProductsResponse>(`/products?${qs}`);
  return data;
}

export async function getProductByIdAction(id: string) {
  const { data } = await pimApi.get(`/products/${id}`);
  return data;
}

export interface UpdateProductPayload {
  status?: string;
  pricing_mode?: string;
  cost_price?: number;
  sale_price?: number;
  descriptions?: Record<string, { title?: string; description?: string }>;
  winner_supplier_name?: string;
  attributes?: Record<string, unknown>;
}

export async function updateProductAction(id: string, payload: UpdateProductPayload) {
  const { data } = await pimApi.put(`/products/${id}`, payload);
  return data;
}

export async function resetSalePriceAction(id: string) {
  const { data } = await pimApi.post(`/products/${id}/reset-sale-price`);
  return data;
}
