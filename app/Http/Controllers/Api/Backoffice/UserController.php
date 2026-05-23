<?php

namespace App\Http\Controllers\Api\Backoffice;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Display a listing of the employees.
     */
    public function index()
    {
        return response()->json(Employee::paginate(20));
    }

    /**
     * Store a newly created employee.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'id_profile' => 'required|integer',
            'id_lang' => 'required|integer',
            'lastname' => 'required|string|max:255',
            'firstname' => 'required|string|max:255',
            'email' => 'required|email|unique:legacy.employee,email',
            'passwd' => 'required|string|min:8',
            'active' => 'boolean'
        ]);

        $validated['passwd'] = Hash::make($validated['passwd']);
        $validated['active'] = $validated['active'] ?? 1;

        $employee = Employee::create($validated);

        return response()->json($employee, 201);
    }

    /**
     * Display the specified employee.
     */
    public function show(Employee $user)
    {
        return response()->json($user);
    }

    /**
     * Update the specified employee.
     */
    public function update(Request $request, Employee $user)
    {
        $validated = $request->validate([
            'id_profile' => 'integer',
            'id_lang' => 'integer',
            'lastname' => 'string|max:255',
            'firstname' => 'string|max:255',
            'email' => 'email|unique:legacy.employee,email,' . $user->id_employee . ',id_employee',
            'passwd' => 'nullable|string|min:8',
            'active' => 'boolean'
        ]);

        if (isset($validated['passwd'])) {
            $validated['passwd'] = Hash::make($validated['passwd']);
        }

        $user->update($validated);

        return response()->json($user);
    }

    /**
     * Remove the specified employee.
     */
    public function destroy(Employee $user)
    {
        $user->delete();
        return response()->json(null, 204);
    }
}
