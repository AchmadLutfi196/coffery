<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Coffee',
                'description' => 'Our signature coffee blends and specialty drinks',
            ],
            [
                'name' => 'Tea',
                'description' => 'Premium tea selections from around the world',
            ],
            [
                'name' => 'Pastries',
                'description' => 'Fresh baked pastries and desserts',
            ],
            [
                'name' => 'Sandwiches',
                'description' => 'Hearty sandwiches made with fresh ingredients',
            ],
            [
                'name' => 'Salads',
                'description' => 'Fresh and healthy salad options',
            ],
            [
                'name' => 'Snacks',
                'description' => 'Light bites and finger foods',
            ],
        ];

        foreach ($categories as $category) {
            Category::create([
                'name' => $category['name'],
                'slug' => Str::slug($category['name']),
                'description' => $category['description'],
                'is_active' => true,
            ]);
        }
    }
}
