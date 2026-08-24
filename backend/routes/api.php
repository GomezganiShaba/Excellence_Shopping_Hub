<?php

use App\Http\Controllers\Api\Auth\LoginController;
use App\Http\Controllers\Api\Auth\RegisterController;
use App\Http\Controllers\Api\Auth\PasswordResetController;
use App\Http\Controllers\Api\Clients\ClientController;
use App\Http\Controllers\Api\Dashboard\DashboardController;
use App\Http\Controllers\Api\Orders\OrderController;
use App\Http\Controllers\Api\Orders\QualityControlController;
use App\Http\Controllers\Api\Orders\ShipmentController;
use App\Http\Controllers\Api\Files\FileUploadController;
use App\Http\Controllers\Api\Reports\ReportController;
use App\Http\Controllers\Api\Settings\ProfileController;
use App\Http\Controllers\Api\Settings\UserController;
use App\Http\Controllers\Api\Settings\SystemSettingsController;
use App\Http\Controllers\Api\Admin\UserController as AdminUserController;
use App\Http\Controllers\Api\Admin\SystemHealthController;
use App\Http\Controllers\Api\Admin\NotificationController;
use App\Http\Controllers\Api\Admin\AdminSecurityController;
use App\Http\Controllers\Api\Admin\BackupController;
use App\Http\Controllers\Api\Products\ProductController;
use App\Http\Controllers\Api\Invoices\InvoiceController;
use Illuminate\Support\Facades\Route;

// Public Authentication Routes
Route::post('login', [LoginController::class, 'store'])->middleware('throttle:login');
Route::post('demo-login', [LoginController::class, 'demoStore']);
Route::post('auth/login', [LoginController::class, 'store'])->middleware('throttle:login');
Route::post('auth/demo-login', [LoginController::class, 'demoStore']);

Route::post('auth/register', [RegisterController::class, 'store'])->middleware('throttle:10,1');
Route::post('auth/forgot-password', [PasswordResetController::class, 'sendLink'])->middleware('throttle:5,1');
Route::post('auth/reset-password', [PasswordResetController::class, 'reset'])->middleware('throttle:5,1');

// Protected API Routes with Full RBAC Enforcement
Route::middleware('auth:sanctum')->group(function (): void {
    // Session & Current User
    Route::get('me', [LoginController::class, 'show']);
    Route::post('logout', [LoginController::class, 'destroy']);
    Route::get('auth/me', [LoginController::class, 'show']);
    Route::post('auth/logout', [LoginController::class, 'destroy']);

    // Clients Module (Admin/Manager: Full, Sales: C,R,U, Staff: R)
    Route::get('clients', [ClientController::class, 'index'])->middleware('role:manager,sales,staff');
    Route::get('clients/{client}', [ClientController::class, 'show'])->middleware('role:manager,sales,staff');
    Route::post('clients', [ClientController::class, 'store'])->middleware('role:manager,sales');
    Route::match(['put', 'patch'], 'clients/{client}', [ClientController::class, 'update'])->middleware('role:manager,sales');
    Route::delete('clients/{client}', [ClientController::class, 'destroy'])->middleware('role:manager');

    // Orders Module (Admin/Manager: Full, Sales: C,R,U, Staff: R)
    Route::get('orders', [OrderController::class, 'index'])->middleware('role:manager,sales,staff');
    Route::get('orders/{order}', [OrderController::class, 'show'])->middleware('role:manager,sales,staff');
    Route::post('orders', [OrderController::class, 'store'])->middleware('role:manager,sales');
    Route::match(['put', 'patch'], 'orders/{order}', [OrderController::class, 'update'])->middleware('role:manager,sales');
    Route::delete('orders/{order}', [OrderController::class, 'destroy'])->middleware('role:manager');

    // Products Module (Admin/Manager: Full, Sales: R, Staff: None)
    Route::get('products/export', [ProductController::class, 'export'])->middleware('role:manager');
    Route::get('products', [ProductController::class, 'index'])->middleware('role:manager,sales');
    Route::get('products/{product}', [ProductController::class, 'show'])->middleware('role:manager,sales');
    Route::post('products', [ProductController::class, 'store'])->middleware('role:manager');
    Route::match(['put', 'patch'], 'products/{product}', [ProductController::class, 'update'])->middleware('role:manager');
    Route::delete('products/{product}', [ProductController::class, 'destroy'])->middleware('role:manager');

    // Invoices Module (Admin: Full, Manager: R & Export, Sales: R, Staff: R)
    Route::get('invoices/export', [InvoiceController::class, 'export'])->middleware('role:manager');
    Route::get('invoices', [InvoiceController::class, 'index'])->middleware('role:manager,sales,staff');
    Route::get('invoices/{invoice}', [InvoiceController::class, 'show'])->middleware('role:manager,sales,staff');
    Route::post('invoices/{invoice}/approve', [InvoiceController::class, 'approve'])->middleware('admin');
    Route::post('invoices', [InvoiceController::class, 'store'])->middleware('admin');
    Route::match(['put', 'patch'], 'invoices/{invoice}', [InvoiceController::class, 'update'])->middleware('admin');
    Route::delete('invoices/{invoice}', [InvoiceController::class, 'destroy'])->middleware('admin');

    // Shipments & Quality Control
    Route::apiResource('shipments', ShipmentController::class)->except(['create', 'edit'])->middleware('role:manager,staff');
    Route::post('shipments/{shipment}/approve', [ShipmentController::class, 'approve'])->middleware('role:manager');
    Route::apiResource('quality-controls', QualityControlController::class)->except(['create', 'edit'])->middleware('role:manager,staff');
    Route::post('files/qc-photo', [FileUploadController::class, 'store'])->middleware('role:manager,staff');
    
    // Dashboard & Reports
    Route::get('dashboard', DashboardController::class);
    Route::get('reports', [ReportController::class, 'index'])->middleware('role:manager');
    Route::get('reports/revenue', [ReportController::class, 'revenue'])->middleware('role:manager')->name('reports.revenue');
    Route::get('reports/clients', [ReportController::class, 'clients'])->middleware('role:manager')->name('reports.clients');
    Route::get('reports/sales', [ReportController::class, 'sales'])->middleware('role:manager,sales')->name('reports.sales');
    
    // Profile Management
    Route::get('settings/profile', [ProfileController::class, 'show']);
    Route::put('settings/profile', [ProfileController::class, 'update']);
    Route::put('settings/profile/password', [ProfileController::class, 'updatePassword']);
    
    // Manager Read-Only User List & System Health
    Route::get('admin/users', [AdminUserController::class, 'index'])->middleware('role:manager');
    Route::get('admin/system-health', [SystemHealthController::class, 'index'])->middleware('role:manager');

    // Audit logs (Admin only)
    Route::get('settings/audit-logs', [UserController::class, 'auditLogs'])->middleware('admin');
    Route::apiResource('settings/users', UserController::class);

    // Full System Administrator Access (Strict Admin Middleware)
    Route::middleware('admin')->group(function (): void {
        Route::get('admin/users-export', [AdminUserController::class, 'export']);
        Route::post('admin/users/{user}/reset-password', [AdminUserController::class, 'resetPassword']);
        Route::post('admin/users', [AdminUserController::class, 'store']);
        Route::get('admin/users/{user}', [AdminUserController::class, 'show']);
        Route::match(['put', 'patch'], 'admin/users/{user}', [AdminUserController::class, 'update']);
        Route::delete('admin/users/{user}', [AdminUserController::class, 'destroy']);

        Route::apiResource('admin/system-settings', SystemSettingsController::class)
            ->parameters(['system-settings' => 'systemSetting']);

        Route::get('admin/system-health/export', [SystemHealthController::class, 'exportHealth']);
        Route::post('admin/maintenance/clear-cache', [SystemHealthController::class, 'clearCache']);
        Route::post('admin/maintenance/backup', [SystemHealthController::class, 'triggerBackup']);
        Route::post('admin/maintenance/optimize-db', [SystemHealthController::class, 'optimizeDb']);
        Route::get('admin/maintenance/error-logs', [SystemHealthController::class, 'errorLogs']);

        Route::get('admin/backups', [BackupController::class, 'index']);
        Route::post('admin/backups', [BackupController::class, 'store']);
        Route::get('admin/backups/{filename}/download', [BackupController::class, 'download']);
        Route::delete('admin/backups/{filename}', [BackupController::class, 'destroy']);

        Route::get('admin/security/login-history', [AdminSecurityController::class, 'loginHistory']);
        Route::get('admin/security/ip-whitelist', [AdminSecurityController::class, 'getIpWhitelist']);
        Route::post('admin/security/ip-whitelist', [AdminSecurityController::class, 'updateIpWhitelist']);
        Route::get('admin/security/vulnerability-scan', [AdminSecurityController::class, 'vulnerabilityScan']);
        Route::get('admin/compliance/export-user-data/{user}', [AdminSecurityController::class, 'exportUserData']);
        Route::post('admin/compliance/purge-user-data/{user}', [AdminSecurityController::class, 'purgeUserData']);

        Route::get('admin/notifications', [NotificationController::class, 'index']);
        Route::put('admin/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
        Route::post('admin/notifications/mark-all-read', [NotificationController::class, 'markAllAsRead']);
    });
});
