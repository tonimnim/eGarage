<?php

namespace Database\Seeders;

use App\Models\CarBrand;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CarBrandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brands = [
            'Toyota',
            'Honda',
            'Nissan',
            'Mazda',
            'Mitsubishi',
            'Subaru',
            'Mercedes-Benz',
            'BMW',
            'Volkswagen',
            'Audi',
            'Ford',
            'Hyundai',
            'Kia',
            'Isuzu',
            'Land Rover',
            'Peugeot',
            'Suzuki',
            'Volvo',
            'Jeep',
            'Chevrolet',
        ];

        foreach ($brands as $name) {
            CarBrand::create([
                'name' => $name,
                'slug' => Str::slug($name),
            ]);
        }
    }
}
