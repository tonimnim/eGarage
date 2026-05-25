<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// All frontend routes are handled by Next.js.
// Laravel serves only as an API backend via routes/api.php.

// Stub `login` route so framework calls to route('login') (e.g. from
// the unauthenticated exception handler) resolve cleanly — JSON 401 for
// API/JSON callers, redirect to the SPA login page for browser callers.
Route::get('/login', function (Request $request) {
    if ($request->expectsJson()) {
        return response()->json(['message' => 'Unauthenticated.'], 401);
    }

    return redirect(rtrim(config('app.frontend_url'), '/') . '/login');
})->name('login');
