<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Facades\DB;

class MechProfile extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'business_name',
        'type',
        'bio',
        'address',
        'latitude',
        'longitude',
        'is_verified',
        'is_available',
        'is_online',
        'rating',
        'total_reviews',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'latitude' => 'decimal:7',
            'longitude' => 'decimal:7',
            'is_verified' => 'boolean',
            'is_available' => 'boolean',
            'is_online' => 'boolean',
            'rating' => 'decimal:2',
            'total_reviews' => 'integer',
        ];
    }

    /**
     * Get the user that owns this mechanic profile.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the service requests assigned to this mechanic.
     */
    public function serviceRequests(): HasMany
    {
        return $this->hasMany(ServiceRequest::class, 'mechanic_id');
    }

    /**
     * Get the reviews for this mechanic profile.
     */
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    /**
     * The service categories this mechanic specializes in (max 2).
     */
    public function specializations(): BelongsToMany
    {
        return $this->belongsToMany(ServiceCategory::class, 'mech_specializations')
            ->withTimestamps();
    }

    /**
     * The car brands this mechanic works on (max 5).
     */
    public function carBrands(): BelongsToMany
    {
        return $this->belongsToMany(CarBrand::class, 'mech_car_brands')
            ->withTimestamps();
    }

    /**
     * Get all subscriptions for this mechanic.
     */
    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class);
    }

    /**
     * Get the active subscription for this mechanic.
     */
    public function activeSubscription(): HasOne
    {
        return $this->hasOne(Subscription::class)
            ->where('status', 'active')
            ->where('expires_at', '>', now())
            ->latest();
    }

    /**
     * Check if the mechanic has an active subscription.
     */
    public function isSubscribed(): bool
    {
        return $this->activeSubscription()->exists();
    }

    /**
     * Get all subscription payments through subscriptions.
     */
    public function subscriptionPayments(): HasManyThrough
    {
        return $this->hasManyThrough(SubscriptionPayment::class, Subscription::class);
    }

    /**
     * Scope: mechanics within a given radius using ST_DWithin.
     */
    public function scopeNearby(Builder $query, float $lat, float $lng, float $radiusKm = 20): Builder
    {
        $radiusMeters = $radiusKm * 1000;

        return $query
            ->whereNotNull('location')
            ->whereRaw('ST_DWithin(location, ST_MakePoint(?, ?)::geography, ?)', [$lng, $lat, $radiusMeters]);
    }

    /**
     * Scope: mechanic is online and available.
     */
    public function scopeAvailable(Builder $query): Builder
    {
        return $query->where('is_online', true)->where('is_available', true);
    }

    /**
     * Scope: mechanic has an active subscription.
     */
    public function scopeSubscribed(Builder $query): Builder
    {
        return $query->whereHas('subscriptions', function (Builder $q) {
            $q->where('status', 'active')->where('expires_at', '>', now());
        });
    }

    /**
     * Scope: discoverable mechanics — nearby, available, subscribed, and verified.
     * This is the main query drivers will use.
     */
    public function scopeDiscoverable(Builder $query, float $lat, float $lng, float $radiusKm = 20): Builder
    {
        return $query
            ->nearby($lat, $lng, $radiusKm)
            ->available()
            ->subscribed()
            ->where('is_verified', true);
    }

    /**
     * Scope: add a distance_km calculated field using ST_DistanceSphere.
     */
    public function scopeSelectDistanceTo(Builder $query, float $lat, float $lng): Builder
    {
        return $query->selectRaw(
            'mech_profiles.*, ST_DistanceSphere(location::geometry, ST_MakePoint(?, ?)::geometry) / 1000 AS distance_km',
            [$lng, $lat]
        );
    }

    /**
     * Set the location geography point from latitude and longitude coordinates.
     */
    public function setLocationFromCoordinates(float $lat, float $lng): void
    {
        DB::statement(
            'UPDATE mech_profiles SET location = ST_MakePoint(?, ?)::geography WHERE id = ?',
            [$lng, $lat, $this->id]
        );

        $this->latitude = $lat;
        $this->longitude = $lng;
    }
}
