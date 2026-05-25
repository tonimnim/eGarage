<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OwnerProfile extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'phone_secondary',
        'default_latitude',
        'default_longitude',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'default_latitude' => 'decimal:7',
            'default_longitude' => 'decimal:7',
        ];
    }

    /**
     * Get the user that owns this owner profile.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
