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
    public function store(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
            'device_name' => ['sometimes', 'string', 'max:255'],
        ]);

        $email = $credentials['email'];
        $throttleKey = Str::transliterate(Str::lower($email) . '|' . $request->ip());

        // Rate Limit: 5 attempts per 15 minutes (900 seconds)
        if (RateLimiter::tooManyAttempts($throttleKey, 5)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            $minutes = ceil($seconds / 60);

            return response()->json([
                'message' => "Too many login attempts. Please try again in {$minutes} minutes."
            ], 429);
        }

        $user = User::where('email', $email)->first();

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

        // 3. Verify user role is 'admin' (only admins can access)
        if ($user->role !== 'admin') {
            RateLimiter::hit($throttleKey, 900);
            return response()->json(['message' => 'Access denied. Administrator privileges required.'], 403);
        }

        // 4. Verify password
        $wasSuccessful = Hash::check($credentials['password'], $user->password);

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

        if ($user->role !== 'admin') {
            return response()->json(['message' => 'Demo account must be an administrator.'], 403);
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
