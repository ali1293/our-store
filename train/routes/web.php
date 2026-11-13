<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])
    ->name('home');
Route::get('/products',[ProductController::class,'index'])->name('products');
Route::get('/products/create',[ProductController::class,'create'])->middleware(['auth', 'admin'])->name('products.create');
Route::post('products',[ProductController::class,'store'])->middleware(['auth', 'admin'])->name('products.store');
Route::get('/products/{id}/edit',[ProductController::class,'edit'])->middleware(['auth', 'admin'])->name('products.edit');
Route::put('/products/{id}',[ProductController::class,'update'])->middleware(['auth', 'admin'])->name('products.update');
Route::delete('/products/{id}',[ProductController::class,'destroy'])->middleware(['auth', 'admin'])->name('products.destroy');
Route::get('/products/{id}',[ProductController::class,'show'])->name('products.show');
Route::get('/cart',[CartController::class,'index'])->name('cart');
Route::post('/cart/add/{id}',[CartController::class,'add'])->name('cart.add');
Route::delete('/cart/remove/{id}',[CartController::class,'remove'])->name('cart.remove');
Route::post('/cart/update/{id}',[CartController::class,'update'])->name('cart.update');
Route::post('/cart/clear',[CartController::class,'clear'])->name('cart.clear');
Route::get('/register',[AuthController::class,'showRegister'])->name('register.page');
Route::post('register',[AuthController::class,'register'])->name('register');
Route::get('/login',[AuthController::class,'showLogin'])->name('login.page');
Route::post('/login',[AuthController::class,'login'])->name('login');
Route::post('/logout',[AuthController::class,'logout'])->name('logout');
Route::get('/checkout',[CheckoutController::class,'index'])->middleware('auth')->name('checkout');
Route::post('/checkout',[CheckoutController::class,'store'])->middleware('auth')->name('checkout.store');
Route::get('/orders',[OrderController::class,'index'])->middleware('auth')->name('orders');
Route::get('/orders/{id}',[OrderController::class,'show'])->middleware('auth')->name('orders.show');
Route::get('/admin',[AdminController::class,'index'])->middleware(['auth','admin'])->name('admin.dashboard');
Route::get('/admin/products',[AdminController::class,'products'])->middleware(['auth','admin'])->name('admin.products');
Route::get('/admin/orders', [AdminController::class, 'orders'])->middleware(['auth', 'admin'])->name('admin.orders');
Route::get('/admin/orders/{id}', [AdminController::class, 'orderDetails'])->middleware(['auth', 'admin'])->name('admin.order-details');
Route::put('/admin/orders/{id}/status',[AdminController::class,'updateOrderStatus'])->middleware(['auth','admin'])->name('admin.order-status');
Route::get('/admin/users',[AdminController::class,'users'])->middleware('auth','admin')->name('admin.users');
Route::get('/admin/users/{id}',[AdminController::class,'userDetails'])->middleware('auth','admin')->name('admin.user-details');
Route::put('/admin/users/{id}/role', [AdminController::class, 'updateUserRole'])
    ->middleware(['auth', 'admin'])
    ->name('admin.user-role');

