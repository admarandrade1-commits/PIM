import { pimApi } from "@/api/client";
import { Supplier } from "@/types/suppliers/supliers";

export async function getSuppliersAction():Promise<Supplier[]> {
    const { data } = await pimApi.get('/suppliers');
    return data;
}