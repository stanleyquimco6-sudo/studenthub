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


// Public authentication routes
Route::group(['prefix' => 'auth'], function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Authentication routes
    Route::group(['prefix' => 'auth'], function () {
        Route::get('me', [AuthController::class, 'getUser']);
        Route::post('logout', [AuthController::class, 'logout']);
        Route::post('update', [AuthController::class, 'updateProfile']);
    });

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
    Route::get('study-stats', [StudyStatsController::class, 'index']);

    // Dashboard route
    Route::get('dashboard', [DashboardController::class, 'index']);
});
