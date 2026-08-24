<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'System Administrator',
                'email' => 'admin@excellencehub.com',
                'password' => Hash::make('Admin@123456'),
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'name' => 'Operations Manager',
                'email' => 'manager@excellencehub.com',
                'password' => Hash::make('Manager@123456'),
                'role' => 'manager',
                'is_active' => true,
            ],
            [
                'name' => 'Sales Personnel',
                'email' => 'sales@excellencehub.com',
                'password' => Hash::make('Sales@123456'),
                'role' => 'sales',
                'is_active' => true,
            ],
            [
                'name' => 'Administrative Staff',
                'email' => 'staff@excellencehub.com',
                'password' => Hash::make('Staff@123456'),
                'role' => 'staff',
                'is_active' => true,
            ],
            // Alternative alias accounts for flexibility
            [
                'name' => 'Legacy Admin User',
                'email' => 'admin@excellence.com',
                'password' => Hash::make('Admin@123456'),
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'name' => 'Operations Lead',
                'email' => 'ops@excellencehub.com',
                'password' => Hash::make('Ops@123456'),
                'role' => 'manager',
                'is_active' => true,
            ],
            [
                'name' => 'Sales Lead',
                'email' => 'sales@excellence.com',
                'password' => Hash::make('Sales@123456'),
                'role' => 'sales',
                'is_active' => true,
            ],
            [
                'name' => 'Support Staff',
                'email' => 'staff@excellence.com',
                'password' => Hash::make('Staff@123456'),
                'role' => 'staff',
                'is_active' => true,
            ],
        ];

        foreach ($users as $user) {
            User::updateOrCreate(
                ['email' => $user['email']],
                $user
            );
        }
    }
}
