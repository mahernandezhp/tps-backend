<?php

namespace App\Http\Controllers\Api\Store;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use MercadoPago\SDK;
use MercadoPago\Preference;
use MercadoPago\Item;
use MercadoPago\Payer;

class MercadoPagoController extends Controller
{
    public function createPreference(Request $request, $orderId)
    {
        // 1. Validate Order
        $order = Order::with(['items', 'user'])->findOrFail($orderId);

        if ($order->status !== 'pending') {
            return response()->json(['error' => 'Order is not pending'], 400);
        }

        // 2. Setup MercadoPago (We'll use a dummy access token if not configured)
        $mpAccessToken = env('MERCADOPAGO_ACCESS_TOKEN', 'APP_USR-00000000000-000000-000000-0000000000');
        SDK::setAccessToken($mpAccessToken);

        // 3. Create Preference
        $preference = new Preference();

        // 4. Create Items
        $mpItems = [];
        foreach ($order->items as $orderItem) {
            $item = new Item();
            $item->title = $orderItem->product_name;
            $item->quantity = $orderItem->quantity;
            $item->unit_price = (float)$orderItem->unit_price * 1.16; // Add tax to each item for simplicity
            $item->currency_id = "MXN";
            $mpItems[] = $item;
        }
        $preference->items = $mpItems;

        // 5. Create Payer
        $payer = new Payer();
        if ($order->user) {
            $payer->email = $order->user->email;
            $payer->name = $order->user->name;
        } else {
            $payer->email = 'guest@todoparasoldar.com.mx';
            $payer->name = 'Invitado';
        }
        $preference->payer = $payer;

        // 6. Back URLs
        $baseUrl = 'http://localhost:3000';
        $preference->back_urls = [
            "success" => "$baseUrl/cuenta?order={$order->reference}&status=success",
            "failure" => "$baseUrl/cuenta?order={$order->reference}&status=failure",
            "pending" => "$baseUrl/cuenta?order={$order->reference}&status=pending"
        ];
        $preference->auto_return = "approved";

        // 7. Save and Return
        $preference->save();

        return response()->json([
            'id' => $preference->id,
            'init_point' => $preference->init_point,
            'sandbox_init_point' => $preference->sandbox_init_point,
        ]);
    }
}
