<?php

namespace Tests\Feature;

use App\Models\StudySession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Carbon\Carbon;

class StudySessionScopeTest extends TestCase
{
    use RefreshDatabase;

    private User $user;
    private User $anotherUser;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Create test users
        $this->user = User::factory()->create(['name' => 'Test User']);
        $this->anotherUser = User::factory()->create(['name' => 'Another User']);
    }

    /**
     * Test scopeByUser() - filters sessions by user ID
     */
    public function test_scope_by_user_filters_by_user_id(): void
    {
        // Create sessions for the first user
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
        ]);

        // Create sessions for the second user
        StudySession::factory()->create([
            'user_id' => $this->anotherUser->id,
            'subject' => 'Chemistry',
        ]);

        // Query using scope
        $sessions = StudySession::byUser($this->user->id)->get();

        // Assert
        $this->assertCount(2, $sessions);
        $this->assertTrue($sessions->every(fn($session) => $session->user_id === $this->user->id));
    }

    /**
     * Test scopeBySubject() - filters sessions by subject
     */
    public function test_scope_by_subject_filters_by_subject(): void
    {
        // Create sessions with different subjects
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
        ]);

        // Query using scope
        $mathSessions = StudySession::bySubject('Mathematics')->get();

        // Assert
        $this->assertCount(2, $mathSessions);
        $this->assertTrue($mathSessions->every(fn($session) => $session->subject === 'Mathematics'));
    }

    /**
     * Test scopeRecent() - orders sessions by created_at DESC
     */
    public function test_scope_recent_orders_by_created_at_desc(): void
    {
        // Create sessions with specific timestamps
        $oldSession = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'created_at' => Carbon::now()->subDays(3),
        ]);

        $middleSession = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'created_at' => Carbon::now()->subDay(),
        ]);

        $recentSession = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'created_at' => Carbon::now(),
        ]);

        // Query using scope
        $sessions = StudySession::recent()->get();

        // Assert - most recent first
        $this->assertCount(3, $sessions);
        $this->assertEquals($recentSession->id, $sessions->first()->id);
        $this->assertEquals($middleSession->id, $sessions->get(1)->id);
        $this->assertEquals($oldSession->id, $sessions->last()->id);
    }

    /**
     * Test scopeInDateRange() - filters sessions between start and end dates
     */
    public function test_scope_in_date_range_filters_by_date_range(): void
    {
        $startDate = Carbon::now()->startOfDay();
        $endDate = Carbon::now()->endOfDay();

        // Create sessions - some in range, some outside
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'created_at' => $startDate->copy()->subDay(),
        ]);

        $sessionInRange1 = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'created_at' => $startDate->copy()->addHours(2),
        ]);

        $sessionInRange2 = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'created_at' => $startDate->copy()->addHours(12),
        ]);

        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'created_at' => $endDate->copy()->addDay(),
        ]);

        // Query using scope
        $sessions = StudySession::inDateRange($startDate, $endDate)->get();

        // Assert
        $this->assertCount(2, $sessions);
        $this->assertTrue($sessions->contains($sessionInRange1));
        $this->assertTrue($sessions->contains($sessionInRange2));
    }

    /**
     * Test combining multiple scopes
     */
    public function test_scopes_can_be_combined(): void
    {
        $startDate = Carbon::now()->startOfDay();
        $endDate = Carbon::now()->endOfDay();

        // Create various sessions
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'created_at' => $startDate->copy()->addHours(2),
        ]);

        $targetSession = StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'created_at' => $startDate->copy()->addHours(5),
        ]);

        StudySession::factory()->create([
            'user_id' => $this->anotherUser->id,
            'subject' => 'Physics',
            'created_at' => $startDate->copy()->addHours(3),
        ]);

        // Query using combined scopes
        $sessions = StudySession::byUser($this->user->id)
            ->bySubject('Physics')
            ->inDateRange($startDate, $endDate)
            ->recent()
            ->get();

        // Assert
        $this->assertCount(1, $sessions);
        $this->assertEquals($targetSession->id, $sessions->first()->id);
    }
}
