<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Supplier extends Model
{
    use HasFactory, SoftDeletes;

    protected $keyType = 'string';
    public $incrementing = false;

    protected static function booted(): void
    {
        static::creating(fn (self $supplier) => $supplier->id ??= (string) Str::uuid());
    }

    protected $fillable = [
        'supplier_code',
        'company_name',
        'contact_person',
        'email',
        'phone',
        'alternate_phone',
        'address',
        'website',
        'tax_id',
        'payment_terms',
        'bank_details',
        'preferences',
        'metadata',
        'status',
        'notes',
    ];

    protected $casts = [
        'bank_details' => 'array',
        'preferences' => 'array',
        'metadata' => 'array',
    ];

    public function products()
    {
        return $this->hasMany(Product::class);
    }
}
