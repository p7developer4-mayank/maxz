<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\FrontendController;

// API routes should be handled by api.php, not web.php
// This route serves the frontend for all non-API routes
Route::get('/{any}', [FrontendController::class, 'index'])->where('any', '^(?!api/).*');

// Add specific frontend routes if needed
Route::get('/', [FrontendController::class, 'index']);
Route::get('/login', [FrontendController::class, 'index']);
Route::get('/register', [FrontendController::class, 'index']);
Route::get('/profile', [FrontendController::class, 'index']);
Route::get('/categories', [FrontendController::class, 'index']);
Route::get('/deals', [FrontendController::class, 'index']);
Route::get('/shop', [FrontendController::class, 'index']);
Route::get('/settings', [FrontendController::class, 'index']);
