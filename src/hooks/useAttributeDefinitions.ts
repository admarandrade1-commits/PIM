import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/api/client';

export interface AttributeDefinition {
  code: string;
  type: string;
  is_required: boolean;
  validation_rules: Record<string, unknown>;
}

export function useAttributeDefinitions() {
  return useQuery({
    queryKey: ['attribute-definitions'],
    queryFn: () => apiFetch<AttributeDefinition[]>('/attribute-definitions'),
  });
}
