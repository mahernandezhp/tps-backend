<?php

namespace App\Http\Controllers\Api\Store;

use App\Http\Controllers\Controller;
use App\Models\Address;
use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function placeOrder(Request $request)
    {
        // 1. Resolve cart
        $user = auth('sanctum')->user();
        $sessionId = $request->header('X-Cart-Session');
        
        $cart = null;
        if ($user) {
            $cart = Cart::where('user_id', $user->id)->first();
        } else if ($sessionId) {
            $cart = Cart::where('session_id', $sessionId)->first();
        }

        if (!$cart || $cart->items->isEmpty()) {
            return response()->json(['error' => 'Cart is empty'], 400);
        }

        // 2. Validate request
        $request->validate([
            'address' => 'required|array',
            'address.first_name' => 'required|string',
            'address.last_name' => 'required|string',
            'address.address1' => 'required|string',
            'address.city' => 'required|string',
            'address.state' => 'required|string',
            'address.zipcode' => 'required|string',
            'payment_method' => 'required|string'
        ]);

        DB::beginTransaction();
        try {
            // 3. Process Address (Save it if user is logged in)
            $addressId = null;
            if ($user) {
                $addressData = $request->address;
                $addressData['user_id'] = $user->id;
                $address = Address::create($addressData);
                $addressId = $address->id;
            }

            // 4. Calculate Totals
            $cart->load('items.product');
            $subtotal = $cart->items->sum(function($item) {
                return $item->quantity * $item->product->price;
            });
            $total = $subtotal * 1.16; // 16% Tax

            // 5. Create Order
            $order = Order::create([
                'user_id' => $user ? $user->id : null,
                'address_id' => $addressId,
                'reference' => 'TPS-' . strtoupper(Str::random(8)),
                'total_amount' => $total,
                'status' => 'pending',
                'payment_method' => $request->payment_method
            ]);

            // 6. Create Order Items
            foreach ($cart->items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product->name,
                    'unit_price' => $item->product->price,
                    'quantity' => $item->quantity,
                    'total' => $item->quantity * $item->product->price
                ]);
            }

            // 7. Clear Cart
            $cart->items()->delete();
            $cart->delete();

            DB::commit();

            return response()->json([
                'message' => 'Order placed successfully',
                'order' => $order->load('items')
            ], 201);
            
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Failed to place order', 'details' => $e->getMessage()], 500);
        }
    }
}
