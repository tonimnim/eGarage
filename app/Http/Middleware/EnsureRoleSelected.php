<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRoleSelected
{
    /**
     * Ensure the authenticated user has at least one Spatie role assigned.
     *
     * Social login users who haven't completed registration (role selection)
     * will be blocked with a 403 until they pick a role.
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->user() || ! $request->user()->roles()->exists()) {
            return response()->json([
                'message' => 'Role selection required',
            ], 403);
        }

        return $next($request);
    }
}
