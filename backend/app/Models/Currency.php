<?php

<<<<<<< HEAD
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Currency extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'code',
        'name',
        'symbol',
        'rate_to_usd',
        'rate_to_base',
        'is_base',
        'is_active',
        'rate_updated_at',
        'metadata',
    ];

    protected $casts = [
        'rate_to_usd' => 'decimal:6',
        'rate_to_base' => 'decimal:6',
        'is_base' => 'boolean',
        'is_active' => 'boolean',
        'rate_updated_at' => 'datetime',
        'metadata' => 'array',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $currency) => $currency->id ??= (string) Str::uuid());
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeBase($query)
    {
        return $query->where('is_base', true);
    }
}
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
