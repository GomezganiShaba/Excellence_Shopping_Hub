<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Invoice extends Model
{
    use HasFactory, SoftDeletes;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'invoice_number',
        'order_id',
        'client_id',
        'invoice_date',
        'due_date',
        'paid_date',
        'subtotal',
        'tax',
        'total_amount',
        'amount_paid',
        'balance_due',
        'status',
        'currency_code',
        'exchange_rate',
        'payment_method',
        'transaction_id',
        'payment_details',
        'billing_address',
        'shipping_address',
        'notes',
        'terms',
        'metadata',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'invoice_date' => 'datetime',
        'due_date' => 'datetime',
        'paid_date' => 'datetime',
        'subtotal' => 'decimal:2',
        'tax' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'amount_paid' => 'decimal:2',
        'balance_due' => 'decimal:2',
        'exchange_rate' => 'decimal:4',
        'payment_details' => 'array',
        'metadata' => 'array',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $invoice) => $invoice->id ??= (string) Str::uuid());
    }

    public function order()
    {
        return $this->belongsTo(Order::class);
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
}
