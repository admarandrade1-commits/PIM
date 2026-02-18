<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::with('translations');

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('nombre', 'ILIKE', "%{$search}%")
                  ->orWhere('sku', 'ILIKE', "%{$search}%")
                  ->orWhereRaw("content->>'ean' ILIKE ?", ["%{$search}%"]);
            });
        }

        if ($brand = $request->query('brand')) {
            $query->whereRaw("content->>'brand' = ?", [$brand]);
        }

        if ($category = $request->query('category')) {
            $query->whereRaw("content->>'category' = ?", [$category]);
        }

        if ($supplier = $request->query('supplier')) {
            $query->where('proveedor', $supplier);
        }

        $products = $query->orderBy('id')->get();

        return ProductResource::collection($products);
    }

    public function show(string $id)
    {
        $product = Product::with('translations')->find((int) $id);

        if (!$product) {
            return response()->json(['error' => 'Product not found'], 404);
        }

        return new ProductResource($product);
    }

    public function update(Request $request, string $id)
    {
        $product = Product::find((int) $id);

        if (!$product) {
            return response()->json(['error' => 'Product not found'], 404);
        }

        $data = $request->all();

        $fillable = [];
        if (isset($data['nombre'])) $fillable['nombre'] = $data['nombre'];
        if (isset($data['proveedor'])) $fillable['proveedor'] = $data['proveedor'];
        if (isset($data['coste'])) $fillable['coste'] = $data['coste'];
        if (isset($data['pvp'])) $fillable['pvp'] = $data['pvp'];
        if (isset($data['stock'])) $fillable['stock'] = $data['stock'];
        if (isset($data['estado'])) $fillable['estado'] = $data['estado'];

        if (isset($data['content']) && is_array($data['content'])) {
            $fillable['content'] = array_merge($product->content ?? [], $data['content']);
        }

        $product->update($fillable);

        $product->load('translations');

        return new ProductResource($product);
    }
}
