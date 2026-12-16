<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class NoteController extends Controller
{
    /**
     * Get all notes for the authenticated user.
     */
    public function index(Request $request)
    {
        try {
            $user = $request->user();
            $notes = $user->notes()->orderByDesc('created_at')->get();

            return response()->json([
                'data' => $notes,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve notes: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Create a new note.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'content' => 'required|string',
            ]);

            $note = $request->user()->notes()->create($validated);

            return response()->json([
                'data' => $note,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create note: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get a specific note.
     */
    public function show(Request $request, Note $note)
    {
        try {
            if ($note->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            return response()->json([
                'data' => $note,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve note: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update a note.
     */
    public function update(Request $request, Note $note)
    {
        try {
            if ($note->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $validated = $request->validate([
                'title' => 'sometimes|string|max:255',
                'content' => 'sometimes|string',
            ]);

            $note->update($validated);

            return response()->json([
                'data' => $note,
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update note: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Delete a note.
     */
    public function destroy(Request $request, Note $note)
    {
        try {
            if ($note->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $note->delete();

            return response()->json([
                'message' => 'Note deleted successfully.',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete note: ' . $e->getMessage(),
            ], 500);
        }
    }
}
