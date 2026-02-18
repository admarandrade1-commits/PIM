<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductTranslation extends Model
{
    protected $table = 'product_translations';

    public $timestamps = false;

    protected $fillable = [
        'product_id',
        'locale',
        'name',
        'descripcion',
        'slug',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
