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
