<?php

namespace App\Http\Controllers\Api\Store\MyAccount;

use App\Http\Controllers\Controller;
use App\Models\Address;
use Illuminate\Http\Request;

class AddressController extends Controller
{
    /**
     * Get the authenticated user's addresses
     */
    public function index(Request $request)
    {
        $user = auth('sanctum')->user();
        
        $addresses = Address::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get();
            
        return response()->json($addresses);
    }

    /**
     * Create a new address for the authenticated user
     */
    public function store(Request $request)
    {
        $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'address1' => 'required|string|max:255',
            'address2' => 'nullable|string|max:255',
            'city' => 'required|string|max:255',
            'state' => 'required|string|max:255',
            'zipcode' => 'required|string|max:20',
            'phone' => 'nullable|string|max:50'
        ]);

        $user = auth('sanctum')->user();

        $address = Address::create([
            'user_id' => $user->id,
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'address1' => $request->address1,
            'address2' => $request->address2,
            'city' => $request->city,
            'state' => $request->state,
            'zipcode' => $request->zipcode,
            'phone' => $request->phone,
        ]);

        return response()->json([
            'message' => 'Address created successfully',
            'address' => $address
        ], 201);
    }

    /**
     * Delete an address belonging to the user
     */
    public function destroy(Request $request, $id)
    {
        $user = auth('sanctum')->user();
        
        $address = Address::where('user_id', $user->id)->where('id', $id)->first();
        
        if (!$address) {
            return response()->json(['error' => 'Address not found or unauthorized'], 404);
        }

        $address->delete();

        return response()->json(['message' => 'Address deleted successfully']);
    }
}
