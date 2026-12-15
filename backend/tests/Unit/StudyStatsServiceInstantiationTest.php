<?php

namespace Tests\Unit;

use App\Models\StudySession;
use App\Models\User;
use App\Services\StudyStatsService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StudyStatsServiceInstantiationTest extends TestCase
{
    use RefreshDatabase;

    private User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create(['name' => 'Test User']);
    }

    /**
     * Test: StudyStatsService can be instantiated with a user ID
     */
    public function test_service_can_be_instantiated_with_user_id(): void
    {
        $service = new StudyStatsService($this->user->id);

        $this->assertInstanceOf(StudyStatsService::class, $service);
    }

    /**
     * Test: StudyStatsService can be instantiated with numeric user ID
     */
    public function test_service_can_be_instantiated_with_numeric_id(): void
    {
        $userId = 1;
        $service = new StudyStatsService($userId);

        $this->assertInstanceOf(StudyStatsService::class, $service);
    }

    /**
     * Test: Service methods return expected data types
     */
    public function test_service_calculate_total_hours_returns_float(): void
    {
        $service = new StudyStatsService($this->user->id);
        $totalHours = $service->calculateTotalHours();

        $this->assertIsFloat($totalHours);
    }

    /**
     * Test: Service calculateTotalSessions returns integer
     */
    public function test_service_calculate_total_sessions_returns_int(): void
    {
        $service = new StudyStatsService($this->user->id);
        $totalSessions = $service->calculateTotalSessions();

        $this->assertIsInt($totalSessions);
    }

    /**
     * Test: Service calculateAverageSessionMinutes returns integer
     */
    public function test_service_calculate_average_session_minutes_returns_int(): void
    {
        $service = new StudyStatsService($this->user->id);
        $avgMinutes = $service->calculateAverageSessionMinutes();

        $this->assertIsInt($avgMinutes);
    }

    /**
     * Test: Service calculateWeeklyHours returns float
     */
    public function test_service_calculate_weekly_hours_returns_float(): void
    {
        $service = new StudyStatsService($this->user->id);
        $weeklyHours = $service->calculateWeeklyHours();

        $this->assertIsFloat($weeklyHours);
    }

    /**
     * Test: Service calculateMonthlyHours returns float
     */
    public function test_service_calculate_monthly_hours_returns_float(): void
    {
        $service = new StudyStatsService($this->user->id);
        $monthlyHours = $service->calculateMonthlyHours();

        $this->assertIsFloat($monthlyHours);
    }

    /**
     * Test: Service calculateCurrentStreak returns integer
     */
    public function test_service_calculate_current_streak_returns_int(): void
    {
        $service = new StudyStatsService($this->user->id);
        $streak = $service->calculateCurrentStreak();

        $this->assertIsInt($streak);
    }

    /**
     * Test: Service getTopSubjects returns array
     */
    public function test_service_get_top_subjects_returns_array(): void
    {
        $service = new StudyStatsService($this->user->id);
        $topSubjects = $service->getTopSubjects();

        $this->assertIsArray($topSubjects);
    }

    /**
     * Test: Service getAllStats returns array
     */
    public function test_service_get_all_stats_returns_array(): void
    {
        $service = new StudyStatsService($this->user->id);
        $allStats = $service->getAllStats();

        $this->assertIsArray($allStats);
    }

    /**
     * Test: Service getAllStats returns all required keys
     */
    public function test_service_get_all_stats_returns_all_required_keys(): void
    {
        $service = new StudyStatsService($this->user->id);
        $allStats = $service->getAllStats();

        $requiredKeys = [
            'total_hours',
            'total_sessions',
            'average_session_minutes',
            'weekly_hours',
            'monthly_hours',
            'current_streak_days',
            'top_subjects',
        ];

        foreach ($requiredKeys as $key) {
            $this->assertArrayHasKey($key, $allStats);
        }
    }

    /**
     * Test: Service queries user's data only (not other users)
     */
    public function test_service_queries_specific_user_data_only(): void
    {
        $otherUser = User::factory()->create(['name' => 'Other User']);

        // Create sessions for this user
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'duration_minutes' => 60,
        ]);

        // Create sessions for other user
        StudySession::factory()->create([
            'user_id' => $otherUser->id,
            'subject' => 'Physics',
            'duration_minutes' => 90,
        ]);

        $service = new StudyStatsService($this->user->id);
        $totalSessions = $service->calculateTotalSessions();

        // Should only count this user's session
        $this->assertEquals(1, $totalSessions);
    }

    /**
     * Test: Service returns correct calculations with actual data
     */
    public function test_service_calculates_total_hours_correctly(): void
    {
        // Create sessions totaling 180 minutes = 3 hours
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'duration_minutes' => 60,
        ]);

        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 120,
        ]);

        $service = new StudyStatsService($this->user->id);
        $totalHours = $service->calculateTotalHours();

        $this->assertEquals(3.0, $totalHours);
    }

    /**
     * Test: Service returns zero values for user with no sessions
     */
    public function test_service_returns_zeros_for_user_with_no_sessions(): void
    {
        $service = new StudyStatsService($this->user->id);
        $allStats = $service->getAllStats();

        $this->assertEquals(0.0, $allStats['total_hours']);
        $this->assertEquals(0, $allStats['total_sessions']);
        $this->assertEquals(0, $allStats['average_session_minutes']);
        $this->assertEquals(0.0, $allStats['weekly_hours']);
        $this->assertEquals(0.0, $allStats['monthly_hours']);
        $this->assertEquals(0, $allStats['current_streak_days']);
        $this->assertEmpty($allStats['top_subjects']);
    }

    /**
     * Test: Service can be used in StudyStatsController
     */
    public function test_service_can_be_instantiated_and_used_in_controller(): void
    {
        // Create a test session
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Chemistry',
            'duration_minutes' => 75,
        ]);

        // Simulate controller usage
        $service = new StudyStatsService($this->user->id);
        $stats = $service->getAllStats();

        // Verify service was used correctly
        $this->assertInstanceOf(StudyStatsService::class, $service);
        $this->assertIsArray($stats);
        $this->assertEquals(1, $stats['total_sessions']);
        $this->assertEquals(1.25, $stats['total_hours']);
    }

    /**
     * Test: Service returns array with top subjects having expected structure
     */
    public function test_service_top_subjects_have_correct_structure(): void
    {
        // Create sessions for different subjects
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'duration_minutes' => 120,
        ]);

        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 60,
        ]);

        $service = new StudyStatsService($this->user->id);
        $topSubjects = $service->getTopSubjects();

        $this->assertNotEmpty($topSubjects);
        foreach ($topSubjects as $subject) {
            $this->assertArrayHasKey('subject', $subject);
            $this->assertArrayHasKey('hours', $subject);
            $this->assertArrayHasKey('sessions', $subject);
            $this->assertIsString($subject['subject']);
            $this->assertIsFloat($subject['hours']);
            $this->assertIsInt($subject['sessions']);
        }
    }

    /**
     * Test: Service respects limit parameter in getTopSubjects
     */
    public function test_service_get_top_subjects_respects_limit(): void
    {
        // Create 10 different subjects
        for ($i = 0; $i < 10; $i++) {
            StudySession::factory()->create([
                'user_id' => $this->user->id,
                'subject' => "Subject $i",
                'duration_minutes' => 60,
            ]);
        }

        $service = new StudyStatsService($this->user->id);
        $topSubjects = $service->getTopSubjects(3);

        $this->assertCount(3, $topSubjects);
    }

    /**
     * Test: Service getAllStats calculates average session minutes correctly
     */
    public function test_service_calculates_average_session_minutes_correctly(): void
    {
        // Create 3 sessions: 60, 90, 120 minutes
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Math',
            'duration_minutes' => 60,
        ]);

        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 90,
        ]);

        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Chemistry',
            'duration_minutes' => 120,
        ]);

        $service = new StudyStatsService($this->user->id);
        $avgMinutes = $service->calculateAverageSessionMinutes();

        // Average should be 90 minutes
        $this->assertEquals(90, $avgMinutes);
    }
}
