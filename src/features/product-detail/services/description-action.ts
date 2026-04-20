import axios, { AxiosError } from 'axios';
import { pimApi } from '@/shared/api/client';

export interface GenerateDescriptionPayload {
    prompt: string;
    web: boolean;
    productName: string;
    domain: string;
    productId: string | number;
}

interface GenerateDescriptionResponse {
    path?: string;
}

interface GetDescriptionResponse {
    value?: string;
}

interface GenerateProductDescriptionParams {
    chatId: string;
    payload: GenerateDescriptionPayload;
    maxAttempts?: number;
    pollIntervalMs?: number;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const pimBaseUrl = (import.meta.env.VITE_ERP_URL || '/admin_512/api_v2').replace(/\/$/, '');
const pimGptApi = axios.create({
    baseURL: pimBaseUrl,
});

export async function generateProductDescriptionAction({
    chatId,
    payload,
    maxAttempts = 20,
    pollIntervalMs = 1000,
}: GenerateProductDescriptionParams): Promise<string> {
    await pimGptApi.post<GenerateDescriptionResponse>(
        '/gpt/generateDesc',
        payload,
        {
            params: { chatId },
        }
    );

    const productId = encodeURIComponent(String(payload.productId));

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
            const { data } = await pimGptApi.get<GetDescriptionResponse>(
                `/gpt/getDesc/${productId}`
            );

            const generated = data?.value?.trim();
            if (generated) {
                return generated;
            }
        } catch (error) {
            const axiosError = error as AxiosError;
            const status = axiosError.response?.status;

            if (status !== 404 && status !== 202) {
                throw error;
            }
        }

        if (attempt < maxAttempts) {
            await sleep(pollIntervalMs);
        }
    }

    throw new Error('No se pudo obtener la descripcion generada a tiempo.');
}

export async function optimizeTitleAction(
    productId: string | number,
    locale = 'es'
): Promise<string> {
    const { data } = await pimApi.post<{ title: string }>(
        `/products/${productId}/optimize-title`,
        { locale }
    );
    return data.title;
}