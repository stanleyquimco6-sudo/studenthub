<?php

namespace App\Models;

use Database\Factories\StudySessionFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StudySession extends Model
{
    use HasFactory;
    // Constants for validation
    public const MAX_DURATION = 480;
    public const MIN_DURATION = 1;
    public const MAX_SUBJECT_LENGTH = 255;
    public const MAX_NOTES_LENGTH = 1000;

    protected $fillable = [
        'user_id',
        'study_plan_id',
        'subject',
        'duration_minutes',
        'notes',
    ];

    protected $casts = [
        'duration_minutes' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the user that owns the study session.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the study plan associated with this session.
     */
    public function studyPlan()
    {
        return $this->belongsTo(StudyPlan::class);
    }

    /**
     * Scope to filter sessions by user.
     */
    public function scopeByUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    /**
     * Scope to filter sessions by subject.
     */
    public function scopeBySubject($query, $subject)
    {
        return $query->where('subject', $subject);
    }

    /**
     * Scope to order sessions by most recent first.
     */
    public function scopeRecent($query)
    {
        return $query->orderByDesc('created_at');
    }

    /**
     * Scope to filter sessions in a date range.
     */
    public function scopeInDateRange($query, $start, $end)
    {
        return $query->whereBetween('created_at', [$start, $end]);
    }
}
