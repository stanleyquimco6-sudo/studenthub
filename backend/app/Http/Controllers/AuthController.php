<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register a new user.
     */
    public function register(Request $request)
    {
        try {
            // Log the incoming request details
            \Log::info('📝 REGISTER ENDPOINT CALLED');
            \Log::info('   Content-Type: ' . $request->header('Content-Type'));
            \Log::info('   Raw body: ' . $request->getContent());
            \Log::info('   Request->all(): ' . json_encode($request->all(), JSON_PRETTY_PRINT));
            \Log::info('   Request->json()->all(): ' . json_encode($request->json()->all(), JSON_PRETTY_PRINT));
            
            // Get the validated input
            $input = $request->json()->all() ?: $request->all();
            \Log::info('   After merge (input): ' . json_encode($input, JSON_PRETTY_PRINT));
            
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|string|email|max:255|unique:users',
                'password' => 'required|string|min:8|confirmed',
            ]);

            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
            ]);

            $token = $user->createToken('api_token')->plainTextToken;

            return response()->json([
                'data' => [
                    'access_token' => $token,
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'student_id' => $user->student_id,
                        'course' => $user->course,
                        'year_section' => $user->year_section,
                        'created_at' => $user->created_at->toIso8601String(),
                        'updated_at' => $user->updated_at->toIso8601String(),
                    ],
                ],
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Registration failed: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Login user.
     */
    public function login(Request $request)
    {
        try {
            // Log the incoming request details
            \Log::info('🔐 LOGIN ENDPOINT CALLED');
            \Log::info('   Content-Type: ' . $request->header('Content-Type'));
            \Log::info('   Raw body: ' . $request->getContent());
            \Log::info('   Request->all(): ' . json_encode($request->all(), JSON_PRETTY_PRINT));
            \Log::info('   Request->json()->all(): ' . json_encode($request->json()->all(), JSON_PRETTY_PRINT));
            
            $validated = $request->validate([
                'email' => 'required|string|email',
                'password' => 'required|string',
            ]);

            $user = User::where('email', $validated['email'])->first();

            if (!$user || !Hash::check($validated['password'], $user->password)) {
                return response()->json([
                    'message' => 'Invalid credentials.',
                ], 401);
            }

            $token = $user->createToken('api_token')->plainTextToken;

            return response()->json([
                'data' => [
                    'access_token' => $token,
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'student_id' => $user->student_id,
                        'course' => $user->course,
                        'year_section' => $user->year_section,
                        'created_at' => $user->created_at->toIso8601String(),
                        'updated_at' => $user->updated_at->toIso8601String(),
                    ],
                ],
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Login failed: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get authenticated user.
     */
    public function getUser(Request $request)
    {
        return response()->json([
            'data' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'student_id' => $request->user()->student_id,
                'course' => $request->user()->course,
                'year_section' => $request->user()->year_section,
                'created_at' => $request->user()->created_at->toIso8601String(),
                'updated_at' => $request->user()->updated_at->toIso8601String(),
            ],
        ], 200);
    }

    /**
     * Logout user.
     */
    public function logout(Request $request)
    {
        try {
            $request->user()->currentAccessToken()->delete();

            return response()->json([
                'message' => 'Logout successful.',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Logout failed: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update user profile.
     */
    public function updateProfile(Request $request)
    {
        try {
            \Log::info('📝 updateProfile called');
            
            $validated = $request->validate([
                'name' => 'required|string|min:1|max:255',
                'student_id' => 'nullable|string|max:255',
                'course' => 'nullable|string|max:255',
                'year_section' => 'nullable|string|max:255',
            ]);

            $user = $request->user();
            
            $user->update($validated);

            return response()->json([
                'data' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'student_id' => $user->student_id,
                    'course' => $user->course,
                    'year_section' => $user->year_section,
                    'created_at' => $user->created_at->toIso8601String(),
                    'updated_at' => $user->updated_at->toIso8601String(),
                ],
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Profile update failed: ' . $e->getMessage(),
            ], 500);
        }
    }
}
