<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        Client::factory(30)->create([
            'client_type' => 'B2B',
            'status' => 'active',
            'total_spent' => fake()->randomFloat(2, 1000, 50000),
            'total_orders' => fake()->numberBetween(1, 50),
        ]);

        Client::factory(50)->create([
            'client_type' => 'B2C',
            'status' => 'active',
            'total_spent' => fake()->randomFloat(2, 100, 10000),
            'total_orders' => fake()->numberBetween(1, 20),
        ]);

        Client::factory(20)->create([
            'status' => 'inactive',
        ]);

        $testClients = [
            [
                'client_code' => 'CLI-TEST-001',
                'company_name' => 'Test B2B Company',
                'contact_person' => 'John Doe',
                'email' => 'testb2b@example.com',
                'phone' => '+1234567890',
                'billing_address' => '123 Business St, City, Country',
                'shipping_address' => '123 Business St, City, Country',
                'client_type' => 'B2B',
                'status' => 'active',
                'total_spent' => 25000.00,
                'total_orders' => 15,
            ],
            [
                'client_code' => 'CLI-TEST-002',
                'company_name' => null,
                'contact_person' => 'Jane Smith',
                'email' => 'testb2c@example.com',
                'phone' => '+9876543210',
                'billing_address' => '456 Home Ave, City, Country',
                'shipping_address' => '456 Home Ave, City, Country',
                'client_type' => 'B2C',
                'status' => 'active',
                'total_spent' => 3500.00,
                'total_orders' => 8,
            ],
        ];

        foreach ($testClients as $client) {
            Client::create($client);
        }
    }
}

