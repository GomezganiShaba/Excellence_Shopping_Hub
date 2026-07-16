<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class AuditLog extends Model
{
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'auditable_type',
        'auditable_id',
        'user_id',
        'event',
        'ip_address',
        'user_agent',
        'old_values',
        'new_values',
        'context',
    ];

    protected $casts = [
        'old_values' => 'array',
        'new_values' => 'array',
        'context' => 'array',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $log) => $log->id ??= (string) Str::uuid());
    }

    public function auditable()
    {
        return $this->morphTo();
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
