<?php

namespace App\Http\Controllers;

use App\Models\StudySession;
use App\Http\Requests\StoreStudySessionRequest;
use Illuminate\Http\Request;

class StudySessionController extends Controller
{
    /**
     * Get all study sessions for authenticated user.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $query = $user->studySessions()->recent();

        // Filter by subject if provided
        if ($request->has('subject')) {
            $query->bySubject($request->query('subject'));
        }

        // Apply pagination
        $sessions = $query->paginate(50);

        return response()->json([
            'success' => true,
            'message' => 'Study sessions retrieved successfully.',
            'data' => $sessions->items(),
            'pagination' => [
                'current_page' => $sessions->currentPage(),
                'per_page' => $sessions->perPage(),
                'total' => $sessions->total(),
                'last_page' => $sessions->lastPage(),
            ],
        ], 200);
    }

    /**
     * Create a new study session.
     */
    public function store(StoreStudySessionRequest $request)
    {
        try {
            $user = $request->user();
            
            $session = $user->studySessions()->create([
                'subject' => $request->subject,
                'duration_minutes' => $request->duration_minutes,
                'study_plan_id' => $request->study_plan_id,
                'notes' => $request->notes,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Study session recorded successfully.',
                'data' => $session,
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create study session.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Delete a study session.
     */
    public function destroy(Request $request, StudySession $studySession)
    {
        try {
            $user = $request->user();

            // Check ownership
            if ($studySession->user_id !== $user->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $studySession->delete();

            return response()->json([
                'success' => true,
                'message' => 'Study session deleted successfully.',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete study session.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}