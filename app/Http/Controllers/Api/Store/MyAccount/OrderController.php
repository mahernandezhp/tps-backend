<?php

namespace App\Http\Controllers\Api\Store\MyAccount;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Get the authenticated user's orders
     */
    public function index(Request $request)
    {
        $user = auth('sanctum')->user();
        
        $orders = Order::where('user_id', $user->id)
            ->with('items')
            ->orderBy('created_at', 'desc')
            ->get();
            
        return response()->json($orders);
    }

    /**
     * Get a specific order by reference (must belong to authenticated user)
     */
    public function show(Request $request, $reference)
    {
        $user = auth('sanctum')->user();
        
        $order = Order::where('user_id', $user->id)
            ->where('reference', $reference)
            ->with(['items.product', 'address'])
            ->first();
            
        if (!$order) {
            return response()->json(['error' => 'Order not found or access denied'], 404);
        }
        
        return response()->json($order);
    }
}
