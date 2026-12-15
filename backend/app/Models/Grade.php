<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Grade extends Model
{
    protected $fillable = [
        'user_id',
        'subject',
        'grade',
        'remarks',
    ];

    /**
     * Get the user that owns the grade.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
