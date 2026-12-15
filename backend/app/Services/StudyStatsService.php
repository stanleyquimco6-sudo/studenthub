<?php

namespace App\Services;

use App\Models\StudySession;
use Illuminate\Support\Carbon;

class StudyStatsService
{
    private $userId;

    public function __construct($userId)
    {
        $this->userId = $userId;
    }

    /**
     * Calculate total study hours for all time.
     */
    public function calculateTotalHours(): float
    {
        $totalMinutes = StudySession::byUser($this->userId)->sum('duration_minutes');
        return round($totalMinutes / 60, 2);
    }

    /**
     * Calculate total number of study sessions.
     */
    public function calculateTotalSessions(): int
    {
        return StudySession::byUser($this->userId)->count();
    }

    /**
     * Calculate average session duration in minutes.
     */
    public function calculateAverageSessionMinutes(): int
    {
        $count = $this->calculateTotalSessions();
        if ($count === 0) {
            return 0;
        }

        $totalMinutes = StudySession::byUser($this->userId)->sum('duration_minutes');
        return (int) round($totalMinutes / $count);
    }

    /**
     * Calculate total hours studied this week (Monday-Sunday).
     */
    public function calculateWeeklyHours(): float
    {
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();

        $totalMinutes = StudySession::byUser($this->userId)
            ->inDateRange($startOfWeek, $endOfWeek)
            ->sum('duration_minutes');

        return round($totalMinutes / 60, 2);
    }

    /**
     * Calculate total hours studied this month.
     */
    public function calculateMonthlyHours(): float
    {
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        $totalMinutes = StudySession::byUser($this->userId)
            ->inDateRange($startOfMonth, $endOfMonth)
            ->sum('duration_minutes');

        return round($totalMinutes / 60, 2);
    }

    /**
     * Calculate current study streak (consecutive days with sessions).
     */
    public function calculateCurrentStreak(): int
    {
        $sessions = StudySession::byUser($this->userId)
            ->selectRaw('DATE(created_at) as session_date')
            ->distinct()
            ->orderByDesc('session_date')
            ->pluck('session_date')
            ->toArray();

        if (empty($sessions)) {
            return 0;
        }

        $streak = 0;
        $today = Carbon::now()->startOfDay();
        $expectedDate = $today;

        foreach ($sessions as $sessionDate) {
            $date = Carbon::parse($sessionDate)->startOfDay();

            // Check if the session date matches the expected date (consecutive)
            if ($date->isSameDay($expectedDate)) {
                // Session is on expected day, continue streak
                $streak++;
                $expectedDate = $expectedDate->clone()->subDay();
            } else {
                // Break in streak
                break;
            }
        }

        return $streak;
    }

    /**
     * Get top subjects by study hours.
     */
    public function getTopSubjects(int $limit = 5): array
    {
        $topSubjects = StudySession::byUser($this->userId)
            ->selectRaw('subject, SUM(duration_minutes) as total_minutes, COUNT(*) as session_count')
            ->groupBy('subject')
            ->orderByDesc('total_minutes')
            ->limit($limit)
            ->get();

        return $topSubjects->map(function ($subject) {
            return [
                'subject' => $subject->subject,
                'hours' => round($subject->total_minutes / 60, 2),
                'sessions' => $subject->session_count,
            ];
        })->toArray();
    }

    /**
     * Get all statistics at once.
     */
    public function getAllStats(): array
    {
        return [
            'total_hours' => $this->calculateTotalHours(),
            'total_sessions' => $this->calculateTotalSessions(),
            'average_session_minutes' => $this->calculateAverageSessionMinutes(),
            'weekly_hours' => $this->calculateWeeklyHours(),
            'monthly_hours' => $this->calculateMonthlyHours(),
            'current_streak_days' => $this->calculateCurrentStreak(),
            'top_subjects' => $this->getTopSubjects(),
        ];
    }
}