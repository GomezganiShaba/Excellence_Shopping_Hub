<?php

namespace App\Models;

use Illuminate\Support\Str;
use Laravel\Sanctum\PersonalAccessToken as SanctumPersonalAccessToken;

class PersonalAccessToken extends SanctumPersonalAccessToken
{
    protected $keyType = 'string';
    public $incrementing = false;

    protected static function booted(): void
    {
        static::creating(function (self $token): void {
            $token->id ??= (string) Str::uuid();
        });
    }

    /**
     * The project stores token IDs as UUIDs. Treat malformed legacy tokens as
     * unauthenticated instead of letting PostgreSQL raise a UUID cast error.
     */
    public static function findToken($token)
    {
        if (!str_contains($token, '|')) {
            return static::where('token', hash('sha256', $token))->first();
        }

        [$id, $plainTextToken] = explode('|', $token, 2);

        if (!Str::isUuid($id)) {
            return null;
        }

        $accessToken = static::find($id);

        return $accessToken && hash_equals($accessToken->token, hash('sha256', $plainTextToken))
            ? $accessToken
            : null;
    }
}
