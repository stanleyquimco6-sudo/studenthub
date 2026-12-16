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
        try {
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
                ->limit(5)
                ->get()
                ->map(function ($plan) {
                    return [
                        'id' => $plan->id,
                        'subject' => $plan->subject,
                        'study_date' => $plan->study_date,
                        'start_time' => $plan->start_time,
                        'end_time' => $plan->end_time,
                    ];
                });

            // Count grades
            $totalGrades = $user->grades()->count();

            return response()->json([
                'data' => [
                    'total_tasks' => $totalTasks,
                    'completed_tasks' => $completedTasks,
                    'pending_tasks' => $pendingTasks,
                    'in_progress_tasks' => $inProgressTasks,
                    'total_notes' => $totalNotes,
                    'total_study_plans' => $totalStudyPlans,
                    'total_grades' => $totalGrades,
                    'upcoming_studies' => $upcomingStudyPlans,
                ],
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to get dashboard data: ' . $e->getMessage(),
            ], 500);
        }
    }
}
