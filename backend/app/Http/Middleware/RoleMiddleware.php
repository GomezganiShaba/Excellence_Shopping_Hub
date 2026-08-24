<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (!$user || !$user->is_active) {
            return response()->json(['message' => 'Unauthorized. Please sign in.'], 401);
        }

        if ($user->role !== 'admin' && !in_array($user->role, $roles, true)) {
            return response()->json(['message' => 'You do not have access to this operational area.'], 403);
        }

        return $next($request);
    }
}

