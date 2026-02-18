<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public static $wrap = null;

    public function toArray(Request $request): array
    {
        $content = $this->content ?? [];
        $stock = (int) $this->stock;

        $descriptions = [];
        if ($this->relationLoaded('translations')) {
            foreach ($this->translations as $t) {
                $descriptions[$t->locale] = [
                    'title' => $t->name,
                    'description' => $t->descripcion,
                ];
            }
        }

        return [
            'id' => (string) $this->id,
            'sku' => $this->sku,
            'ean' => $content['ean'] ?? '',
            'name' => $this->nombre,
            'brand' => $content['brand'] ?? '',
            'category' => $content['category'] ?? '',
            'thumbnail' => $content['thumbnail'] ?? '/placeholder.svg',
            'mainSupplier' => $this->proveedor,
            'costPrice' => (float) $this->coste,
            'salePrice' => (float) $this->pvp,
            'stock' => $stock,
            'stockLevel' => self::getStockLevel($stock),
            'isActive' => $this->estado === 'activo',
            'hasCompetitorLowerPrice' => $content['hasCompetitorLowerPrice'] ?? false,
            'weight' => $content['weight'] ?? 0,
            'lastSaleDate' => $content['lastSaleDate'] ?? '',
            'lastVisitDate' => $content['lastVisitDate'] ?? '',
            'warehouseStock' => $content['warehouseStock'] ?? ['own' => 0, 'crossdocking' => 0],
            'supplierPricing' => $content['supplierPricing'] ?? [],
            'specs' => $content['specs'] ?? (object) [],
            'descriptions' => $descriptions,
        ];
    }

    private static function getStockLevel(int $stock): string
    {
        if ($stock === 0) return 'none';
        if ($stock < 10) return 'low';
        if ($stock < 50) return 'medium';
        return 'high';
    }
}
