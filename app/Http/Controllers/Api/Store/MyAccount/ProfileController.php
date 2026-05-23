<?php

namespace App\Http\Controllers\Api\Store\MyAccount;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class ProfileController extends Controller
{
    /**
     * Show the authenticated customer's profile.
     */
    public function show(Request $request)
    {
        return response()->json($request->user());
    }

    /**
     * Update the authenticated customer's profile.
     */
    public function update(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'firstname' => 'string|max:32',
            'lastname' => 'string|max:32',
            'email' => [
                'email',
                'max:128',
                // Explicitly check the legacy customer table
                Rule::unique('legacy.customer', 'email')->ignore($user->id_customer, 'id_customer'),
            ],
            'password' => 'nullable|string|min:8|confirmed',
            'newsletter' => 'boolean',
            'optin' => 'boolean',
        ]);

        if (isset($validated['password'])) {
            $validated['passwd'] = Hash::make($validated['password']);
            unset($validated['password']);
        }

        $user->update($validated);

        return response()->json([
            'message' => 'Profile updated successfully.',
            'user' => $user
        ]);
    }
}
