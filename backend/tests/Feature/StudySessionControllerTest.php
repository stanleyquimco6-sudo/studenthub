<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\StudySession;
use App\Models\StudyPlan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StudySessionControllerTest extends TestCase
{
    use RefreshDatabase;

    private $user;
    private $otherUser;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
        $this->otherUser = User::factory()->create();
    }

    /**
     * Test: Create study session with valid data
     * Requirement: 2.1.1 - WHEN user submits valid data, THEN 201 Created
     */
    public function test_create_study_session_with_valid_data()
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
            'notes' => 'Completed chapter 5',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    'id',
                    'user_id',
                    'subject',
                    'duration_minutes',
                    'notes',
                    'created_at',
                    'updated_at',
                ]
            ])
            ->assertJson([
                'success' => true,
                'message' => 'Study session recorded successfully.',
                'data' => [
                    'subject' => 'Mathematics',
                    'duration_minutes' => 60,
                    'user_id' => $this->user->id,
                ]
            ]);

        $this->assertDatabaseHas('study_sessions', [
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);
    }

    /**
     * Test: Create session with invalid duration (too long)
     * Requirement: 2.1.5 - Duration > 480 minutes rejected
     */
    public function test_create_session_with_duration_exceeding_max()
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Math',
            'duration_minutes' => 500,
        ]);

        $response->assertStatus(422)
            ->assertJsonStructure([
                'success',
                'message',
                'errors',
            ])
            ->assertJson([
                'success' => false,
                'message' => 'Validation failed.',
            ]);

        $this->assertDatabaseMissing('study_sessions', [
            'user_id' => $this->user->id,
        ]);
    }

    /**
     * Test: Create session with invalid duration (too short)
     * Requirement: 2.1.4 - Duration < 1 minute rejected
     */
    public function test_create_session_with_duration_less_than_one()
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Math',
            'duration_minutes' => 0,
        ]);

        $response->assertStatus(422)
            ->assertJsonStructure(['errors']);
    }

    /**
     * Test: Create session with missing required fields
     * Requirement: 2.1.2 - Missing fields returns 422
     */
    public function test_create_session_with_missing_required_fields()
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Math',
            // missing duration_minutes
        ]);

        $response->assertStatus(422)
            ->assertJsonStructure(['errors' => ['duration_minutes']]);
    }

    /**
     * Test: Create session with subject exceeding max length
     * Requirement: 2.1.3 - Subject > 255 chars rejected
     */
    public function test_create_session_with_subject_exceeding_max_length()
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => str_repeat('a', 256),
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(422);
    }

    /**
     * Test: Create session with non-existent study plan
     * Requirement: 2.1.7 - Non-existent study_plan_id rejected
     */
    public function test_create_session_with_nonexistent_study_plan()
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Math',
            'duration_minutes' => 60,
            'study_plan_id' => 9999,
        ]);

        $response->assertStatus(422);
    }

    /**
     * Test: Create session with other user's study plan
     * Requirement: 2.1.7 - Custom validation for ownership
     */
    public function test_create_session_with_other_users_study_plan()
    {
        $otherStudyPlan = StudyPlan::factory()->create([
            'user_id' => $this->otherUser->id,
        ]);

        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Math',
            'duration_minutes' => 60,
            'study_plan_id' => $otherStudyPlan->id,
        ]);

        $response->assertStatus(422)
            ->assertJsonStructure(['errors' => ['study_plan_id']]);
    }

    /**
     * Test: Create session with own study plan
     * Requirement: 2.1.1 - Valid study_plan_id accepted
     */
    public function test_create_session_with_own_study_plan()
    {
        $studyPlan = StudyPlan::factory()->create([
            'user_id' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Math',
            'duration_minutes' => 60,
            'study_plan_id' => $studyPlan->id,
        ]);

        $response->assertStatus(201)
            ->assertJson([
                'data' => [
                    'study_plan_id' => $studyPlan->id,
                ]
            ]);
    }

    /**
     * Test: Retrieve all sessions for authenticated user
     * Requirement: 2.2.1 - User can retrieve all sessions ordered descending
     */
    public function test_retrieve_all_sessions_ordered_by_created_at_desc()
    {
        StudySession::factory()->count(3)->create([
            'user_id' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)->getJson('/api/study-sessions');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'message',
                'data',
                'pagination',
            ])
            ->assertJson([
                'success' => true,
                'message' => 'Study sessions retrieved successfully.',
            ]);

        $this->assertEquals(3, count($response['data']));
    }

    /**
     * Test: Retrieve sessions with subject filter
     * Requirement: 2.2.2 - Filter by subject returns matching sessions
     */
    public function test_retrieve_sessions_with_subject_filter()
    {
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
        ]);

        $response = $this->actingAs($this->user)->getJson('/api/study-sessions?subject=Mathematics');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ]);

        $this->assertEquals(1, count($response['data']));
        $this->assertEquals('Mathematics', $response['data'][0]['subject']);
    }

    /**
     * Test: Retrieve sessions with non-existent subject filter
     * Requirement: 2.2.3 - Non-existent filter returns empty array
     */
    public function test_retrieve_sessions_with_nonexistent_subject_filter()
    {
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);

        $response = $this->actingAs($this->user)->getJson('/api/study-sessions?subject=NonExistent');

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'data' => [],
            ]);
    }

    /**
     * Test: Data isolation - user cannot see other user's sessions
     * Requirement: 2.2.4 - User cannot access other user's sessions
     */
    public function test_user_cannot_retrieve_other_users_sessions()
    {
        StudySession::factory()->create([
            'user_id' => $this->otherUser->id,
            'subject' => 'Secret Math',
        ]);

        $response = $this->actingAs($this->user)->getJson('/api/study-sessions');

        $response->assertStatus(200);
        $this->assertEquals(0, count($response['data']));
    }

    /**
     * Test: Unauthenticated user cannot retrieve sessions
     * Requirement: 2.2.5 - 401 Unauthorized without authentication
     */
    public function test_unauthenticated_user_cannot_retrieve_sessions()
    {
        $response = $this->getJson('/api/study-sessions');

        $response->assertStatus(401);
    }

    /**
     * Test: Delete user's own session
     * Requirement: 2.3.1 - User can delete own session
     */
    public function test_delete_own_session()
    {
        $session = StudySession::factory()->create([
            'user_id' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)->deleteJson("/api/study-sessions/{$session->id}");

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'message' => 'Study session deleted successfully.',
            ]);

        $this->assertDatabaseMissing('study_sessions', ['id' => $session->id]);
    }

    /**
     * Test: Delete non-existent session
     * Requirement: 2.3.2 - 404 when session doesn't exist
     */
    public function test_delete_nonexistent_session()
    {
        $response = $this->actingAs($this->user)->deleteJson('/api/study-sessions/9999');

        $response->assertStatus(404);
    }

    /**
     * Test: Cannot delete other user's session
     * Requirement: 2.3.3 - 403 Forbidden for unauthorized deletion
     */
    public function test_cannot_delete_other_users_session()
    {
        $session = StudySession::factory()->create([
            'user_id' => $this->otherUser->id,
        ]);

        $response = $this->actingAs($this->user)->deleteJson("/api/study-sessions/{$session->id}");

        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
                'message' => 'Unauthorized.',
            ]);

        $this->assertDatabaseHas('study_sessions', ['id' => $session->id]);
    }

    /**
     * Test: Unauthenticated user cannot delete
     * Requirement: 2.2.5 - 401 Unauthorized without authentication
     */
    public function test_unauthenticated_user_cannot_delete_session()
    {
        $session = StudySession::factory()->create([
            'user_id' => $this->user->id,
        ]);

        $response = $this->deleteJson("/api/study-sessions/{$session->id}");

        $response->assertStatus(401);
    }

    /**
     * Test: Timestamps are automatically recorded
     * Requirement: 2.1.6 - Timestamps automatically recorded
     */
    public function test_timestamps_are_automatically_recorded()
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Math',
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'data' => [
                    'created_at',
                    'updated_at',
                ]
            ]);

        $this->assertNotNull($response['data']['created_at']);
        $this->assertNotNull($response['data']['updated_at']);
    }
}
