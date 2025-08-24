<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\MenuItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MenuController extends Controller
{
    public function index()
    {
        $categories = Category::where('is_active', true)
            ->with(['activeMenuItems' => function ($query) {
                $query->orderBy('name');
            }])
            ->orderBy('name')
            ->get();

        return Inertia::render('Menu/Index', [
            'categories' => $categories,
        ]);
    }

    public function show(MenuItem $menuItem)
    {
        $menuItem->load('category');
        
        return Inertia::render('Menu/Show', [
            'menuItem' => $menuItem,
        ]);
    }
}
