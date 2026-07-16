<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Models\LoginHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class LoginController extends Controller
{
    public function store(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
            'device_name' => ['sometimes', 'string', 'max:255'],
        ]);

        $user = \App\Models\User::where('email', $credentials['email'])->first();
        $wasSuccessful = $user && $user->is_active && Hash::check($credentials['password'], $user->password);

        LoginHistory::create([
            'user_id' => $user?->id,
            'email' => $credentials['email'],
            'device_name' => $request->input('device_name', 'web'),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'was_successful' => $wasSuccessful,
        ]);

        if (! $wasSuccessful) {
            return response()->json(['message' => 'The provided credentials are incorrect.'], 422);
        }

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
