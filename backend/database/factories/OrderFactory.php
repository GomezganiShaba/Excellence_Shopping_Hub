<?php

namespace Database\Factories;

use App\Models\Order;
use Illuminate\Database\Eloquent\Factories\Factory;

class OrderFactory extends Factory
{
    protected $model = Order::class;

    public function definition(): array
    {
        return [
            'order_number' => 'ORD-' . $this->faker->unique()->numerify('######'),
            'client_id' => null,
            'order_date' => now(),
            'status' => $this->faker->randomElement(['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping', 'delivered', 'cancelled']),
            'payment_status' => $this->faker->randomElement(['pending', 'partial', 'paid', 'refunded']),
            'subtotal' => $this->faker->randomFloat(2, 10, 5000),
            'shipping_cost' => $this->faker->randomFloat(2, 0, 100),
            'tax' => $this->faker->randomFloat(2, 0, 200),
            'total_amount' => $this->faker->randomFloat(2, 10, 6000),
            'currency_code' => 'USD',
            'exchange_rate' => 1.0000,
            'created_by' => '1',
            'updated_by' => '1',
        ];
    }
}

