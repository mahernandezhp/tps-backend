<?php

namespace App\Http\Controllers\Api\Store;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;

class CartController extends Controller
{
    private function resolveCart(Request $request)
    {
        $user = auth('sanctum')->user();
        $sessionId = $request->header('X-Cart-Session');

        if ($user) {
            return Cart::firstOrCreate(['user_id' => $user->id]);
        }

        if ($sessionId) {
            return Cart::firstOrCreate(['session_id' => $sessionId]);
        }

        abort(400, 'Missing cart identifier');
    }

    public function getCart(Request $request)
    {
        $cart = $this->resolveCart($request);
        $cart->load(['items.product.category']);
        
        $subtotal = $cart->items->sum(function($item) {
            return $item->quantity * $item->product->price;
        });
        
        return response()->json([
            'id' => $cart->id,
            'items' => $cart->items,
            'subtotal' => $subtotal,
            'tax' => $subtotal * 0.16, // Assuming 16% IVA for Mexico
            'total' => $subtotal * 1.16
        ]);
    }

    public function addItem(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1'
        ]);

        $cart = $this->resolveCart($request);
        
        $cartItem = CartItem::where('cart_id', $cart->id)
                            ->where('product_id', $request->product_id)
                            ->first();

        if ($cartItem) {
            $cartItem->quantity += $request->quantity;
            $cartItem->save();
        } else {
            CartItem::create([
                'cart_id' => $cart->id,
                'product_id' => $request->product_id,
                'quantity' => $request->quantity
            ]);
        }

        return $this->getCart($request);
    }

    public function updateItem(Request $request, $itemId)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        $cart = $this->resolveCart($request);
        
        $cartItem = CartItem::where('cart_id', $cart->id)
                            ->where('id', $itemId)
                            ->firstOrFail();
                            
        $cartItem->quantity = $request->quantity;
        $cartItem->save();

        return $this->getCart($request);
    }

    public function removeItem(Request $request, $itemId)
    {
        $cart = $this->resolveCart($request);
        
        CartItem::where('cart_id', $cart->id)
                ->where('id', $itemId)
                ->delete();

        return $this->getCart($request);
    }

    public function mergeCart(Request $request)
    {
        $request->validate([
            'session_id' => 'required|string'
        ]);
        
        $user = auth('sanctum')->user();
        if (!$user) {
            return response()->json(['error' => 'Not authenticated'], 401);
        }

        $guestCart = Cart::where('session_id', $request->session_id)->first();
        if (!$guestCart) {
            return $this->getCart($request);
        }

        $userCart = Cart::firstOrCreate(['user_id' => $user->id]);

        foreach ($guestCart->items as $item) {
            $existing = CartItem::where('cart_id', $userCart->id)
                                ->where('product_id', $item->product_id)
                                ->first();
            if ($existing) {
                $existing->quantity += $item->quantity;
                $existing->save();
            } else {
                $item->cart_id = $userCart->id;
                $item->save();
            }
        }
        
        $guestCart->delete();

        return $this->getCart($request);
    }
}
