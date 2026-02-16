export interface AttributeConflict {
  id: string;
  originalValue: string;
  supplier: string;
  productSku: string;
  suggestedMasterAttribute: string;
  normalizedValue: string;
  status: 'pending' | 'accepted' | 'ignored';
}

export const mockAttributeConflicts: AttributeConflict[] = [
  { id: 'c1', originalValue: 'Memoria: 8GB', supplier: 'Ingram', productSku: 'IPHONE15PRO-256-TI', suggestedMasterAttribute: 'ram_memory', normalizedValue: '8 GB', status: 'pending' },
  { id: 'c2', originalValue: 'RAM: 8 Giga', supplier: 'TechData', productSku: 'IPHONE15PRO-256-TI', suggestedMasterAttribute: 'ram_memory', normalizedValue: '8 GB', status: 'pending' },
  { id: 'c3', originalValue: 'Disco: 256 gigas', supplier: 'VIP', productSku: 'SM-S928B-256-BK', suggestedMasterAttribute: 'storage_capacity', normalizedValue: '256 GB', status: 'pending' },
  { id: 'c4', originalValue: 'Almacenamiento: 256GB', supplier: 'Ingram', productSku: 'SM-S928B-256-BK', suggestedMasterAttribute: 'storage_capacity', normalizedValue: '256 GB', status: 'pending' },
  { id: 'c5', originalValue: 'Display: 6.8 pulgadas', supplier: 'VIP', productSku: 'SM-S928B-256-BK', suggestedMasterAttribute: 'screen_size', normalizedValue: '6.8"', status: 'pending' },
  { id: 'c6', originalValue: 'Pantalla: 6.8"', supplier: 'Ingram', productSku: 'SM-S928B-256-BK', suggestedMasterAttribute: 'screen_size', normalizedValue: '6.8"', status: 'pending' },
  { id: 'c7', originalValue: 'Bateria: 5000 miliamperios', supplier: 'TechData', productSku: 'PIXEL-8-PRO-256', suggestedMasterAttribute: 'battery_capacity', normalizedValue: '5050 mAh', status: 'pending' },
  { id: 'c8', originalValue: 'Battery: 5050mAh', supplier: 'Ingram', productSku: 'PIXEL-8-PRO-256', suggestedMasterAttribute: 'battery_capacity', normalizedValue: '5050 mAh', status: 'pending' },
  { id: 'c9', originalValue: 'Peso: 0.23 kilogramos', supplier: 'VIP', productSku: 'SM-S928B-256-BK', suggestedMasterAttribute: 'weight_kg', normalizedValue: '0.23 kg', status: 'pending' },
  { id: 'c10', originalValue: 'Color: Negro Phantom', supplier: 'TechData', productSku: 'SM-S928B-256-BK', suggestedMasterAttribute: 'color', normalizedValue: 'Negro', status: 'pending' },
];
