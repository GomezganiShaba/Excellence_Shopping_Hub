<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use App\Traits\Auditable;

class Client extends Model
{
    use HasFactory, SoftDeletes, Auditable;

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

<<<<<<< HEAD
    protected $appends = ['name'];

    public function getNameAttribute(): string
    {
        return $this->company_name ?: ($this->contact_person ?: 'Client');
    }

=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
    protected static function booted(): void
    {
        static::creating(fn (self $client) => $client->id ??= (string) Str::uuid());
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function invoices()
    {
        return $this->hasMany(Invoice::class);
    }
}
