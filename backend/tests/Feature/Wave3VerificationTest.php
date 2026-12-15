<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\StudySession;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * Wave 3 Verification Tests
 * 
 * These tests verify the following Wave 3 requirements:
 * 1. destroy() method uses route model binding for StudySession parameter
 * 2. Authorization check prevents unauthorized access (403 response)
 * 3. All error responses use consistent JSON format
 * 4. Success responses also follow the same format
 * 5. HTTP status codes are correct (201 for create, 200 for get/delete, 403 for unauthorized)
 */
class Wave3VerificationTest extends TestCase
{
    use RefreshDatabase;

    private User $user;
    private User $otherUser;
    private StudySession $session;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Create test users
        $this->user = User::factory()->create(['name' => 'Test User']);
        $this->otherUser = User::factory()->create(['name' => 'Other User']);
        
        // Create a study session for the main user
        $this->session = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
        ]);
    }

    /**
     * Task 1: Route model binding working
     * Test: destroy() method uses route model binding for StudySession parameter
     */
    public function test_destroy_uses_route_model_binding_for_study_session_parameter(): void
    {
        // The destroy method should accept StudySession $session via route model binding
        // If route model binding works, the session will be automatically resolved
        $response = $this->actingAs($this->user)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        // If route model binding worked, we get a 200 response
        // If not, we might get a 404 (not found) or other error
        $response->assertStatus(200);
        $response->assertJsonFragment(['success' => true]);
        
        // Verify the session was actually deleted
        $this->assertModelMissing($this->session);
    }

    /**
     * Task 1: Route model binding working
     * Test: Verify model binding fails gracefully with non-existent ID
     */
    public function test_route_model_binding_returns_404_for_nonexistent_session(): void
    {
        $response = $this->actingAs($this->user)
            ->deleteJson("/api/study-sessions/9999");

        $response->assertStatus(404);
    }

    /**
     * Task 2: User authorization enforced
     * Test: destroy() method checks authorization and returns 403 for unauthorized access
     */
    public function test_destroy_returns_403_forbidden_when_user_not_owner(): void
    {
        // Another user tries to delete this user's session
        $response = $this->actingAs($this->otherUser)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        // Should return 403 Forbidden
        $response->assertStatus(403);
        $response->assertJsonFragment(['success' => false]);
        
        // Session should still exist (not deleted)
        $this->assertModelExists($this->session);
    }

    /**
     * Task 2: User authorization enforced
     * Test: Authorized user can delete their own session
     */
    public function test_destroy_succeeds_for_authorized_owner(): void
    {
        $response = $this->actingAs($this->user)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        $response->assertStatus(200);
        $response->assertJsonFragment(['success' => true]);
        
        // Session should be deleted
        $this->assertModelMissing($this->session);
    }

    /**
     * Task 3: Error responses correct format
     * Test: 403 error response uses consistent JSON format
     */
    public function test_403_error_response_has_consistent_json_format(): void
    {
        $response = $this->actingAs($this->otherUser)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        // Verify the response has the standard error format
        $response->assertStatus(403);
        $response->assertJsonStructure([
            'success',
            'message',
        ]);
        
        $this->assertFalse($response['success']);
        $this->assertIsString($response['message']);
        $this->assertNotEmpty($response['message']);
    }

    /**
     * Task 3: Error responses correct format
     * Test: 404 error response is JSON (Laravel's default 404 handling)
     */
    public function test_404_error_response_is_json_format(): void
    {
        $response = $this->actingAs($this->user)
            ->deleteJson("/api/study-sessions/9999");

        // Verify the response is 404 and returns JSON
        $response->assertStatus(404);
        
        // Laravel automatically converts 404 to JSON for API requests
        // The response will have 'message' field from Laravel's default handler
        $response->assertJsonStructure([
            'message',
        ]);
        
        $this->assertIsString($response['message']);
    }

    /**
     * Task 4: Success responses follow same format
     * Test: 200 success response from destroy() uses same JSON format
     */
    public function test_200_success_response_has_consistent_json_format(): void
    {
        $response = $this->actingAs($this->user)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        // Verify the response has the standard success format
        $response->assertStatus(200);
        $response->assertJsonStructure([
            'success',
            'message',
        ]);
        
        $this->assertTrue($response['success']);
        $this->assertIsString($response['message']);
        $this->assertNotEmpty($response['message']);
    }

    /**
     * Task 4: Success responses follow same format
     * Test: 201 created response from store() uses same JSON format
     */
    public function test_201_created_response_has_consistent_json_format(): void
    {
        $response = $this->actingAs($this->user)
            ->postJson('/api/study-sessions', [
                'subject' => 'Physics',
                'duration_minutes' => 90,
                'notes' => 'Test session',
            ]);

        // Verify the response has the standard success format
        $response->assertStatus(201);
        $response->assertJsonStructure([
            'success',
            'message',
            'data',
        ]);
        
        $this->assertTrue($response['success']);
        $this->assertIsString($response['message']);
        $this->assertNotEmpty($response['message']);
        $this->assertIsArray($response['data']);
    }

    /**
     * Task 4: Success responses follow same format
     * Test: 200 success response from index() uses same JSON format
     */
    public function test_200_index_response_has_consistent_json_format(): void
    {
        $response = $this->actingAs($this->user)
            ->getJson('/api/study-sessions');

        // Verify the response has the standard success format
        $response->assertStatus(200);
        $response->assertJsonStructure([
            'success',
            'message',
            'data',
            'pagination',
        ]);
        
        $this->assertTrue($response['success']);
        $this->assertIsString($response['message']);
        $this->assertNotEmpty($response['message']);
        $this->assertIsArray($response['data']);
    }

    /**
     * Task 5: HTTP status codes are correct
     * Test: Create endpoint returns 201
     */
    public function test_create_endpoint_returns_201_created(): void
    {
        $response = $this->actingAs($this->user)
            ->postJson('/api/study-sessions', [
                'subject' => 'Chemistry',
                'duration_minutes' => 75,
            ]);

        $response->assertStatus(201);
    }

    /**
     * Task 5: HTTP status codes are correct
     * Test: Get endpoint returns 200
     */
    public function test_get_endpoint_returns_200_ok(): void
    {
        $response = $this->actingAs($this->user)
            ->getJson('/api/study-sessions');

        $response->assertStatus(200);
    }

    /**
     * Task 5: HTTP status codes are correct
     * Test: Delete endpoint returns 200
     */
    public function test_delete_endpoint_returns_200_ok(): void
    {
        $response = $this->actingAs($this->user)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        $response->assertStatus(200);
    }

    /**
     * Task 5: HTTP status codes are correct
     * Test: Unauthorized delete returns 403
     */
    public function test_unauthorized_delete_returns_403_forbidden(): void
    {
        $response = $this->actingAs($this->otherUser)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        $response->assertStatus(403);
    }

    /**
     * Task 5: HTTP status codes are correct
     * Test: Validation error returns 422
     */
    public function test_validation_error_returns_422_unprocessable(): void
    {
        $response = $this->actingAs($this->user)
            ->postJson('/api/study-sessions', [
                'subject' => '', // Empty subject should fail validation
                'duration_minutes' => 500, // Too long, should fail validation
            ]);

        $response->assertStatus(422);
    }

    /**
     * Integration test: Complete workflow
     * Test: User can create, retrieve, and delete their study sessions
     */
    public function test_complete_study_session_workflow(): void
    {
        // 1. Create a session
        $createResponse = $this->actingAs($this->user)
            ->postJson('/api/study-sessions', [
                'subject' => 'Biology',
                'duration_minutes' => 120,
                'notes' => 'Study biology',
            ]);

        $createResponse->assertStatus(201);
        $sessionId = $createResponse['data']['id'];

        // 2. Retrieve sessions
        $getResponse = $this->actingAs($this->user)
            ->getJson('/api/study-sessions');

        $getResponse->assertStatus(200);
        $this->assertGreaterThanOrEqual(1, count($getResponse['data']));

        // 3. Delete the session
        $deleteResponse = $this->actingAs($this->user)
            ->deleteJson("/api/study-sessions/{$sessionId}");

        $deleteResponse->assertStatus(200);
        $deleteResponse->assertJsonFragment(['success' => true]);
    }

    /**
     * Security test: Verify data isolation
     * Test: One user cannot access or modify another user's sessions
     */
    public function test_users_are_isolated_from_each_other(): void
    {
        // User 2 tries to delete User 1's session
        $response = $this->actingAs($this->otherUser)
            ->deleteJson("/api/study-sessions/{$this->session->id}");

        $response->assertStatus(403);
        
        // Session should still exist
        $this->assertModelExists($this->session);
        
        // Verify the original user can still access it
        $userResponse = $this->actingAs($this->user)
            ->getJson('/api/study-sessions');

        $userResponse->assertStatus(200);
        $sessionIds = collect($userResponse['data'])->pluck('id')->toArray();
        $this->assertContains($this->session->id, $sessionIds);
    }
}
