<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes, Auditable;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'phone',
        'avatar',
        'preferences',
        'permissions',
        'is_active',
<<<<<<< HEAD
        'must_change_password',
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
        'last_login_at',
        'last_login_ip',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'preferences' => 'array',
        'permissions' => 'array',
        'is_active' => 'boolean',
<<<<<<< HEAD
        'must_change_password' => 'boolean',
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
        'last_login_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(fn (self $user) => $user->id ??= (string) Str::uuid());
    }

    public function createdOrders()
    {
        return $this->hasMany(Order::class, 'created_by');
    }

    public function updatedOrders()
    {
        return $this->hasMany(Order::class, 'updated_by');
    }

    public function inspections()
    {
        return $this->hasMany(QualityControl::class, 'inspector_id');
    }

    public function loginHistories()
    {
        return $this->hasMany(LoginHistory::class);
    }

    public function hasRole(string $role): bool
    {
        return $this->role === $role;
    }

    public function hasPermission(string $permission): bool
    {
        $permissions = [
            'admin' => ['*'],
            'manager' => ['view_orders', 'update_orders', 'view_clients', 'view_reports', 'manage_team', 'view_invoices', 'view_products'],
            'sales' => ['create_orders', 'edit_orders', 'create_clients', 'edit_clients', 'view_products', 'view_orders', 'view_clients', 'view_invoices'],
            'staff' => ['view_orders', 'view_clients', 'view_invoices', 'upload_documents'],
        ];

        $userPermissions = $permissions[$this->role] ?? [];

        return in_array('*', $userPermissions, true) || in_array($permission, $userPermissions, true) || $this->role === 'admin';
    }
}

