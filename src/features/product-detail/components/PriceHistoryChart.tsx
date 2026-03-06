import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { TrendingUp, TrendingDown, Loader2 } from 'lucide-react';
import type { ProductData as Product } from '@/shared/types/product';

interface PriceHistoryChartProps {
  product: Product;
}

export function PriceHistoryChart({ product: _product }: PriceHistoryChartProps) {
  // TODO: Implementar usePriceHistory en features/product-detail/hooks/
  const data: null = null;
  const isLoading = false;
  const isError = false;
  const floorPrice = Math.round(_product.costPrice * 1.05 * 100) / 100;

  const trend = useMemo(() => {
    if (!data || data.length < 2) return null;
    return data[data.length - 1].salePrice - data[data.length - 2].salePrice;
  }, [data]);

  const chartData = useMemo(() => {
    if (!data) return [];
    return data.map((d) => ({
      ...d,
      amazon: d.competitors?.amazon,
      pcComponentes: d.competitors?.pcComponentes,
    }));
  }, [data]);

  const hasAmazon = data?.some((d) => d.competitors?.amazon != null) ?? false;
  const hasPcComponentes = data?.some((d) => d.competitors?.pcComponentes != null) ?? false;
  const isEmpty = !data || data.length === 0;

  if (isLoading) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Historial de Precios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[220px] flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError || isEmpty) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Historial de Precios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[220px] flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <TrendingUp className="w-8 h-8 text-muted-foreground/40" />
            <p className="text-xs">Sin historial de precios disponible</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">Historial de Precios — últimos {data.length} registros</CardTitle>
          {trend !== null && (
            <Badge variant={trend >= 0 ? 'default' : 'destructive'} className="text-[10px] gap-1">
              {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {trend >= 0 ? '+' : ''}{trend.toFixed(2)}€
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
            <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `${v}€`} />
            <Tooltip
              contentStyle={{ fontSize: 12, background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
              formatter={(value: number) => [`${value.toFixed(2)}€`]}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <ReferenceLine
              y={floorPrice}
              stroke="hsl(var(--destructive))"
              strokeDasharray="6 3"
              label={{ value: `Suelo: ${floorPrice}€`, position: 'right', fontSize: 10, fill: 'hsl(var(--destructive))' }}
            />
            <Line type="monotone" dataKey="salePrice" name="Tu precio" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            {hasAmazon && (
              <Line type="monotone" dataKey="amazon" name="Amazon" stroke="hsl(var(--warning))" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            )}
            {hasPcComponentes && (
              <Line type="monotone" dataKey="pcComponentes" name="PcComponentes" stroke="hsl(var(--success))" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            )}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
