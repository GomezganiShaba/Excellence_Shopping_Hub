<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Mail\WelcomeMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
<<<<<<< HEAD
use Illuminate\Support\Str;
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = User::query()->orderBy('name');

        // Search filter
        if ($search = $request->string('search')->trim()->value()) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'ilike', "%{$search}%")
                  ->orWhere('email', 'ilike', "%{$search}%");
            });
        }

        // Role filter
        if ($role = $request->string('role')->trim()->value()) {
            $query->where('role', $role);
        }

        // Status filter
        if ($request->has('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        return response()->json($query->paginate($request->integer('per_page', 10)));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $passwordRules = Password::min(8)
            ->letters()
            ->mixedCase()
            ->numbers()
            ->symbols();

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
<<<<<<< HEAD
            'password' => ['nullable', $passwordRules],
=======
            'password' => ['required', $passwordRules],
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
            'role' => ['required', Rule::in(['admin', 'manager', 'sales', 'staff'])],
            'phone' => ['nullable', 'string', 'max:50'],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['string', 'max:100'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

<<<<<<< HEAD
        // Auto-generate strong temporary password if not provided
        $plainPassword = $request->filled('password')
            ? $data['password']
            : (Str::random(4) . Str::upper(Str::random(4)) . rand(100, 999) . '@#');

        $data['password'] = Hash::make($plainPassword);
        $data['is_active'] = $request->boolean('is_active', true);
        $data['must_change_password'] = true;
=======
        $plainPassword = $data['password'];
        $data['password'] = Hash::make($plainPassword);
        $data['is_active'] = $request->boolean('is_active', true);
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a

        $user = User::create($data);

        // Send Welcome Email
        try {
            Mail::to($user->email)->send(new WelcomeMail($user, $plainPassword));
        } catch (\Exception $e) {
            // Log warning but continue to succeed response
            logger()->warning('Failed to send welcome email to ' . $user->email . ': ' . $e->getMessage());
        }

<<<<<<< HEAD
        return response()->json([
            'user' => $user,
            'temporary_password' => $plainPassword,
            'message' => 'User account created and temporary credentials generated successfully.'
        ], 201);
=======
        return response()->json(['user' => $user], 201);
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        return response()->json(['user' => $user]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        $passwordRules = Password::min(8)
            ->letters()
            ->mixedCase()
            ->numbers()
            ->symbols();

        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => ['sometimes', 'required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'password' => ['nullable', $passwordRules],
            'role' => ['sometimes', 'required', Rule::in(['admin', 'manager', 'sales', 'staff'])],
            'phone' => ['nullable', 'string', 'max:50'],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['string', 'max:100'],
            'is_active' => ['sometimes', 'required', 'boolean'],
        ]);

        // Security requirement: Prevent deactivating the last active admin
        if (isset($data['is_active']) && !$data['is_active'] && $user->role === 'admin') {
            $activeAdminCount = User::where('role', 'admin')->where('is_active', true)->count();
            if ($activeAdminCount <= 1) {
                return response()->json(['message' => 'Cannot deactivate the last active administrator.'], 400);
            }
        }

        // Security requirement: Prevent changing the role of the last admin
        if (isset($data['role']) && $data['role'] !== 'admin' && $user->role === 'admin') {
            $adminCount = User::where('role', 'admin')->count();
            if ($adminCount <= 1) {
                return response()->json(['message' => 'Cannot demote the last administrator.'], 400);
            }
        }

        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);

        return response()->json(['user' => $user->fresh()]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, User $user)
    {
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'You cannot delete your own account.'], 400);
        }

        // Security requirement: Prevent deleting the last admin
        if ($user->role === 'admin') {
            $adminCount = User::where('role', 'admin')->count();
            if ($adminCount <= 1) {
                return response()->json(['message' => 'Cannot delete the last administrator.'], 400);
            }
        }

        $user->delete();

        return response()->noContent();
    }

    /**
     * Force password reset for a user.
     */
    public function resetPassword(Request $request, User $user)
    {
        $passwordRules = Password::min(8)
            ->letters()
            ->mixedCase()
            ->numbers()
            ->symbols();

        $data = $request->validate([
            'password' => ['required', $passwordRules],
        ]);

        $user->update([
            'password' => Hash::make($data['password']),
        ]);

        return response()->json(['message' => "Password for user {$user->email} reset successfully."]);
    }

    /**
     * Export users list to CSV.
     */
    public function export(Request $request)
    {
        $users = User::orderBy('name')->get();

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="users_export_' . date('Y_m_d_His') . '.csv"',
        ];

        $callback = function () use ($users) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['ID', 'Name', 'Email', 'Role', 'Phone', 'Active', 'Last Login At']);

            foreach ($users as $u) {
                fputcsv($file, [
                    $u->id,
                    $u->name,
                    $u->email,
                    $u->role,
                    $u->phone,
                    $u->is_active ? 'Yes' : 'No',
                    $u->last_login_at ? $u->last_login_at->toIso8601String() : '',
                ]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}

