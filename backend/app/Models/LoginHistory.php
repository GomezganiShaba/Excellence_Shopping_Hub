<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class LoginHistory extends Model
{
    use HasFactory;

    protected $table = 'login_histories';
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'user_id',
        'email',
        'device_name',
        'ip_address',
        'user_agent',
        'was_successful',
    ];

    protected $casts = [
        'was_successful' => 'boolean',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $history) => $history->id ??= (string) Str::uuid());
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
