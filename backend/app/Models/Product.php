<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Product extends Model
{
    use HasFactory, SoftDeletes;

    protected $keyType = 'string';
    public $incrementing = false;

    protected static function booted(): void
    {
        static::creating(fn (self $product) => $product->id ??= (string) Str::uuid());
    }

    protected $fillable = [
        'category_id',
        'supplier_id',
        'sku',
        'name',
        'slug',
        'description',
        'specifications',
        'cost_price',
        'selling_price',
        'weight',
        'dimensions',
        'images',
        'variants',
        'metadata',
        'stock_quantity',
        'min_stock_level',
        'status',
    ];

    protected $casts = [
        'cost_price' => 'decimal:2',
        'selling_price' => 'decimal:2',
        'weight' => 'decimal:3',
        'specifications' => 'array',
        'dimensions' => 'array',
        'images' => 'array',
        'variants' => 'array',
        'metadata' => 'array',
        'stock_quantity' => 'integer',
        'min_stock_level' => 'integer',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function supplier()
    {
        return $this->belongsTo(Supplier::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}
