<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class SystemSetting extends Model
{
    use Auditable;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'group', 'key', 'value', 'type', 'description', 'is_public', 'is_encrypted', 'metadata',
    ];

    protected $casts = [
        'is_public' => 'boolean',
        'is_encrypted' => 'boolean',
        'metadata' => 'array',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $setting) => $setting->id ??= (string) Str::uuid());
    }
}

