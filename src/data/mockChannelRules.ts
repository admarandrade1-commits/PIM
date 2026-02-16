export interface ChannelRule {
  id: string;
  name: string;
  condition: {
    field: string;
    operator: string;
    value: string;
  };
  action: {
    type: 'block';
    channel: string;
  };
  isActive: boolean;
  affectedCount: number;
}

export const mockChannelRules: ChannelRule[] = [
  {
    id: '1',
    name: 'Margen mínimo Amazon',
    condition: { field: 'margin', operator: '<', value: '10%' },
    action: { type: 'block', channel: 'Amazon' },
    isActive: true,
    affectedCount: 4,
  },
  {
    id: '2',
    name: 'Peso máximo internacional',
    condition: { field: 'weight', operator: '>', value: '20kg' },
    action: { type: 'block', channel: 'Envíos Internacionales' },
    isActive: true,
    affectedCount: 1,
  },
  {
    id: '3',
    name: 'Sin EAN no va a Google',
    condition: { field: 'ean', operator: '=', value: 'vacío' },
    action: { type: 'block', channel: 'Google Shopping' },
    isActive: true,
    affectedCount: 0,
  },
  {
    id: '4',
    name: 'Sin stock no a Amazon',
    condition: { field: 'stock', operator: '=', value: '0' },
    action: { type: 'block', channel: 'Amazon' },
    isActive: false,
    affectedCount: 1,
  },
];
