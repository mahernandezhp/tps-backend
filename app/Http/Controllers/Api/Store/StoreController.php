<?php

namespace App\Http\Controllers\Api\Store;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class StoreController extends Controller
{
    /**
     * Get all active categories for menus/sidebars.
     */
    public function categories(): JsonResponse
    {
        $categories = Category::where('is_active', true)
            ->whereNull('parent_id') // Get root categories
            ->with(['children' => function($q) {
                $q->where('is_active', true);
            }])
            ->orderBy('name')
            ->get();
            
        return response()->json($categories);
    }

    /**
     * Get featured products for the homepage.
     */
    public function featuredProducts(): JsonResponse
    {
        // For now, return the latest 8 active products with stock
        $products = Product::with('category')
            ->where('is_active', true)
            ->where('stock_quantity', '>', 0)
            ->latest()
            ->take(8)
            ->get();

        return response()->json($products);
    }

    /**
     * Get paginated products with optional filters.
     */
    public function products(Request $request): JsonResponse
    {
        $query = Product::with('category')
            ->where('is_active', true);

        // Filter by category slug (including subcategories up to 3 levels deep)
        if ($request->has('category')) {
            $parentCategory = Category::where('slug', $request->category)->first();
            
            if ($parentCategory) {
                // Collect the parent ID
                $ids = collect([$parentCategory->id]);
                
                // Get 1st level children
                $children = Category::where('parent_id', $parentCategory->id)->pluck('id');
                $ids = $ids->merge($children);
                
                // Get 2nd level children (grandchildren)
                if ($children->isNotEmpty()) {
                    $grandchildren = Category::whereIn('parent_id', $children)->pluck('id');
                    $ids = $ids->merge($grandchildren);
                }
                
                $query->whereIn('category_id', $ids->unique());
            } else {
                $query->where('id', '<', 0); // Force empty result if category doesn't exist
            }
        }

        // Search by name or SKU
        if ($request->has('search')) {
            $searchTerm = '%' . $request->search . '%';
            $query->where(function($q) use ($searchTerm) {
                $q->where('name', 'like', $searchTerm)
                  ->orWhere('sku', 'like', $searchTerm);
            });
        }

        // Pagination (12 per page)
        $products = $query->paginate(12);

        return response()->json($products);
    }

    /**
     * Get single product detail by slug.
     */
    public function product(string $slug): JsonResponse
    {
        $product = Product::with('category')
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return response()->json($product);
    }
}
