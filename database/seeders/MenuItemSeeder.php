<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\MenuItem;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class MenuItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $menuItems = [
            // Coffee
            [
                'category' => 'Coffee',
                'items' => [
                    ['name' => 'Espresso', 'price' => 25000, 'description' => 'Rich and bold espresso shot'],
                    ['name' => 'Americano', 'price' => 30000, 'description' => 'Espresso with hot water'],
                    ['name' => 'Cappuccino', 'price' => 35000, 'description' => 'Espresso with steamed milk and foam'],
                    ['name' => 'Latte', 'price' => 38000, 'description' => 'Espresso with steamed milk'],
                    ['name' => 'Mocha', 'price' => 42000, 'description' => 'Espresso with chocolate and steamed milk'],
                    ['name' => 'Macchiato', 'price' => 40000, 'description' => 'Espresso with a dollop of steamed milk'],
                ]
            ],
            // Tea
            [
                'category' => 'Tea',
                'items' => [
                    ['name' => 'Earl Grey', 'price' => 25000, 'description' => 'Classic black tea with bergamot'],
                    ['name' => 'Green Tea', 'price' => 23000, 'description' => 'Fresh green tea leaves'],
                    ['name' => 'Chamomile', 'price' => 28000, 'description' => 'Relaxing herbal tea'],
                    ['name' => 'Jasmine Tea', 'price' => 30000, 'description' => 'Fragrant jasmine infused tea'],
                ]
            ],
            // Pastries
            [
                'category' => 'Pastries',
                'items' => [
                    ['name' => 'Croissant', 'price' => 20000, 'description' => 'Buttery, flaky French pastry'],
                    ['name' => 'Chocolate Muffin', 'price' => 25000, 'description' => 'Rich chocolate muffin'],
                    ['name' => 'Blueberry Scone', 'price' => 28000, 'description' => 'Traditional scone with fresh blueberries'],
                    ['name' => 'Danish Pastry', 'price' => 32000, 'description' => 'Sweet Danish with fruit filling'],
                ]
            ],
            // Sandwiches
            [
                'category' => 'Sandwiches',
                'items' => [
                    ['name' => 'Club Sandwich', 'price' => 45000, 'description' => 'Triple-decker with chicken, bacon, and vegetables'],
                    ['name' => 'Grilled Cheese', 'price' => 35000, 'description' => 'Melted cheese on toasted bread'],
                    ['name' => 'BLT', 'price' => 40000, 'description' => 'Bacon, lettuce, and tomato on toast'],
                    ['name' => 'Tuna Melt', 'price' => 42000, 'description' => 'Tuna salad with melted cheese'],
                ]
            ],
            // Salads
            [
                'category' => 'Salads',
                'items' => [
                    ['name' => 'Caesar Salad', 'price' => 38000, 'description' => 'Classic Caesar with croutons and parmesan'],
                    ['name' => 'Greek Salad', 'price' => 35000, 'description' => 'Fresh vegetables with feta cheese'],
                    ['name' => 'Garden Salad', 'price' => 32000, 'description' => 'Mixed greens with seasonal vegetables'],
                ]
            ],
            // Snacks
            [
                'category' => 'Snacks',
                'items' => [
                    ['name' => 'Nachos', 'price' => 30000, 'description' => 'Tortilla chips with cheese and jalapeños'],
                    ['name' => 'French Fries', 'price' => 25000, 'description' => 'Crispy golden fries'],
                    ['name' => 'Onion Rings', 'price' => 28000, 'description' => 'Beer-battered onion rings'],
                ]
            ],
        ];

        foreach ($menuItems as $categoryData) {
            $category = Category::where('name', $categoryData['category'])->first();
            
            if ($category) {
                foreach ($categoryData['items'] as $item) {
                    MenuItem::create([
                        'category_id' => $category->id,
                        'name' => $item['name'],
                        'slug' => Str::slug($item['name']),
                        'description' => $item['description'],
                        'price' => $item['price'],
                        'is_available' => true,
                        'preparation_time' => rand(10, 25),
                    ]);
                }
            }
        }
    }
}
