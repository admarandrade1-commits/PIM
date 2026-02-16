export interface PricePoint {
  date: string;
  tuPrecio: number;
  amazon: number;
  pcComponentes: number;
}

// Generate 30 days of mock price history
function generatePriceHistory(basePrice: number): PricePoint[] {
  const data: PricePoint[] = [];
  const now = new Date('2026-02-10');
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const jitter = () => (Math.random() - 0.5) * basePrice * 0.06;
    data.push({
      date: d.toISOString().slice(5, 10), // MM-DD
      tuPrecio: Math.round((basePrice + jitter()) * 100) / 100,
      amazon: Math.round((basePrice * 0.97 + jitter()) * 100) / 100,
      pcComponentes: Math.round((basePrice * 1.02 + jitter()) * 100) / 100,
    });
  }
  return data;
}

// Keyed by product ID
export const mockPriceHistory: Record<string, PricePoint[]> = {
  '1': generatePriceHistory(1399),
  '2': generatePriceHistory(1319),
  '3': generatePriceHistory(1899),
  '4': generatePriceHistory(1449),
  '5': generatePriceHistory(1299),
  '6': generatePriceHistory(1599),
  '7': generatePriceHistory(1099),
  '8': generatePriceHistory(2199),
  '9': generatePriceHistory(999),
  '10': generatePriceHistory(1849),
  '11': generatePriceHistory(899),
  '12': generatePriceHistory(2299),
  '13': generatePriceHistory(1899),
  '14': generatePriceHistory(1749),
  '15': generatePriceHistory(3499),
  '16': generatePriceHistory(1399),
  '17': generatePriceHistory(1099),
  '18': generatePriceHistory(899),
  '19': generatePriceHistory(699),
  '20': generatePriceHistory(1349),
};
