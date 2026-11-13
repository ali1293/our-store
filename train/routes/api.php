<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Product;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\CheckoutController;
use App\Http\Controllers\Api\AdminOrderController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/products', [ProductController::class, 'index']);


Route::get('/products/{id}', [ProductController::class, 'show']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout',[AuthController::class,'logout'])->middleware('auth:sanctum');
Route::post('/register',[AuthController::class,'register']);
Route::get('/orders', [OrderController::class, 'index'])
    ->middleware('auth:sanctum');
    Route::get('/orders/{id}',[OrderController::class,'show'])->middleware('auth:sanctum');
    Route::post('/products',[ProductController::class,'store'])->middleware('auth:sanctum','admin');
    Route::put('/products/{id}',[ProductController::class,'update'])->middleware(['auth:sanctum','admin']);
Route::delete('/products/{id}', [ProductController::class, 'destroy'])
    ->middleware(['auth:sanctum', 'admin']);
    Route::post('/checkout',[CheckoutController::class,'store'])->middleware('auth:sanctum');
Route::get('admin/orders',[AdminOrderController::class,'index'])->middleware(['auth:sanctum','admin']);
Route::get('admin/orders/{id}',[AdminOrderController::class,'show'])->middleware(['auth:sanctum','admin']);
Route::patch('admin/orders/{id}/status',[AdminOrderController::class,'updateStatus'])->middleware(['auth:sanctum','admin']);

