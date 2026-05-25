<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\UserController;
use App\Http\Controllers\Api\MechanicController;

/*
|--------------------------------------------------------------------------
| Public Auth Routes
|--------------------------------------------------------------------------
*/

Route::post('/register', RegisterController::class);
Route::post('/login', LoginController::class);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', LogoutController::class);
    Route::get('/user', UserController::class);

    Route::get('/mechanics/nearby', [MechanicController::class, 'index']);
});

/*
|--------------------------------------------------------------------------
| Role-Specific Route Groups (for later use)
|--------------------------------------------------------------------------
|
| Route::middleware(['auth:sanctum', 'role:admin'])->prefix('admin')->group(function () {
|     //
| });
|
| Route::middleware(['auth:sanctum', 'role:owner'])->prefix('owner')->group(function () {
|     //
| });
|
| Route::middleware(['auth:sanctum', 'role:mech'])->prefix('mech')->group(function () {
|     //
| });
|
*/
