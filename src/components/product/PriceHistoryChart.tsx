import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { mockPriceHistory } from '@/data/mockPriceHistory';
import type { Product } from '@/data/mockProducts';

interface PriceHistoryChartProps {
  product: Product;
}

export function PriceHistoryChart({ product }: PriceHistoryChartProps) {
  const data = mockPriceHistory[product.id] || [];
  const floorPrice = Math.round(product.costPrice * 1.05 * 100) / 100;

  const trend = useMemo(() => {
    if (data.length < 2) return 0;
    return data[data.length - 1].tuPrecio - data[data.length - 2].tuPrecio;
  }, [data]);

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">Repricing Dinámico — 30 días</CardTitle>
          <Badge variant={trend >= 0 ? 'default' : 'destructive'} className="text-[10px] gap-1">
            {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend >= 0 ? '+' : ''}{trend.toFixed(2)}€
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
            <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `${v}€`} />
            <Tooltip
              contentStyle={{ fontSize: 12, background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
              formatter={(value: number) => [`${value.toFixed(2)}€`]}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <ReferenceLine y={floorPrice} stroke="hsl(var(--destructive))" strokeDasharray="6 3" label={{ value: `Suelo: ${floorPrice}€`, position: 'right', fontSize: 10, fill: 'hsl(var(--destructive))' }} />
            <Line type="monotone" dataKey="tuPrecio" name="Tu precio" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="amazon" name="Amazon" stroke="hsl(var(--warning))" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            <Line type="monotone" dataKey="pcComponentes" name="PcComponentes" stroke="hsl(var(--success))" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
