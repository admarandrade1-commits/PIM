<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $table = 'products';

    protected $fillable = [
        'sku',
        'nombre',
        'proveedor',
        'coste',
        'pvp',
        'stock',
        'content',
        'estado',
    ];

    protected $casts = [
        'content' => 'array',
        'coste' => 'decimal:2',
        'pvp' => 'decimal:2',
        'stock' => 'integer',
    ];

    const CREATED_AT = 'created_at';
    const UPDATED_AT = 'updated_at';

    public function translations(): HasMany
    {
        return $this->hasMany(ProductTranslation::class);
    }
}
