<?php

namespace Database\Seeders;

use App\Models\ServiceCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            'Flat Tyre',
            'Battery',
            'Engine',
            'Electrical',
            'Brakes',
            'Towing',
            'Oil Change',
            'AC Service',
            'Suspension',
            'Transmission',
            'Body Work',
            'Diagnostics',
            'General Maintenance',
        ];

        foreach ($categories as $index => $name) {
            ServiceCategory::create([
                'name' => $name,
                'slug' => Str::slug($name),
                'sort_order' => $index,
            ]);
        }
    }
}
