<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    /**
     * Get dashboard information for the authenticated user.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        // Count tasks by status
        $totalTasks = $user->tasks()->count();
        $completedTasks = $user->tasks()->where('status', 'completed')->count();
        $pendingTasks = $user->tasks()->where('status', 'pending')->count();
        $inProgressTasks = $user->tasks()->where('status', 'in_progress')->count();

        // Count notes
        $totalNotes = $user->notes()->count();

        // Count study plans
        $totalStudyPlans = $user->studyPlans()->count();

        // Get upcoming study plans (from today onwards)
        $upcomingStudyPlans = $user->studyPlans()
            ->where('study_date', '>=', today())
            ->orderBy('study_date')
            ->get();

        // Count grades
        $totalGrades = $user->grades()->count();

        return response()->json([
            'success' => true,
            'message' => 'Dashboard data retrieved successfully.',
            'data' => [
                'tasks' => [
                    'total' => $totalTasks,
                    'completed' => $completedTasks,
                    'pending' => $pendingTasks,
                    'in_progress' => $inProgressTasks,
                ],
                'notes' => [
                    'total' => $totalNotes,
                ],
                'study_plans' => [
                    'total' => $totalStudyPlans,
                    'upcoming' => $upcomingStudyPlans,
                ],
                'grades' => [
                    'total' => $totalGrades,
                ],
            ],
        ], 200);
    }
}
