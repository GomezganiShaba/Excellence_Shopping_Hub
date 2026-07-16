<?php

namespace App\Traits;

use App\Models\AuditLog;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Request;

trait Auditable
{
    protected static function bootAuditable()
    {
        static::created(function ($model) {
            static::logAudit($model, 'created', null, $model->getAttributes());
        });

        static::updated(function ($model) {
            $old = [];
            $new = [];
            foreach ($model->getDirty() as $key => $value) {
                $old[$key] = $model->getOriginal($key);
                $new[$key] = $value;
            }
            static::logAudit($model, 'updated', $old, $new);
        });

        static::deleted(function ($model) {
            static::logAudit($model, 'deleted', $model->getAttributes(), null);
        });
    }

    protected static function logAudit($model, string $event, ?array $old, ?array $new)
    {
        // Don't log if only updated_at changed
        if ($event === 'updated' && count($new) === 1 && isset($new['updated_at'])) {
            return;
        }

        AuditLog::create([
            'auditable_type' => get_class($model),
            'auditable_id' => $model->id,
            'user_id' => Auth::id(),
            'event' => $event,
            'ip_address' => Request::ip(),
            'user_agent' => Request::userAgent(),
            'old_values' => $old,
            'new_values' => $new,
        ]);
    }
}
