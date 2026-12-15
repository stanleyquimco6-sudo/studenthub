<?php

namespace App\Http\Controllers;

use App\Services\StudyStatsService;
use Illuminate\Http\Request;

class StudyStatsController extends Controller
{
    /**
     * Get study statistics for authenticated user.
     */
    public function index(Request $request)
    {
        try {
            $user = $request->user();
            
            $statsService = new StudyStatsService($user->id);
            $stats = $statsService->getAllStats();

            return response()->json([
                'success' => true,
                'message' => 'Study statistics retrieved successfully.',
                'data' => $stats,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve study statistics.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
