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
                'name' => 'Admin User',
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
            User::create($user);
        }

        User::factory(10)->create();
    }
}

