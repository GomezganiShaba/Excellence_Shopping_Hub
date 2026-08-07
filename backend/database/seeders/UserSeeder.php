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
                'password' => Hash::make('admin123456'),
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'name' => 'Demo User',
                'email' => 'demo@excellencehub.com',
                'password' => Hash::make('demo123456'),
                'role' => 'staff',
                'is_active' => true,
            ],
            [
                'name' => 'Legacy Admin User',
                'email' => 'admin@excellence.com',
                'password' => Hash::make('password123'),
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'name' => 'Operations Manager',
                'email' => 'ops@excellence.com',
                'password' => Hash::make('password123'),
                'role' => 'manager',
                'is_active' => true,
            ],
            [
                'name' => 'Sales Staff',
                'email' => 'sales@excellence.com',
                'password' => Hash::make('password123'),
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

        for ($i = 0; $i < 10; $i++) {
            User::updateOrCreate(
                ['email' => 'seed-user-'.$i.'@excellence.com'],
                [
                    'name' => 'Seed User '.$i,
                    'password' => Hash::make('password123'),
                    'role' => $i % 2 === 0 ? 'manager' : 'staff',
                    'is_active' => true,
                ]
            );
        }
    }
}
