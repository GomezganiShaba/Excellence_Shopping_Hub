<?php

use App\Http\Controllers\Api\Auth\LoginController;
use App\Http\Controllers\Api\Auth\RegisterController;
use App\Http\Controllers\Api\Auth\PasswordResetController;
use App\Http\Controllers\Api\Clients\ClientController;
use App\Http\Controllers\Api\Dashboard\DashboardController;
use App\Http\Controllers\Api\Orders\OrderController;
use App\Http\Controllers\Api\Reports\ReportController;
use App\Http\Controllers\Api\Settings\ProfileController;
use App\Http\Controllers\Api\Settings\UserController;
use App\Http\Controllers\Api\Admin\UserController as AdminUserController;
use Illuminate\Support\Facades\Route;

// Public Authentication Routes
Route::post('login', [LoginController::class, 'store'])->middleware('throttle:login');
Route::post('demo-login', [LoginController::class, 'demoStore']);
Route::post('auth/login', [LoginController::class, 'store'])->middleware('throttle:login');
Route::post('auth/demo-login', [LoginController::class, 'demoStore']);

Route::post('auth/register', [RegisterController::class, 'store'])->middleware('throttle:10,1');
Route::post('auth/forgot-password', [PasswordResetController::class, 'sendLink'])->middleware('throttle:5,1');
Route::post('auth/reset-password', [PasswordResetController::class, 'reset'])->middleware('throttle:5,1');

// Protected API Routes
Route::middleware('auth:sanctum')->group(function (): void {
    // Session & Current User
    Route::get('me', [LoginController::class, 'show']);
    Route::post('logout', [LoginController::class, 'destroy']);
    Route::get('auth/me', [LoginController::class, 'show']);
    Route::post('auth/logout', [LoginController::class, 'destroy']);

    // Core Resources
    Route::apiResource('clients', ClientController::class);
    Route::apiResource('orders', OrderController::class);
    Route::get('dashboard', DashboardController::class);
    
    // Reports
    Route::get('reports', [ReportController::class, 'index']);
    Route::get('reports/revenue', [ReportController::class, 'revenue'])->name('reports.revenue');
    Route::get('reports/sales', [ReportController::class, 'sales'])->name('reports.sales');
    Route::get('reports/clients', [ReportController::class, 'clients'])->name('reports.clients');
    
    // Profile Management
    Route::get('settings/profile', [ProfileController::class, 'show']);
    Route::put('settings/profile', [ProfileController::class, 'update']);
    Route::put('settings/profile/password', [ProfileController::class, 'updatePassword']);
    
    // Audit logs
    Route::get('settings/audit-logs', [UserController::class, 'auditLogs']);

    // Legacy Settings User Resource (admin-only checked in controller)
    Route::apiResource('settings/users', UserController::class);

    // New Admin User Management (Strict Admin Middleware protected)
    Route::middleware('admin')->group(function (): void {
        Route::apiResource('admin/users', AdminUserController::class);
    });
});
