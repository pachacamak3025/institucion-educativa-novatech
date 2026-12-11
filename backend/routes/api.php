<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\InstitucionController;

Route::get('/institucion', [InstitucionController::class, 'index']);