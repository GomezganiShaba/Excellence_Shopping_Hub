<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        $clients = Client::where('status', 'active')->get();
        $products = Product::where('status', 'active')->get();

        for ($i = 0; $i < 100; $i++) {
            $client = $clients->random();
            $orderDate = fake()->dateTimeBetween('-6 months', 'now');

            $order = Order::create([
                'id' => fake()->uuid(),
                'client_id' => $client->id,
                'order_date' => $orderDate,
                'status' => fake()->randomElement(['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping', 'delivered', 'cancelled']),
                'payment_status' => fake()->randomElement(['pending', 'paid', 'partial']),
                'shipping_method' => fake()->randomElement(['Standard', 'Express', 'Premium']),
                'currency_code' => 'USD',
                'exchange_rate' => 1.0000,
                'created_by' => '1',
                'updated_by' => '1',
                'created_at' => $orderDate,
                'updated_at' => $orderDate,
            ]);

            $numItems = fake()->numberBetween(2, 5);
            $subtotal = 0;

            for ($j = 0; $j < $numItems; $j++) {
                $product = $products->random();
                $quantity = fake()->numberBetween(1, 5);
                $unitPrice = $product->selling_price ?? fake()->randomFloat(2, 10, 500);
                $totalPrice = $quantity * $unitPrice;
                $subtotal += $totalPrice;

                OrderItem::create([
                    'id' => fake()->uuid(),
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'sku' => $product->sku,
                    'quantity' => $quantity,
                    'unit_price' => $unitPrice,
                    'total_price' => $totalPrice,
                    'created_at' => $orderDate,
                    'updated_at' => $orderDate,
                ]);
            }

            $order->update([
                'subtotal' => $subtotal,
                'shipping_cost' => fake()->randomFloat(2, 5, 50),
                'customs_duty' => fake()->randomFloat(2, 0, 100),
                'service_fee' => fake()->randomFloat(2, 0, 50),
                'tax' => $subtotal * 0.10,
                'discount' => fake()->randomFloat(2, 0, 50),
                'total_amount' => $subtotal + fake()->randomFloat(2, 5, 50) + ($subtotal * 0.10),
            ]);
        }
    }
}

