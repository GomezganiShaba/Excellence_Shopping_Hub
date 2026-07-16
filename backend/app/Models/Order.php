<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use App\Traits\Auditable;

class Order extends Model
{
    use HasFactory, SoftDeletes, Auditable;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'order_number',
        'client_id',
        'order_date',
        'estimated_delivery_date',
        'actual_delivery_date',
        'subtotal',
        'shipping_cost',
        'customs_duty',
        'service_fee',
        'tax',
        'discount',
        'total_amount',
        'currency_code',
        'exchange_rate',
        'amount_in_base_currency',
        'status',
        'payment_status',
        'shipping_method',
        'tracking_number',
        'shipping_details',
        'notes',
        'internal_notes',
        'metadata',
        'custom_fields',
        'created_by',
        'updated_by',
        'status_changed_at',
    ];

    protected $casts = [
        'order_date' => 'datetime',
        'estimated_delivery_date' => 'datetime',
        'actual_delivery_date' => 'datetime',
        'subtotal' => 'decimal:2',
        'shipping_cost' => 'decimal:2',
        'customs_duty' => 'decimal:2',
        'service_fee' => 'decimal:2',
        'tax' => 'decimal:2',
        'discount' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'exchange_rate' => 'decimal:4',
        'amount_in_base_currency' => 'decimal:2',
        'shipping_details' => 'array',
        'metadata' => 'array',
        'custom_fields' => 'array',
        'status_changed_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $order) => $order->id ??= (string) Str::uuid());
    }

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function invoice()
    {
        return $this->hasOne(Invoice::class);
    }

    public function shipment()
    {
        return $this->hasOne(Shipment::class);
    }

    public function qualityControls()
    {
        return $this->hasMany(QualityControl::class);
    }
}
