<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    public function run(): void
    {
        $clients = Client::where('status', 'active')->get();
        $products = Product::where('status', 'active')->get();
        $userId = User::first()?->id;

        for ($i = 0; $i < 100; $i++) {
            $client = $clients->random();
            $orderDate = now()->subDays(rand(0, 180));

            $order = Order::create([
                'client_id' => $client->id,
                'order_date' => $orderDate,
                'status' => ['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping', 'delivered', 'cancelled'][array_rand(['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping', 'delivered', 'cancelled'])],
                'payment_status' => ['pending', 'paid', 'partial'][array_rand(['pending', 'paid', 'partial'])],
                'shipping_method' => ['Standard', 'Express', 'Premium'][array_rand(['Standard', 'Express', 'Premium'])],
                'currency_code' => 'USD',
                'exchange_rate' => 1.0000,
                'created_by' => $userId,
                'updated_by' => $userId,
                'created_at' => $orderDate,
                'updated_at' => $orderDate,
            ]);

            $numItems = rand(2, 5);
            $subtotal = 0;

            for ($j = 0; $j < $numItems; $j++) {
                $product = $products->random();
                $quantity = rand(1, 5);
                $unitPrice = $product->selling_price ?: rand(10, 500);
                $totalPrice = $quantity * $unitPrice;
                $subtotal += $totalPrice;

                OrderItem::create([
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
                'shipping_cost' => rand(5, 50),
                'customs_duty' => rand(0, 100),
                'service_fee' => rand(0, 50),
                'tax' => $subtotal * 0.10,
                'discount' => rand(0, 50),
                'total_amount' => $subtotal + rand(5, 50) + ($subtotal * 0.10),
            ]);
        }
    }
}

