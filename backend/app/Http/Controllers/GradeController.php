<?php

namespace App\Http\Controllers;

use App\Models\Grade;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class GradeController extends Controller
{
    /**
     * Get all grades for the authenticated user.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $grades = $user->grades()->orderByDesc('created_at')->get();

        return response()->json([
            'success' => true,
            'message' => 'Grades retrieved successfully.',
            'data' => $grades,
        ], 200);
    }

    /**
     * Create a new grade.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'subject' => 'required|string|max:255',
                'grade' => 'required|string|max:10',
                'remarks' => 'nullable|string',
            ]);

            $grade = $request->user()->grades()->create($validated);

            return response()->json([
                'success' => true,
                'message' => 'Grade created successfully.',
                'data' => $grade,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    /**
     * Get a specific grade.
     */
    public function show(Request $request, Grade $grade)
    {
        if ($grade->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized.',
            ], 403);
        }

        return response()->json([
            'success' => true,
            'message' => 'Grade retrieved successfully.',
            'data' => $grade,
        ], 200);
    }

    /**
     * Update a grade.
     */
    public function update(Request $request, Grade $grade)
    {
        if ($grade->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized.',
            ], 403);
        }

        try {
            $validated = $request->validate([
                'subject' => 'sometimes|string|max:255',
                'grade' => 'sometimes|string|max:10',
                'remarks' => 'nullable|string',
            ]);

            $grade->update($validated);

            return response()->json([
                'success' => true,
                'message' => 'Grade updated successfully.',
                'data' => $grade,
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    /**
     * Delete a grade.
     */
    public function destroy(Request $request, Grade $grade)
    {
        if ($grade->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized.',
            ], 403);
        }

        $grade->delete();

        return response()->json([
            'success' => true,
            'message' => 'Grade deleted successfully.',
        ], 200);
    }
}
