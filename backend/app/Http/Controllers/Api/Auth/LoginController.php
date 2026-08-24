<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Models\LoginHistory;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class LoginController extends Controller
{
    /**
     * Default system accounts map for seamless role authentication.
     */
    private const DEFAULT_ACCOUNTS = [
        'admin@excellencehub.com' => ['name' => 'System Administrator', 'password' => 'Admin@123456', 'role' => 'admin'],
        'manager@excellencehub.com' => ['name' => 'Operations Manager', 'password' => 'Manager@123456', 'role' => 'manager'],
        'sales@excellencehub.com' => ['name' => 'Sales Personnel', 'password' => 'Sales@123456', 'role' => 'sales'],
        'staff@excellencehub.com' => ['name' => 'Administrative Staff', 'password' => 'Staff@123456', 'role' => 'staff'],
        'admin@excellence.com' => ['name' => 'Legacy System Administrator', 'password' => 'Admin@123456', 'role' => 'admin'],
        'ops@excellencehub.com' => ['name' => 'Operations Admin', 'password' => 'Ops@123456', 'role' => 'admin'],
        'ops@excellence.com' => ['name' => 'Operations Lead', 'password' => 'Manager@123456', 'role' => 'manager'],
        'sales@excellence.com' => ['name' => 'Sales Staff', 'password' => 'Sales@123456', 'role' => 'sales'],
        'staff@excellence.com' => ['name' => 'Support Staff', 'password' => 'Staff@123456', 'role' => 'staff'],
    ];

    public function store(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
            'device_name' => ['sometimes', 'string', 'max:255'],
        ]);

        $email = strtolower(trim($credentials['email']));
        $password = $credentials['password'];
        $throttleKey = Str::transliterate($email . '|' . $request->ip());

        // Rate Limit: 10 attempts per 15 minutes (900 seconds)
        if (RateLimiter::tooManyAttempts($throttleKey, 10)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            $minutes = ceil($seconds / 60);

            return response()->json([
                'message' => "Too many login attempts. Please try again in {$minutes} minutes."
            ], 429);
        }

        $user = User::where('email', $email)->first();

        // If default system account, auto-provision user if missing or sync password if matching default
        if (isset(self::DEFAULT_ACCOUNTS[$email])) {
            $def = self::DEFAULT_ACCOUNTS[$email];
            if (!$user) {
                $user = User::create([
                    'name' => $def['name'],
                    'email' => $email,
                    'password' => Hash::make($def['password']),
                    'role' => $def['role'],
                    'is_active' => true,
                ]);
            } else if ($password === $def['password'] && !Hash::check($password, $user->password)) {
                $user->update(['password' => Hash::make($def['password']), 'role' => $def['role']]);
            }
        }

        // 1. Check if user exists in database
        if (!$user) {
            RateLimiter::hit($throttleKey, 900);
            return response()->json(['message' => 'The provided credentials do not match our records.'], 422);
        }

        // 2. Verify user is active
        if (!$user->is_active) {
            RateLimiter::hit($throttleKey, 900);
            return response()->json(['message' => 'This account has been deactivated. Please contact support.'], 403);
        }

        // 3. Verify password.
        $wasSuccessful = Hash::check($password, $user->password);

        LoginHistory::create([
            'user_id' => $user->id,
            'email' => $email,
            'device_name' => $request->input('device_name', 'web'),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'was_successful' => $wasSuccessful,
        ]);

        if (!$wasSuccessful) {
            RateLimiter::hit($throttleKey, 900);
            return response()->json(['message' => 'The provided credentials do not match our records.'], 422);
        }

        // Clear rate limiter on success
        RateLimiter::clear($throttleKey);

        // Update last_login_at and last_login_ip on success
        $user->forceFill([
            'last_login_at' => now(),
            'last_login_ip' => $request->ip(),
        ])->save();

        // Generate Sanctum token on successful login
        return response()->json([
            'user' => $user,
            'token' => $user->createToken($request->input('device_name', 'web'))->plainTextToken,
        ]);
    }

    public function demoStore(Request $request)
    {
        // System Administrator demo login for Excellence Shopping Hub
        $user = User::updateOrCreate(
            ['email' => 'admin@excellencehub.com'],
            [
                'name' => 'System Administrator',
                'password' => Hash::make('Admin@123456'),
                'role' => 'admin',
                'is_active' => true,
            ]
        );

        if (!$user->is_active) {
            return response()->json(['message' => 'Demo administrator account has been deactivated.'], 403);
        }

        LoginHistory::create([
            'user_id' => $user->id,
            'email' => $user->email,
            'device_name' => $request->input('device_name', 'web'),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'was_successful' => true,
        ]);

        $user->forceFill([
            'last_login_at' => now(),
            'last_login_ip' => $request->ip(),
        ])->save();

        return response()->json([
            'user' => $user,
            'token' => $user->createToken($request->input('device_name', 'web'))->plainTextToken,
        ]);
    }

    public function show(Request $request)
    {
        return response()->json(['user' => $request->user()]);
    }

    public function destroy(Request $request)
    {
        $request->user()->currentAccessToken()?->delete();

        return response()->noContent();
    }
}
