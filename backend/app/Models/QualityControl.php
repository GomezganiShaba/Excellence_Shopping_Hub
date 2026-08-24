<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class QualityControl extends Model
{
    use Auditable;
    protected $keyType = 'string';
    public $incrementing = false;
    protected $fillable = ['order_id', 'inspector_id', 'inspection_date', 'status', 'checklist', 'findings', 'images', 'remarks', 'action_required', 'passing_score', 'actual_score', 'metadata'];
    protected $casts = ['inspection_date' => 'datetime', 'checklist' => 'array', 'findings' => 'array', 'images' => 'array', 'metadata' => 'array', 'passing_score' => 'decimal:2', 'actual_score' => 'decimal:2'];
    protected static function booted(): void { static::creating(fn (self $model) => $model->id ??= (string) Str::uuid()); }
    public function order() { return $this->belongsTo(Order::class); }
    public function inspector() { return $this->belongsTo(User::class, 'inspector_id'); }
}

