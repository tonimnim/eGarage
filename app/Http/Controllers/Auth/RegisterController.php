<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules\Password;

class RegisterController extends Controller
{
    /**
     * Handle a registration request.
     */
    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'confirmed', Password::min(8)],
            'role' => ['required', 'string', 'in:owner,mech'],
            'mech_type' => ['required_if:role,mech', 'in:individual,garage'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
        ]);

        $user->assignRole($validated['role']);

        if ($validated['role'] === 'mech') {
            $user->mechProfile()->create([
                'type' => $validated['mech_type'],
                'address' => '',
                'latitude' => 0,
                'longitude' => 0,
            ]);
        }

        if ($validated['role'] === 'owner') {
            $user->ownerProfile()->create();
        }

        Auth::login($user);

        $user->load('roles');

        return response()->json([
            'user' => $user,
        ], 201);
    }
}
