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
                'data' => $stats,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve study statistics: ' . $e->getMessage(),
            ], 500);
        }
    }
}
