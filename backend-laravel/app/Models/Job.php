<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Job extends Model
{
    protected $fillable = [
        'title',
        'company',
        'description',
        'requirements',
        'responsibilities',
        'location',
        'type',
        'category',
        'experience',
        'salary_min',
        'salary_max',
        'skills',
        'benefits',
        'application_deadline',
        'is_active',
        'is_remote',
        'employer_id',
        'views'
    ];

    protected $casts = [
        'salary_min' => 'decimal:2',
        'salary_max' => 'decimal:2',
        'is_active' => 'boolean',
        'is_remote' => 'boolean',
        'application_deadline' => 'date',
        'views' => 'integer'
    ];

    public function employer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'employer_id');
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }

    public function incrementViews(): void
    {
        $this->increment('views');
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeSearch($query, $search)
    {
        if ($search) {
            return $query->where(function($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('company', 'like', "%{$search}%")
                  ->orWhere('skills', 'like', "%{$search}%");
            });
        }
        return $query;
    }
}
