<?php

namespace Database\Seeders;

use App\Models\SubscriptionPlan;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SubscriptionPlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        SubscriptionPlan::upsert([
            [
                'name' => 'Weekly',
                'slug' => 'weekly',
                'price' => 200.00,
                'currency' => 'KES',
                'duration_days' => 7,
                'description' => 'Stay visible to drivers for 7 days.',
                'is_active' => true,
            ],
            [
                'name' => 'Monthly',
                'slug' => 'monthly',
                'price' => 600.00,
                'currency' => 'KES',
                'duration_days' => 30,
                'description' => 'Stay visible to drivers for 30 days. Best value — save over 25% compared to weekly.',
                'is_active' => true,
            ],
        ], ['slug'], ['name', 'price', 'currency', 'duration_days', 'description', 'is_active']);
    }
}
