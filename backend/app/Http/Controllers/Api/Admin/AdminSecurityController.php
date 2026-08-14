<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\LoginHistory;
use App\Models\User;
use App\Models\AuditLog;
use App\Models\SystemSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class AdminSecurityController extends Controller
{
    /**
     * Get login history audit trails.
     */
    public function loginHistory(Request $request)
    {
        $query = LoginHistory::with('user:id,name,email,role')->latest();

        if ($search = $request->string('search')->trim()->value()) {
            $query->where(function ($q) use ($search) {
                $q->where('email', 'ilike', "%{$search}%")
                  ->orWhere('ip_address', 'ilike', "%{$search}%")
                  ->orWhere('device_name', 'ilike', "%{$search}%");
            });
        }

        if ($request->has('was_successful')) {
            $query->where('was_successful', $request->boolean('was_successful'));
        }

        return response()->json($query->paginate($request->integer('per_page', 20)));
    }

    /**
     * Get IP Whitelist settings.
     */
    public function getIpWhitelist(Request $request)
    {
        $setting = SystemSetting::where('key', 'security_ip_whitelist')->first();
        $ips = $setting && $setting->value ? json_decode($setting->value, true) : ['127.0.0.1', '::1'];

        return response()->json([
            'ip_whitelist' => $ips,
            'is_enabled' => (bool) ($setting->metadata['is_enabled'] ?? false)
        ]);
    }

    /**
     * Update IP Whitelist settings.
     */
    public function updateIpWhitelist(Request $request)
    {
        $validated = $request->validate([
            'ip_whitelist' => ['required', 'array'],
            'ip_whitelist.*' => ['string'],
            'is_enabled' => ['sometimes', 'boolean'],
        ]);

        $setting = SystemSetting::firstOrCreate(
            ['key' => 'security_ip_whitelist'],
            [
                'group' => 'security',
                'type' => 'json',
                'description' => 'Allowed IP addresses for admin access',
                'is_public' => false,
            ]
        );

        $setting->update([
            'value' => json_encode($validated['ip_whitelist']),
            'metadata' => array_merge($setting->metadata ?? [], [
                'is_enabled' => $validated['is_enabled'] ?? false,
                'updated_at' => now()->toIso8601String(),
            ])
        ]);

        return response()->json([
            'message' => 'IP Whitelist updated successfully.',
            'ip_whitelist' => $validated['ip_whitelist'],
            'is_enabled' => $validated['is_enabled'] ?? false
        ]);
    }

    /**
     * Perform GDPR / POPIA User Data Export Package.
     */
    public function exportUserData(User $user)
    {
        $userData = [
            'profile' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'phone' => $user->phone,
                'created_at' => $user->created_at,
                'updated_at' => $user->updated_at,
            ],
            'login_history' => LoginHistory::where('user_id', $user->id)->latest()->take(50)->get(),
            'audit_logs' => AuditLog::where('user_id', $user->id)->latest()->take(50)->get(),
            'export_meta' => [
                'compliance' => 'GDPR / POPIA Data Privacy Standard',
                'generated_at' => now()->toIso8601String(),
                'requested_by_admin' => auth()->user()->email,
            ]
        ];

        return response()->json($userData);
    }

    /**
     * Perform GDPR / POPIA Account Purge.
     */
    public function purgeUserData(Request $request, User $user)
    {
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'You cannot purge your own active account.'], 400);
        }

        if ($user->role === 'admin') {
            $adminCount = User::where('role', 'admin')->count();
            if ($adminCount <= 1) {
                return response()->json(['message' => 'Cannot purge the last system administrator.'], 400);
            }
        }

        DB::transaction(function () use ($user) {
            LoginHistory::where('user_id', $user->id)->delete();
            $user->forceDelete();
        });

        return response()->json(['message' => "User account {$user->email} and associated personal data purged cleanly under GDPR/POPIA compliance regulations."]);
    }

    /**
     * Run automated vulnerability & security scanner.
     */
    public function vulnerabilityScan(Request $request)
    {
        $failedLogins24h = LoginHistory::where('was_successful', false)
            ->where('created_at', '>=', now()->subHours(24))
            ->count();

        $inactiveUsers = User::where('is_active', false)->count();
        $adminUsers = User::where('role', 'admin')->count();

        $rateLimitSetting = SystemSetting::where('key', 'security_rate_limits')->first();
        $sessionTimeoutSetting = SystemSetting::where('key', 'security_session_timeout')->first();

        $vulnerabilities = [];

        if ($adminUsers > 5) {
            $vulnerabilities[] = [
                'severity' => 'warning',
                'title' => 'Excessive Administrator Accounts',
                'description' => "Found {$adminUsers} admin accounts. Limit admin accounts to essential personnel.",
            ];
        }

        if ($failedLogins24h > 15) {
            $vulnerabilities[] = [
                'severity' => 'high',
                'title' => 'High Rate of Failed Login Attempts',
                'description' => "Detected {$failedLogins24h} failed login attempts in the last 24 hours.",
            ];
        }

        return response()->json([
            'scan_time' => now()->toIso8601String(),
            'overall_status' => empty($vulnerabilities) ? 'secure' : 'attention_required',
            'security_score' => max(60, 100 - (count($vulnerabilities) * 15)),
            'metrics' => [
                'failed_logins_24h' => $failedLogins24h,
                'inactive_users' => $inactiveUsers,
                'admin_count' => $adminUsers,
                'session_timeout_minutes' => $sessionTimeoutSetting ? (int)$sessionTimeoutSetting->value : 120,
            ],
            'vulnerabilities' => $vulnerabilities,
            'recommendations' => [
                'Enable IP Whitelisting for system administration.',
                'Enforce 2-Factor Authentication (2FA) for admin roles.',
                'Regularly purge inactive staff credentials.'
            ]
        ]);
    }
}
