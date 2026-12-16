<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class TaskController extends Controller
{
    /**
     * Get all tasks for the authenticated user.
     */
    public function index(Request $request)
    {
        try {
            $user = $request->user();
            
            $query = $user->tasks();

            // Filter by status if provided
            if ($request->has('status')) {
                $query->where('status', $request->query('status'));
            }

            // Filter by priority if provided
            if ($request->has('priority')) {
                $query->where('priority', $request->query('priority'));
            }

            $tasks = $query->orderBy('due_date')->get();

            return response()->json([
                'data' => $tasks,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve tasks: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Create a new task.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'due_date' => 'nullable|date',
                'priority' => 'required|in:low,medium,high',
                'status' => 'required|in:pending,in_progress,completed',
            ]);

            $task = $request->user()->tasks()->create($validated);

            return response()->json([
                'data' => $task,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create task: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get a specific task.
     */
    public function show(Request $request, Task $task)
    {
        try {
            if ($task->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            return response()->json([
                'data' => $task,
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve task: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update a task.
     */
    public function update(Request $request, Task $task)
    {
        try {
            if ($task->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $validated = $request->validate([
                'title' => 'sometimes|string|max:255',
                'description' => 'nullable|string',
                'due_date' => 'nullable|date',
                'priority' => 'sometimes|in:low,medium,high',
                'status' => 'sometimes|in:pending,in_progress,completed',
            ]);

            $task->update($validated);

            return response()->json([
                'data' => $task,
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update task: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Delete a task.
     */
    public function destroy(Request $request, Task $task)
    {
        try {
            if ($task->user_id !== $request->user()->id) {
                return response()->json([
                    'message' => 'Unauthorized.',
                ], 403);
            }

            $task->delete();

            return response()->json([
                'message' => 'Task deleted successfully.',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to delete task: ' . $e->getMessage(),
            ], 500);
        }
    }
}
