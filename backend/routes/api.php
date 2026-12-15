<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\NoteController;
use App\Http\Controllers\StudyPlanController;
use App\Http\Controllers\GradeController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\StudySessionController;
use App\Http\Controllers\StudyStatsController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public authentication routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Authentication routes
    Route::get('/user', [AuthController::class, 'getUser']);
    Route::post('/user/update', [AuthController::class, 'updateProfile']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Task routes
    Route::apiResource('tasks', TaskController::class);

    // Note routes
    Route::apiResource('notes', NoteController::class);

    // Study Plan routes
    Route::apiResource('study-plans', StudyPlanController::class);

    // Grade routes
    Route::apiResource('grades', GradeController::class);

    // Study Session routes
    Route::apiResource('study-sessions', StudySessionController::class);

    // Study Statistics route
    Route::get('/study-stats', [StudyStatsController::class, 'index']);

    // Dashboard route
    Route::get('/dashboard', [DashboardController::class, 'index']);
});
