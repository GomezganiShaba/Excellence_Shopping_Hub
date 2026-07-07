<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Client extends Model
{
    use HasFactory, SoftDeletes;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'client_code',
        'company_name',
        'contact_person',
        'email',
        'phone',
        'alternate_phone',
        'billing_address',
        'shipping_address',
        'client_type',
        'status',
        'preferences',
        'metadata',
        'total_spent',
        'total_orders',
        'last_order_date',
        'notes',
    ];

    protected $casts = [
        'preferences' => 'array',
        'metadata' => 'array',
        'total_spent' => 'decimal:2',
        'total_orders' => 'integer',
        'last_order_date' => 'datetime',
    ];

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function invoices()
    {
        return $this->hasMany(Invoice::class);
    }
}
