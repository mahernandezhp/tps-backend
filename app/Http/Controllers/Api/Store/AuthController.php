<?php

namespace App\Http\Controllers\Api\Store;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'firstname' => 'required|string|max:32',
            'lastname' => 'required|string|max:32',
            'email' => 'required|string|email|max:128|unique:legacy.customer,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $customer = Customer::create([
            'id_gender' => 0,
            'id_default_group' => 3, // Default customer group in PS
            'firstname' => $request->firstname,
            'lastname' => $request->lastname,
            'email' => $request->email,
            'passwd' => Hash::make($request->password),
            'secure_key' => md5(uniqid(rand(), true)),
            'active' => 1,
            'newsletter' => 0,
            'optin' => 0,
            'deleted' => 0,
        ]);

        return response()->json([
            'user' => $customer,
            'token' => $customer->createToken('storefront-token')->plainTextToken
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $customer = Customer::where('email', $request->email)->first();

        if (! $customer || ! Hash::check($request->password, $customer->passwd)) {
            throw ValidationException::withMessages([
                'email' => ['Las credenciales proporcionadas son incorrectas.'],
            ]);
        }

        return response()->json([
            'user' => $customer,
            'token' => $customer->createToken('storefront-token')->plainTextToken
        ]);
    }

    public function me(Request $request)
    {
        return response()->json($request->user());
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        
        return response()->json(['message' => 'Logged out successfully']);
    }
}
