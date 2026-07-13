<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class LoginController extends Controller
{
    public function store(Request $request)
    {
        $credentials = $request->validate(['email' => ['required', 'email'], 'password' => ['required', 'string']]);
        $user = \App\Models\User::where('email', $credentials['email'])->first();

        if (! $user || ! $user->is_active || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json(['message' => 'The provided credentials are incorrect.'], 422);
        }

        $user->forceFill(['last_login_at' => now(), 'last_login_ip' => $request->ip()])->save();
        return response()->json(['user' => $user, 'token' => $user->createToken($request->input('device_name', 'web'))->plainTextToken]);
    }

    public function show(Request $request) { return response()->json(['user' => $request->user()]); }
    public function destroy(Request $request) { $request->user()->currentAccessToken()?->delete(); return response()->noContent(); }
}
