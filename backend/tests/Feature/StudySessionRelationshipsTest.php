<?php

namespace Tests\Feature;

use App\Models\StudySession;
use App\Models\StudyPlan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StudySessionRelationshipsTest extends TestCase
{
    use RefreshDatabase;

    private User $user;
    private StudyPlan $studyPlan;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Create test user
        $this->user = User::factory()->create(['name' => 'Test User']);
        
        // Create test study plan
        $this->studyPlan = StudyPlan::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);
    }

    /**
     * Test User.studySessions() relationship works - a user can access their study sessions
     */
    public function test_user_can_access_their_study_sessions(): void
    {
        // Create multiple study sessions for the user
        $session1 = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
        ]);

        $session2 = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 45,
        ]);

        // Create a session for another user (should not be included)
        $otherUser = User::factory()->create();
        StudySession::factory()->create([
            'user_id' => $otherUser->id,
            'subject' => 'Chemistry',
            'duration_minutes' => 90,
        ]);

        // Access the relationship through the user
        $userSessions = $this->user->studySessions()->get();

        // Assert
        $this->assertCount(2, $userSessions);
        $this->assertTrue($userSessions->contains($session1));
        $this->assertTrue($userSessions->contains($session2));
        $this->assertFalse($userSessions->contains('user_id', $otherUser->id));
    }

    /**
     * Test User.studySessions() - relationship returns correct model instances
     */
    public function test_user_study_sessions_returns_study_session_models(): void
    {
        // Create study sessions
        StudySession::factory()->count(3)->create([
            'user_id' => $this->user->id,
        ]);

        // Access relationship
        $sessions = $this->user->studySessions;

        // Assert each item is a StudySession instance
        foreach ($sessions as $session) {
            $this->assertInstanceOf(StudySession::class, $session);
        }
    }

    /**
     * Test StudyPlan.studySessions() relationship works - a study plan can access its study sessions
     */
    public function test_study_plan_can_access_its_study_sessions(): void
    {
        // Create multiple study sessions for the study plan
        $session1 = StudySession::factory()->create([
            'study_plan_id' => $this->studyPlan->id,
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);

        $session2 = StudySession::factory()->create([
            'study_plan_id' => $this->studyPlan->id,
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);

        // Create a session for another study plan (should not be included)
        $otherPlan = StudyPlan::factory()->create(['user_id' => $this->user->id]);
        StudySession::factory()->create([
            'study_plan_id' => $otherPlan->id,
            'user_id' => $this->user->id,
        ]);

        // Access the relationship through the study plan
        $planSessions = $this->studyPlan->studySessions()->get();

        // Assert
        $this->assertCount(2, $planSessions);
        $this->assertTrue($planSessions->contains($session1));
        $this->assertTrue($planSessions->contains($session2));
    }

    /**
     * Test StudyPlan.studySessions() - relationship returns correct model instances
     */
    public function test_study_plan_study_sessions_returns_study_session_models(): void
    {
        // Create study sessions
        StudySession::factory()->count(3)->create([
            'study_plan_id' => $this->studyPlan->id,
            'user_id' => $this->user->id,
        ]);

        // Access relationship
        $sessions = $this->studyPlan->studySessions;

        // Assert each item is a StudySession instance
        foreach ($sessions as $session) {
            $this->assertInstanceOf(StudySession::class, $session);
        }
    }

    /**
     * Test relationships are bidirectional - StudySession.user() inverse relationship
     */
    public function test_study_session_belongs_to_user_bidirectional(): void
    {
        // Create a study session
        $session = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);

        // Load the user through the session
        $sessionUser = $session->user;

        // Assert
        $this->assertInstanceOf(User::class, $sessionUser);
        $this->assertEquals($this->user->id, $sessionUser->id);
        $this->assertEquals($this->user->name, $sessionUser->name);
    }

    /**
     * Test relationships are bidirectional - StudySession.studyPlan() inverse relationship
     */
    public function test_study_session_belongs_to_study_plan_bidirectional(): void
    {
        // Create a study session with study plan
        $session = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'study_plan_id' => $this->studyPlan->id,
            'subject' => 'Mathematics',
        ]);

        // Load the study plan through the session
        $sessionPlan = $session->studyPlan;

        // Assert
        $this->assertInstanceOf(StudyPlan::class, $sessionPlan);
        $this->assertEquals($this->studyPlan->id, $sessionPlan->id);
        $this->assertEquals($this->studyPlan->subject, $sessionPlan->subject);
    }

    /**
     * Test StudySession can have nullable study_plan relationship
     */
    public function test_study_session_study_plan_can_be_null(): void
    {
        // Create a study session without a study plan
        $session = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'study_plan_id' => null,
            'subject' => 'Independent Study',
        ]);

        // Load the study plan relationship
        $sessionPlan = $session->studyPlan;

        // Assert null relationship
        $this->assertNull($sessionPlan);
    }

    /**
     * Test circular relationships - accessing user through session, then sessions back through user
     */
    public function test_circular_relationships_work(): void
    {
        // Create a study session
        $session = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);

        // Access user through session
        $userFromSession = $session->user;

        // Access all sessions from that user
        $sessionsFromUser = $userFromSession->studySessions;

        // Assert the original session is in the collection
        $this->assertTrue($sessionsFromUser->contains($session));
        $this->assertEquals($this->user->id, $userFromSession->id);
    }

    /**
     * Test circular relationships with study plan
     */
    public function test_circular_relationships_work_with_study_plan(): void
    {
        // Create a study session with study plan
        $session = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'study_plan_id' => $this->studyPlan->id,
            'subject' => 'Mathematics',
        ]);

        // Access study plan through session
        $planFromSession = $session->studyPlan;

        // Access all sessions from that plan
        $sessionsFromPlan = $planFromSession->studySessions;

        // Assert the original session is in the collection
        $this->assertTrue($sessionsFromPlan->contains($session));
        $this->assertEquals($this->studyPlan->id, $planFromSession->id);
    }

    /**
     * Test User.studySessions() with eager loading
     */
    public function test_user_study_sessions_eager_loading(): void
    {
        // Create multiple study sessions
        StudySession::factory()->count(5)->create([
            'user_id' => $this->user->id,
        ]);

        // Load user with eager loaded relationships
        $user = User::with('studySessions')->find($this->user->id);

        // Assert relationship is loaded
        $this->assertCount(5, $user->studySessions);
        
        // Assert all are StudySession instances
        foreach ($user->studySessions as $session) {
            $this->assertInstanceOf(StudySession::class, $session);
        }
    }

    /**
     * Test StudyPlan.studySessions() with eager loading
     */
    public function test_study_plan_study_sessions_eager_loading(): void
    {
        // Create multiple study sessions for the plan
        StudySession::factory()->count(3)->create([
            'study_plan_id' => $this->studyPlan->id,
            'user_id' => $this->user->id,
        ]);

        // Load study plan with eager loaded relationships
        $plan = StudyPlan::with('studySessions')->find($this->studyPlan->id);

        // Assert relationship is loaded
        $this->assertCount(3, $plan->studySessions);
        
        // Assert all are StudySession instances
        foreach ($plan->studySessions as $session) {
            $this->assertInstanceOf(StudySession::class, $session);
        }
    }

    /**
     * Test that creating a session through relationship works
     */
    public function test_can_create_study_session_through_user_relationship(): void
    {
        // Create session through user relationship
        $session = $this->user->studySessions()->create([
            'subject' => 'Chemistry',
            'duration_minutes' => 75,
            'notes' => 'Created through relationship',
        ]);

        // Assert session exists and belongs to user
        $this->assertInstanceOf(StudySession::class, $session);
        $this->assertEquals($this->user->id, $session->user_id);
        $this->assertEquals('Chemistry', $session->subject);

        // Assert it's retrievable through the relationship
        $this->assertTrue($this->user->studySessions->contains($session));
    }

    /**
     * Test that creating a session through study plan relationship works
     */
    public function test_can_create_study_session_through_study_plan_relationship(): void
    {
        // Create session through study plan relationship
        $session = $this->studyPlan->studySessions()->create([
            'user_id' => $this->user->id,
            'subject' => 'Advanced Mathematics',
            'duration_minutes' => 120,
        ]);

        // Assert session exists and belongs to plan
        $this->assertInstanceOf(StudySession::class, $session);
        $this->assertEquals($this->studyPlan->id, $session->study_plan_id);
        $this->assertEquals($this->user->id, $session->user_id);

        // Assert it's retrievable through the relationship
        $this->assertTrue($this->studyPlan->studySessions->contains($session));
    }

    /**
     * Test relationship counts work correctly
     */
    public function test_study_sessions_count_through_relationships(): void
    {
        // Create multiple sessions for user
        StudySession::factory()->count(5)->create([
            'user_id' => $this->user->id,
        ]);

        // Create multiple sessions for study plan
        StudySession::factory()->count(3)->create([
            'study_plan_id' => $this->studyPlan->id,
            'user_id' => $this->user->id,
        ]);

        // Assert counts
        $this->assertCount(8, $this->user->studySessions);
        $this->assertCount(3, $this->studyPlan->studySessions);
    }
}
