<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/status', function () {
    return response()->json([
        'status' => 'OK',
        'message' => 'API is running!',
        'timestamp' => now()->toIso8601String()
    ]);
});

// Backoffice Routes
Route::prefix('backoffice')->name('api.backoffice.')->middleware(['auth:sanctum,admin'])->group(function () {
    Route::apiResource('addresses', \App\Http\Controllers\Api\Backoffice\AddressController::class);
    Route::apiResource('attributes', \App\Http\Controllers\Api\Backoffice\AttributeController::class);
    Route::apiResource('attribute-values', \App\Http\Controllers\Api\Backoffice\AttributeValueController::class);
    Route::apiResource('carts', \App\Http\Controllers\Api\Backoffice\CartController::class);
    Route::apiResource('cart-items', \App\Http\Controllers\Api\Backoffice\CartItemController::class);
    Route::apiResource('categories', \App\Http\Controllers\Api\Backoffice\CategoryController::class);
    Route::apiResource('orders', \App\Http\Controllers\Api\Backoffice\OrderController::class);
    Route::apiResource('order-items', \App\Http\Controllers\Api\Backoffice\OrderItemController::class);
    Route::apiResource('products', \App\Http\Controllers\Api\Backoffice\ProductController::class);
    Route::apiResource('product-images', \App\Http\Controllers\Api\Backoffice\ProductImageController::class);
    Route::apiResource('product-variants', \App\Http\Controllers\Api\Backoffice\ProductVariantController::class);
    Route::apiResource('testimonials', \App\Http\Controllers\Api\Backoffice\TestimonialController::class);
    Route::apiResource('users', \App\Http\Controllers\Api\Backoffice\UserController::class);
});

// Store Routes
Route::prefix('store')->name('api.store.')->group(function () {
    // Read-only endpoints for products and categories
    Route::get('/categories', [\App\Http\Controllers\Api\Store\StoreController::class, 'categories'])->name('categories');
    Route::get('/products/featured', [\App\Http\Controllers\Api\Store\StoreController::class, 'featuredProducts'])->name('products.featured');
    Route::get('/products', [\App\Http\Controllers\Api\Store\StoreController::class, 'products'])->name('products.index');
    Route::get('/products/{slug}', [\App\Http\Controllers\Api\Store\StoreController::class, 'product'])->name('products.show');
    
    // Auth Routes
    Route::post('/register', [\App\Http\Controllers\Api\Store\AuthController::class, 'register']);
    Route::post('/login', [\App\Http\Controllers\Api\Store\AuthController::class, 'login']);
    Route::post('/logout', [\App\Http\Controllers\Api\Store\AuthController::class, 'logout'])->middleware('auth:sanctum,store');
    Route::get('/me', [\App\Http\Controllers\Api\Store\AuthController::class, 'me'])->middleware('auth:sanctum,store');
    
    // Cart (Guest & Auth)
    Route::get('/cart', [\App\Http\Controllers\Api\Store\CartController::class, 'getCart']);
    Route::post('/cart', [\App\Http\Controllers\Api\Store\CartController::class, 'addItem']);
    Route::put('/cart/{itemId}', [\App\Http\Controllers\Api\Store\CartController::class, 'updateItem']);
    Route::delete('/cart/{itemId}', [\App\Http\Controllers\Api\Store\CartController::class, 'removeItem']);
    Route::post('/cart/merge', [\App\Http\Controllers\Api\Store\CartController::class, 'mergeCart'])->middleware('auth:sanctum,store');
    
    // Checkout (Guest & Auth)
    Route::post('/checkout', [\App\Http\Controllers\Api\Store\CheckoutController::class, 'placeOrder']);
    
    // Payments (Guest & Auth)
    Route::post('/payment/mercadopago/{orderId}', [\App\Http\Controllers\Api\Store\MercadoPagoController::class, 'createPreference']);
    
    // MyAccount Protected Routes
    Route::prefix('myaccount')->name('myaccount.')->middleware('auth:sanctum,store')->group(function () {
        Route::get('/profile', [\App\Http\Controllers\Api\Store\MyAccount\ProfileController::class, 'show'])->name('profile.show');
        Route::put('/profile', [\App\Http\Controllers\Api\Store\MyAccount\ProfileController::class, 'update'])->name('profile.update');
        
        // Customer Orders
        Route::get('/orders', [\App\Http\Controllers\Api\Store\MyAccount\OrderController::class, 'index']);
        Route::get('/orders/{reference}', [\App\Http\Controllers\Api\Store\MyAccount\OrderController::class, 'show']);
        
        // Customer Addresses
        Route::get('/addresses', [\App\Http\Controllers\Api\Store\MyAccount\AddressController::class, 'index']);
        Route::post('/addresses', [\App\Http\Controllers\Api\Store\MyAccount\AddressController::class, 'store']);
        Route::put('/addresses/{id}', [\App\Http\Controllers\Api\Store\MyAccount\AddressController::class, 'update']);
        Route::delete('/addresses/{id}', [\App\Http\Controllers\Api\Store\MyAccount\AddressController::class, 'destroy']);
    });
});

// Prestashop Legacy Routes (Dynamic Endpoint for all tables)
Route::prefix('prestashop')->name('api.prestashop.')->group(function () {
    Route::get('/{table}', [\App\Http\Controllers\Api\PrestashopController::class, 'index']);
    Route::get('/{table}/{id}', [\App\Http\Controllers\Api\PrestashopController::class, 'show']);
});
