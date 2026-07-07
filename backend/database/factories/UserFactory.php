<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->name(),
            'email' => $this->faker->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => bcrypt('password123'),
            'role' => $this->faker->randomElement(['admin', 'manager', 'staff']),
            'phone' => $this->faker->phoneNumber(),
            'avatar' => null,
            'preferences' => ['theme' => 'light'],
            'permissions' => [],
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ];
    }
}

