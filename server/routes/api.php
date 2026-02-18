<?php

use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\AttributeDefinitionController;
use Illuminate\Support\Facades\Route;

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::put('/products/{id}', [ProductController::class, 'update']);

Route::get('/attribute-definitions', [AttributeDefinitionController::class, 'index']);
