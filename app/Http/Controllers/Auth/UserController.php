<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Return the authenticated user with roles and profile.
     */
    public function __invoke(Request $request): JsonResponse
    {
        $user = $request->user();
        $user->load(['roles', 'mechProfile', 'ownerProfile']);

        return response()->json([
            'user' => $user,
        ]);
    }
}
