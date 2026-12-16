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
        try {
            $user = $request->user();
            $grades = $user->grades()->orderByDesc('created_at')->get();

            return response()->json([
                'data' => $grades,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve grades: ' . $e->getMessage(),
            ], 500);
        }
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
                'data' => $grade,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create grade: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get a specific grade.
     */
    public function show(Request $request, Grade $grade)
    {
        try {
            if ($grade->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            return response()->json([
                'data' => $grade,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve grade: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update a grade.
     */
    public function update(Request $request, Grade $grade)
    {
        try {
            if ($grade->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $validated = $request->validate([
                'subject' => 'sometimes|string|max:255',
                'grade' => 'sometimes|string|max:10',
                'remarks' => 'nullable|string',
            ]);

            $grade->update($validated);

            return response()->json([
                'data' => $grade,
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update grade: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Delete a grade.
     */
    public function destroy(Request $request, Grade $grade)
    {
        try {
            if ($grade->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $grade->delete();

            return response()->json([
                'message' => 'Grade deleted successfully.',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete grade: ' . $e->getMessage(),
            ], 500);
        }
    }
}
