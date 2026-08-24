<?php

namespace Database\Factories;

use App\Models\Client;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ClientFactory extends Factory
{
    protected $model = Client::class;

    public function definition(): array
    {
        return [
            'client_code' => 'CLI-' . Str::upper(Str::random(8)),
            'company_name' => $this->faker->optional(0.7)->company(),
            'contact_person' => $this->faker->name(),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
            'alternate_phone' => $this->faker->optional()->phoneNumber(),
            'billing_address' => $this->faker->address(),
            'shipping_address' => $this->faker->address(),
            'client_type' => $this->faker->randomElement(['B2B', 'B2C']),
            'status' => $this->faker->randomElement(['active', 'inactive', 'suspended']),
            'preferences' => [
                'communication_channel' => $this->faker->randomElement(['email', 'phone', 'whatsapp']),
                'preferred_currency' => $this->faker->randomElement(['USD', 'EUR', 'GBP']),
                'marketing_consent' => $this->faker->boolean(),
            ],
            'metadata' => [
                'source' => $this->faker->randomElement(['referral', 'website', 'social_media', 'email_campaign']),
                'industry' => $this->faker->word(),
                'employee_count' => $this->faker->numberBetween(1, 500),
            ],
            'total_spent' => $this->faker->randomFloat(2, 0, 50000),
            'total_orders' => $this->faker->numberBetween(0, 50),
            'last_order_date' => $this->faker->optional()->dateTimeBetween('-1 year', 'now'),
            'notes' => $this->faker->optional()->sentence(),
            'created_at' => $this->faker->dateTimeBetween('-2 years', 'now'),
            'updated_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}

