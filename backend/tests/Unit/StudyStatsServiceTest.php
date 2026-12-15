<?php

namespace Tests\Unit;

use App\Models\StudySession;
use App\Models\User;
use App\Services\StudyStatsService;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class StudyStatsServiceTest extends TestCase
{
    private User $user;
    private StudyStatsService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
        $this->service = new StudyStatsService($this->user->id);
    }

    /**
     * Test calculateTotalHours() returns correct value with single session.
     */
    public function test_calculate_total_hours_with_single_session()
    {
        // Create a session with 60 minutes
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 60,
        ]);

        $totalHours = $this->service->calculateTotalHours();

        $this->assertEquals(1.0, $totalHours);
    }

    /**
     * Test calculateTotalHours() returns correct value with multiple sessions.
     */
    public function test_calculate_total_hours_with_multiple_sessions()
    {
        // Create multiple sessions
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 60,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 90,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 30,
        ]);

        $totalHours = $this->service->calculateTotalHours();

        // 60 + 90 + 30 = 180 minutes = 3.0 hours
        $this->assertEquals(3.0, $totalHours);
    }

    /**
     * Test calculateTotalHours() returns 0 when no sessions exist.
     */
    public function test_calculate_total_hours_with_no_sessions()
    {
        $totalHours = $this->service->calculateTotalHours();

        $this->assertEquals(0.0, $totalHours);
    }

    /**
     * Test calculateTotalHours() doesn't count other users' sessions.
     */
    public function test_calculate_total_hours_excludes_other_users()
    {
        $otherUser = User::factory()->create();

        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 60,
        ]);
        StudySession::factory()->create([
            'user_id' => $otherUser->id,
            'duration_minutes' => 120,
        ]);

        $totalHours = $this->service->calculateTotalHours();

        // Should only count current user's session (60 minutes = 1.0 hours)
        $this->assertEquals(1.0, $totalHours);
    }

    /**
     * Test calculateTotalSessions() returns correct count.
     */
    public function test_calculate_total_sessions_returns_correct_count()
    {
        StudySession::factory()->create(['user_id' => $this->user->id]);
        StudySession::factory()->create(['user_id' => $this->user->id]);
        StudySession::factory()->create(['user_id' => $this->user->id]);

        $totalSessions = $this->service->calculateTotalSessions();

        $this->assertEquals(3, $totalSessions);
    }

    /**
     * Test calculateTotalSessions() returns 0 when no sessions exist.
     */
    public function test_calculate_total_sessions_returns_zero_when_empty()
    {
        $totalSessions = $this->service->calculateTotalSessions();

        $this->assertEquals(0, $totalSessions);
    }

    /**
     * Test calculateTotalSessions() doesn't count other users' sessions.
     */
    public function test_calculate_total_sessions_excludes_other_users()
    {
        $otherUser = User::factory()->create();

        StudySession::factory()->create(['user_id' => $this->user->id]);
        StudySession::factory()->create(['user_id' => $this->user->id]);
        StudySession::factory()->create(['user_id' => $otherUser->id]);

        $totalSessions = $this->service->calculateTotalSessions();

        // Should only count current user's sessions
        $this->assertEquals(2, $totalSessions);
    }

    /**
     * Test calculateAverageSessionMinutes() returns correct average.
     */
    public function test_calculate_average_session_minutes_returns_correct_value()
    {
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 30,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 60,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 90,
        ]);

        $average = $this->service->calculateAverageSessionMinutes();

        // (30 + 60 + 90) / 3 = 60 minutes
        $this->assertEquals(60, $average);
    }

    /**
     * Test calculateAverageSessionMinutes() returns 0 when no sessions exist.
     */
    public function test_calculate_average_session_minutes_returns_zero_when_empty()
    {
        $average = $this->service->calculateAverageSessionMinutes();

        $this->assertEquals(0, $average);
    }

    /**
     * Test calculateAverageSessionMinutes() rounds to nearest integer.
     */
    public function test_calculate_average_session_minutes_rounds_correctly()
    {
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 10,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 20,
        ]);

        $average = $this->service->calculateAverageSessionMinutes();

        // (10 + 20) / 2 = 15 minutes
        $this->assertEquals(15, $average);
    }

    /**
     * Test calculateWeeklyHours() returns correct value for current week.
     */
    public function test_calculate_weekly_hours_for_current_week()
    {
        // Create sessions for current week
        $today = Carbon::now();
        $monday = $today->copy()->startOfWeek();

        // Create session on Monday (120 minutes)
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 120,
            'created_at' => $monday,
        ]);

        // Create session on Wednesday (180 minutes)
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 180,
            'created_at' => $monday->copy()->addDays(2),
        ]);

        $weeklyHours = $this->service->calculateWeeklyHours();

        // 120 + 180 = 300 minutes = 5.0 hours
        $this->assertEquals(5.0, $weeklyHours);
    }

    /**
     * Test calculateWeeklyHours() returns 0 when no sessions in current week.
     */
    public function test_calculate_weekly_hours_returns_zero_when_no_sessions()
    {
        $weeklyHours = $this->service->calculateWeeklyHours();

        $this->assertEquals(0.0, $weeklyHours);
    }

    /**
     * Test calculateWeeklyHours() excludes sessions from other weeks.
     */
    public function test_calculate_weekly_hours_excludes_other_weeks()
    {
        $today = Carbon::now();
        $monday = $today->copy()->startOfWeek();
        $lastWeekMonday = $monday->copy()->subWeek();

        // Create session in current week
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 120,
            'created_at' => $monday,
        ]);

        // Create session in last week
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 240,
            'created_at' => $lastWeekMonday,
        ]);

        $weeklyHours = $this->service->calculateWeeklyHours();

        // Should only count current week (120 minutes = 2.0 hours)
        $this->assertEquals(2.0, $weeklyHours);
    }

    /**
     * Test calculateMonthlyHours() returns correct value for current month.
     */
    public function test_calculate_monthly_hours_for_current_month()
    {
        $now = Carbon::now();
        $firstOfMonth = $now->copy()->startOfMonth();

        // Create session on first day (120 minutes)
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 120,
            'created_at' => $firstOfMonth,
        ]);

        // Create session on 15th day (180 minutes)
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 180,
            'created_at' => $firstOfMonth->copy()->addDays(14),
        ]);

        $monthlyHours = $this->service->calculateMonthlyHours();

        // 120 + 180 = 300 minutes = 5.0 hours
        $this->assertEquals(5.0, $monthlyHours);
    }

    /**
     * Test calculateMonthlyHours() returns 0 when no sessions in current month.
     */
    public function test_calculate_monthly_hours_returns_zero_when_no_sessions()
    {
        $monthlyHours = $this->service->calculateMonthlyHours();

        $this->assertEquals(0.0, $monthlyHours);
    }

    /**
     * Test calculateMonthlyHours() excludes sessions from other months.
     */
    public function test_calculate_monthly_hours_excludes_other_months()
    {
        $now = Carbon::now();
        $firstOfMonth = $now->copy()->startOfMonth();
        $firstOfLastMonth = $firstOfMonth->copy()->subMonth();

        // Create session in current month
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 120,
            'created_at' => $firstOfMonth,
        ]);

        // Create session in last month
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'duration_minutes' => 240,
            'created_at' => $firstOfLastMonth,
        ]);

        $monthlyHours = $this->service->calculateMonthlyHours();

        // Should only count current month (120 minutes = 2.0 hours)
        $this->assertEquals(2.0, $monthlyHours);
    }

    /**
     * Test calculateCurrentStreak() returns correct streak for consecutive days.
     */
    public function test_calculate_current_streak_for_consecutive_days()
    {
        $today = Carbon::now();

        // Create session today
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'created_at' => $today,
        ]);

        // Create session yesterday
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'created_at' => $today->copy()->subDay(),
        ]);

        // Create session 2 days ago
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'created_at' => $today->copy()->subDays(2),
        ]);

        $streak = $this->service->calculateCurrentStreak();

        // 3 consecutive days
        $this->assertEquals(3, $streak);
    }

    /**
     * Test calculateCurrentStreak() returns 0 when no sessions exist.
     */
    public function test_calculate_current_streak_returns_zero_when_no_sessions()
    {
        $streak = $this->service->calculateCurrentStreak();

        $this->assertEquals(0, $streak);
    }

    /**
     * Test calculateCurrentStreak() returns correct streak when today has session.
     */
    public function test_calculate_current_streak_counts_today()
    {
        $today = Carbon::now();

        // Create session today
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'created_at' => $today,
        ]);

        $streak = $this->service->calculateCurrentStreak();

        // 1 day streak
        $this->assertEquals(1, $streak);
    }

    /**
     * Test calculateCurrentStreak() breaks on non-consecutive days.
     */
    public function test_calculate_current_streak_breaks_on_gap()
    {
        $today = Carbon::now();

        // Create session today
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'created_at' => $today,
        ]);

        // Create session 2 days ago (skip yesterday)
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'created_at' => $today->copy()->subDays(2),
        ]);

        $streak = $this->service->calculateCurrentStreak();

        // Streak should be 1 (broken by gap yesterday)
        $this->assertEquals(1, $streak);
    }

    /**
     * Test getTopSubjects() returns correct subjects ranked by hours.
     */
    public function test_get_top_subjects_returns_correct_order()
    {
        // Create sessions for different subjects
        // Mathematics: 120 + 180 = 300 minutes = 5.0 hours
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 120,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 180,
        ]);

        // Physics: 240 minutes = 4.0 hours
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 240,
        ]);

        // Chemistry: 120 minutes = 2.0 hours
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Chemistry',
            'duration_minutes' => 120,
        ]);

        $topSubjects = $this->service->getTopSubjects();

        // Should be sorted by hours descending
        $this->assertCount(3, $topSubjects);
        $this->assertEquals('Mathematics', $topSubjects[0]['subject']);
        $this->assertEquals(5.0, $topSubjects[0]['hours']);
        $this->assertEquals(2, $topSubjects[0]['sessions']);

        $this->assertEquals('Physics', $topSubjects[1]['subject']);
        $this->assertEquals(4.0, $topSubjects[1]['hours']);
        $this->assertEquals(1, $topSubjects[1]['sessions']);

        $this->assertEquals('Chemistry', $topSubjects[2]['subject']);
        $this->assertEquals(2.0, $topSubjects[2]['hours']);
        $this->assertEquals(1, $topSubjects[2]['sessions']);
    }

    /**
     * Test getTopSubjects() returns empty array when no sessions exist.
     */
    public function test_get_top_subjects_returns_empty_when_no_sessions()
    {
        $topSubjects = $this->service->getTopSubjects();

        $this->assertIsArray($topSubjects);
        $this->assertCount(0, $topSubjects);
    }

    /**
     * Test getTopSubjects() respects limit parameter.
     */
    public function test_get_top_subjects_respects_limit()
    {
        // Create 7 subjects
        for ($i = 1; $i <= 7; $i++) {
            StudySession::factory()->create([
                'user_id' => $this->user->id,
                'subject' => "Subject $i",
                'duration_minutes' => 60 * $i, // Different hours for each
            ]);
        }

        $topSubjects = $this->service->getTopSubjects(3);

        // Should only return top 3
        $this->assertCount(3, $topSubjects);
        $this->assertEquals('Subject 7', $topSubjects[0]['subject']);
        $this->assertEquals('Subject 6', $topSubjects[1]['subject']);
        $this->assertEquals('Subject 5', $topSubjects[2]['subject']);
    }

    /**
     * Test getTopSubjects() doesn't include other users' sessions.
     */
    public function test_get_top_subjects_excludes_other_users()
    {
        $otherUser = User::factory()->create();

        // Create session for current user
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 120,
        ]);

        // Create session for other user
        StudySession::factory()->create([
            'user_id' => $otherUser->id,
            'subject' => 'Physics',
            'duration_minutes' => 240,
        ]);

        $topSubjects = $this->service->getTopSubjects();

        // Should only return current user's subject
        $this->assertCount(1, $topSubjects);
        $this->assertEquals('Mathematics', $topSubjects[0]['subject']);
    }

    /**
     * Test getAllStats() returns all metrics in correct format.
     */
    public function test_get_all_stats_returns_complete_aggregation()
    {
        // Use specific date to avoid week boundary issues
        $today = Carbon::parse('2026-12-15'); // A Tuesday
        $monday = $today->copy()->startOfWeek(); // Monday of same week
        $previousWeekMonday = $monday->copy()->subWeek(); // Monday of previous week

        // Create multiple sessions
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 120,
            'created_at' => $today,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 180,
            'created_at' => $today->copy()->subDay(),
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 90,
            'created_at' => $previousWeekMonday,
        ]);

        $stats = $this->service->getAllStats();

        // Verify structure
        $this->assertArrayHasKey('total_hours', $stats);
        $this->assertArrayHasKey('total_sessions', $stats);
        $this->assertArrayHasKey('average_session_minutes', $stats);
        $this->assertArrayHasKey('weekly_hours', $stats);
        $this->assertArrayHasKey('monthly_hours', $stats);
        $this->assertArrayHasKey('current_streak_days', $stats);
        $this->assertArrayHasKey('top_subjects', $stats);

        // Verify values
        $this->assertEquals(6.5, $stats['total_hours']); // 120 + 180 + 90 = 390 / 60
        $this->assertEquals(3, $stats['total_sessions']);
        $this->assertEquals(130, $stats['average_session_minutes']); // 390 / 3 ≈ 130
        $this->assertEquals(5.0, $stats['weekly_hours']); // 120 + 180 (only current week)
        $this->assertIsArray($stats['top_subjects']);
    }

    /**
     * Test getAllStats() returns valid data structure with no sessions.
     */
    public function test_get_all_stats_returns_valid_structure_when_empty()
    {
        $stats = $this->service->getAllStats();

        // Verify structure
        $this->assertArrayHasKey('total_hours', $stats);
        $this->assertArrayHasKey('total_sessions', $stats);
        $this->assertArrayHasKey('average_session_minutes', $stats);
        $this->assertArrayHasKey('weekly_hours', $stats);
        $this->assertArrayHasKey('monthly_hours', $stats);
        $this->assertArrayHasKey('current_streak_days', $stats);
        $this->assertArrayHasKey('top_subjects', $stats);

        // Verify all zeros
        $this->assertEquals(0.0, $stats['total_hours']);
        $this->assertEquals(0, $stats['total_sessions']);
        $this->assertEquals(0, $stats['average_session_minutes']);
        $this->assertEquals(0.0, $stats['weekly_hours']);
        $this->assertEquals(0.0, $stats['monthly_hours']);
        $this->assertEquals(0, $stats['current_streak_days']);
        $this->assertCount(0, $stats['top_subjects']);
    }

    /**
     * Test getAllStats() with realistic sample data.
     */
    public function test_get_all_stats_with_realistic_sample_data()
    {
        // Use specific date to ensure consistent week boundaries
        $monday = Carbon::parse('2026-12-14'); // A Monday
        $today = $monday->copy()->addDays(4); // Friday of that week

        // Simulate a realistic study week
        // Monday: Math (2 hours), Physics (1.5 hours) = 210 minutes
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 120,
            'created_at' => $monday,
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 90,
            'created_at' => $monday,
        ]);

        // Tuesday: Math (1.5 hours), Chemistry (1 hour) = 150 minutes
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Mathematics',
            'duration_minutes' => 90,
            'created_at' => $monday->copy()->addDay(),
        ]);
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Chemistry',
            'duration_minutes' => 60,
            'created_at' => $monday->copy()->addDay(),
        ]);

        // Thursday: Physics (2 hours) = 120 minutes
        StudySession::factory()->create([
            'user_id' => $this->user->id,
            'subject' => 'Physics',
            'duration_minutes' => 120,
            'created_at' => $monday->copy()->addDays(3),
        ]);

        $stats = $this->service->getAllStats();

        // Verify calculations
        // Total: 120 + 90 + 90 + 60 + 120 = 480 minutes = 8.0 hours
        $this->assertEquals(8.0, $stats['total_hours']);
        $this->assertEquals(5, $stats['total_sessions']);
        $this->assertGreaterThan(0, $stats['average_session_minutes']);
        $this->assertGreaterThan(0, $stats['weekly_hours']);
        $this->assertCount(3, $stats['top_subjects']); // Math, Physics, Chemistry
    }
}
