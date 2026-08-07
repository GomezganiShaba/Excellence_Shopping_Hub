<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Shipment extends Model
{
    use Auditable;
    protected $keyType = 'string';
    public $incrementing = false;
    protected $fillable = ['order_id', 'tracking_number', 'carrier', 'service_type', 'shipping_cost', 'shipped_date', 'estimated_delivery', 'actual_delivery', 'status', 'origin_address', 'destination_address', 'tracking_history', 'carrier_details', 'weight', 'dimensions', 'items', 'notes', 'metadata', 'created_by', 'updated_by'];
    protected $casts = ['shipped_date' => 'datetime', 'estimated_delivery' => 'datetime', 'actual_delivery' => 'datetime', 'shipping_cost' => 'decimal:2', 'weight' => 'decimal:3', 'tracking_history' => 'array', 'carrier_details' => 'array', 'dimensions' => 'array', 'items' => 'array', 'metadata' => 'array'];
    protected static function booted(): void { static::creating(fn (self $model) => $model->id ??= (string) Str::uuid()); }
    public function order() { return $this->belongsTo(Order::class); }
}

