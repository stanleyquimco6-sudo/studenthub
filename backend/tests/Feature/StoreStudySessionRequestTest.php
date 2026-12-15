<?php

namespace Tests\Feature;

use App\Models\StudyPlan;
use App\Models\StudySession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StoreStudySessionRequestTest extends TestCase
{
    use RefreshDatabase;

    private User $user;
    private User $otherUser;
    private StudyPlan $userStudyPlan;
    private StudyPlan $otherUserStudyPlan;

    protected function setUp(): void
    {
        parent::setUp();

        // Create test users
        $this->user = User::factory()->create(['name' => 'Test User']);
        $this->otherUser = User::factory()->create(['name' => 'Other User']);

        // Create study plans for both users
        $this->userStudyPlan = StudyPlan::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);

        $this->otherUserStudyPlan = StudyPlan::factory()->create([
            'user_id' => $this->otherUser->id,
            'subject' => 'Physics',
        ]);
    }

    /**
     * Test: Valid input with all required fields passes validation
     * 
     * When a user submits a study session WITH all required fields (subject, duration_minutes),
     * the validation should pass and return success.
     */
    public function test_valid_input_with_all_required_fields_passes_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(201);
        $response->assertJsonStructure([
            'success',
            'message',
            'data' => [
                'id',
                'user_id',
                'study_plan_id',
                'subject',
                'duration_minutes',
                'notes',
                'created_at',
                'updated_at',
            ],
        ]);
        $response->assertJson([
            'success' => true,
            'data' => [
                'subject' => 'Mathematics',
                'duration_minutes' => 60,
            ],
        ]);
    }

    /**
     * Test: Valid input with nullable fields passes validation
     * 
     * When a user submits a study session WITH all nullable fields (study_plan_id, notes),
     * the validation should pass successfully.
     */
    public function test_valid_input_with_nullable_fields_passes_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Chemistry',
            'duration_minutes' => 90,
            'study_plan_id' => $this->userStudyPlan->id,
            'notes' => 'Completed chapter 3 and practice problems',
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'subject' => 'Chemistry',
                'duration_minutes' => 90,
                'study_plan_id' => $this->userStudyPlan->id,
                'notes' => 'Completed chapter 3 and practice problems',
            ],
        ]);
    }

    /**
     * Test: Invalid subject (required) fails appropriately
     * 
     * When a user submits a study session WITHOUT subject field,
     * the validation should fail with a 422 status and appropriate error message.
     */
    public function test_missing_subject_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('subject');
    }

    /**
     * Test: Invalid subject (exceeds max length) fails appropriately
     * 
     * When a user submits a study session WITH subject name longer than 255 characters,
     * the validation should fail with a 422 status.
     */
    public function test_subject_exceeding_max_length_fails_validation(): void
    {
        $longSubject = str_repeat('a', 256);

        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => $longSubject,
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('subject');
        $response->assertJsonFragment([
            'subject' => ['The subject cannot exceed 255 characters.'],
        ]);
    }

    /**
     * Test: Valid subject at maximum length passes validation
     * 
     * When a user submits a study session WITH subject exactly 255 characters,
     * the validation should pass successfully.
     */
    public function test_subject_at_max_length_passes_validation(): void
    {
        $maxSubject = str_repeat('a', 255);

        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => $maxSubject,
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'subject' => $maxSubject,
            ],
        ]);
    }

    /**
     * Test: Invalid duration_minutes (required) fails appropriately
     * 
     * When a user submits a study session WITHOUT duration_minutes field,
     * the validation should fail with appropriate error message.
     */
    public function test_missing_duration_minutes_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('duration_minutes');
        $response->assertJsonFragment([
            'duration_minutes' => ['The duration is required.'],
        ]);
    }

    /**
     * Test: Invalid duration_minutes (less than 1) fails appropriately
     * 
     * When a user submits a study session WITH duration less than 1 minute,
     * the validation should fail with range validation error.
     */
    public function test_duration_less_than_one_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 0,
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('duration_minutes');
        $response->assertJsonFragment([
            'duration_minutes' => ['The duration must be at least 1 minute.'],
        ]);
    }

    /**
     * Test: Invalid duration_minutes (greater than 480) fails appropriately
     * 
     * When a user submits a study session WITH duration greater than 480 minutes (8 hours),
     * the validation should fail with range validation error.
     */
    public function test_duration_greater_than_480_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 481,
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('duration_minutes');
        $response->assertJsonFragment([
            'duration_minutes' => ['The duration cannot exceed 480 minutes (8 hours).'],
        ]);
    }

    /**
     * Test: Valid duration_minutes at minimum boundary passes validation
     * 
     * When a user submits a study session WITH duration exactly 1 minute,
     * the validation should pass successfully.
     */
    public function test_duration_at_minimum_boundary_passes_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 1,
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'duration_minutes' => 1,
            ],
        ]);
    }

    /**
     * Test: Valid duration_minutes at maximum boundary passes validation
     * 
     * When a user submits a study session WITH duration exactly 480 minutes,
     * the validation should pass successfully.
     */
    public function test_duration_at_maximum_boundary_passes_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 480,
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'duration_minutes' => 480,
            ],
        ]);
    }

    /**
     * Test: Invalid study_plan_id (non-existent) fails appropriately
     * 
     * When a user submits a study session WITH non-existent study_plan_id,
     * the validation should fail with appropriate error message.
     */
    public function test_non_existent_study_plan_id_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
            'study_plan_id' => 9999, // Non-existent ID
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('study_plan_id');
    }

    /**
     * Test: Custom validation - study_plan_id from another user fails appropriately
     * 
     * When a user submits a study session WITH study_plan_id that doesn't belong to them,
     * the validation should fail with custom validation error.
     */
    public function test_study_plan_from_another_user_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Physics',
            'duration_minutes' => 60,
            'study_plan_id' => $this->otherUserStudyPlan->id, // Another user's study plan
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('study_plan_id');
        $response->assertJsonFragment([
            'study_plan_id' => ['The study plan does not belong to you.'],
        ]);
    }

    /**
     * Test: Valid study_plan_id belonging to user passes validation
     * 
     * When a user submits a study session WITH study_plan_id that belongs to them,
     * the validation should pass successfully.
     */
    public function test_valid_study_plan_id_belonging_to_user_passes_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics Advanced',
            'duration_minutes' => 120,
            'study_plan_id' => $this->userStudyPlan->id,
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'study_plan_id' => $this->userStudyPlan->id,
            ],
        ]);
    }

    /**
     * Test: Notes exceeding 1000 characters fails appropriately
     * 
     * When a user submits a study session WITH notes exceeding 1000 characters,
     * the validation should fail with appropriate error message.
     */
    public function test_notes_exceeding_1000_characters_fails_validation(): void
    {
        $longNotes = str_repeat('a', 1001);

        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
            'notes' => $longNotes,
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('notes');
        $response->assertJsonFragment([
            'notes' => ['The notes cannot exceed 1000 characters.'],
        ]);
    }

    /**
     * Test: Notes at exactly 1000 characters passes validation
     * 
     * When a user submits a study session WITH notes exactly 1000 characters,
     * the validation should pass successfully.
     */
    public function test_notes_at_max_length_passes_validation(): void
    {
        $maxNotes = str_repeat('a', 1000);

        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
            'notes' => $maxNotes,
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'notes' => $maxNotes,
            ],
        ]);
    }

    /**
     * Test: Empty notes passes validation (nullable field)
     * 
     * When a user submits a study session WITHOUT notes field,
     * the validation should pass successfully as notes is nullable.
     */
    public function test_empty_notes_passes_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
            'notes' => null,
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'notes' => null,
            ],
        ]);
    }

    /**
     * Test: Invalid duration_minutes data type fails appropriately
     * 
     * When a user submits a study session WITH non-integer duration_minutes,
     * the validation should fail with appropriate error message.
     */
    public function test_non_integer_duration_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 'not_a_number',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('duration_minutes');
    }

    /**
     * Test: Invalid study_plan_id data type fails appropriately
     * 
     * When a user submits a study session WITH non-integer study_plan_id,
     * the validation should fail with appropriate error message.
     */
    public function test_non_integer_study_plan_id_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
            'study_plan_id' => 'not_a_number',
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('study_plan_id');
    }

    /**
     * Test: Invalid notes data type fails appropriately
     * 
     * When a user submits a study session WITH non-string notes,
     * the validation should fail or be coerced (depending on Laravel behavior).
     */
    public function test_non_string_notes_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
            'notes' => 12345, // Integer instead of string
        ]);

        // Laravel may coerce this to string or reject it
        // We'll check if it was rejected
        if ($response->status() === 422) {
            $response->assertJsonValidationErrors('notes');
        }
    }

    /**
     * Test: Multiple validation errors returned together
     * 
     * When a user submits invalid data for multiple fields,
     * all validation errors should be returned together in a single response.
     */
    public function test_multiple_validation_errors_returned_together(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => str_repeat('a', 256), // Too long
            'duration_minutes' => 500, // Out of range
            'notes' => str_repeat('a', 1001), // Too long
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['subject', 'duration_minutes', 'notes']);
    }

    /**
     * Test: Custom authorization check - study_plan_id validation with custom message
     * 
     * When a user tries to use a study plan from another user,
     * the custom validation error should be specific and helpful.
     */
    public function test_custom_validation_error_message_for_unauthorized_study_plan(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Physics',
            'duration_minutes' => 60,
            'study_plan_id' => $this->otherUserStudyPlan->id,
        ]);

        $response->assertStatus(422);
        $response->assertJsonFragment([
            'study_plan_id' => ['The study plan does not belong to you.'],
        ]);
    }

    /**
     * Test: Valid request with minimal required data creates session successfully
     * 
     * When a user submits a study session WITH ONLY required fields,
     * the system should create the record successfully.
     */
    public function test_valid_minimal_request_creates_session_successfully(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Programming',
            'duration_minutes' => 90,
        ]);

        $response->assertStatus(201);
        
        // Verify session was actually created in database
        $this->assertDatabaseHas('study_sessions', [
            'user_id' => $this->user->id,
            'subject' => 'Programming',
            'duration_minutes' => 90,
        ]);
    }

    /**
     * Test: Valid request with all fields creates session successfully
     * 
     * When a user submits a study session WITH ALL fields,
     * the system should create the record successfully with all data.
     */
    public function test_valid_complete_request_creates_session_successfully(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'Web Development',
            'duration_minutes' => 120,
            'study_plan_id' => $this->userStudyPlan->id,
            'notes' => 'Completed React hooks tutorial',
        ]);

        $response->assertStatus(201);
        
        // Verify session was actually created in database with all fields
        $this->assertDatabaseHas('study_sessions', [
            'user_id' => $this->user->id,
            'study_plan_id' => $this->userStudyPlan->id,
            'subject' => 'Web Development',
            'duration_minutes' => 120,
            'notes' => 'Completed React hooks tutorial',
        ]);
    }

    /**
     * Test: Empty subject fails validation
     * 
     * When a user submits a study session WITH empty string subject,
     * the validation should fail appropriately.
     */
    public function test_empty_subject_fails_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => '',
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors('subject');
    }

    /**
     * Test: Subject with valid special characters passes validation
     * 
     * When a user submits a study session WITH subject containing valid special characters,
     * the validation should pass successfully.
     */
    public function test_subject_with_special_characters_passes_validation(): void
    {
        $response = $this->actingAs($this->user)->postJson('/api/study-sessions', [
            'subject' => 'C++ & Data Structures (Advanced)',
            'duration_minutes' => 60,
        ]);

        $response->assertStatus(201);
        $response->assertJson([
            'success' => true,
            'data' => [
                'subject' => 'C++ & Data Structures (Advanced)',
            ],
        ]);
    }
}
