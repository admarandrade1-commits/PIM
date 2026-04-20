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

export async function generateDescriptionAction(
    productId: string | number,
    locale = 'es'
): Promise<string> {
    const { data } = await pimApi.post<{ description: string }>(
        `/products/${productId}/generate-description`,
        { locale }
    );
    return data.description;
}