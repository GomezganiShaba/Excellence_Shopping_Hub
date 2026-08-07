<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admins = [
            [
                'name' => 'System Administrator',
                'email' => 'admin@excellencehub.com',
                'password' => Hash::make('Admin@123456'),
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'name' => 'Operations Admin',
                'email' => 'ops@excellencehub.com',
                'password' => Hash::make('Ops@123456'),
                'role' => 'admin',
                'is_active' => true,
            ],
        ];

        foreach ($admins as $admin) {
            User::updateOrCreate(
                ['email' => $admin['email']],
                $admin
            );
        }
    }
}
