<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        for ($i = 0; $i < 30; $i++) {
            Client::updateOrCreate(
                ['email' => 'b2b-client-'.$i.'@example.com'],
                [
                    'client_code' => 'CLI-B2B-'.str_pad($i + 1, 3, '0', STR_PAD_LEFT),
                    'company_name' => 'B2B Client '.$i,
                    'contact_person' => 'Contact '.$i,
                    'email' => 'b2b-client-'.$i.'@example.com',
                    'phone' => '+123450000'.($i % 10),
                    'billing_address' => '123 Business St '.$i,
                    'shipping_address' => '123 Business St '.$i,
                    'client_type' => 'B2B',
                    'status' => 'active',
                    'total_spent' => 1000 + ($i * 100),
                    'total_orders' => 1 + ($i % 20),
                ]
            );
        }

        for ($i = 0; $i < 50; $i++) {
            Client::updateOrCreate(
                ['email' => 'b2c-client-'.$i.'@example.com'],
                [
                    'client_code' => 'CLI-B2C-'.str_pad($i + 1, 3, '0', STR_PAD_LEFT),
                    'company_name' => 'B2C Client '.$i,
                    'contact_person' => 'Customer '.$i,
                    'email' => 'b2c-client-'.$i.'@example.com',
                    'phone' => '+123460000'.($i % 10),
                    'billing_address' => '456 Home Ave '.$i,
                    'shipping_address' => '456 Home Ave '.$i,
                    'client_type' => 'B2C',
                    'status' => 'active',
                    'total_spent' => 100 + ($i * 10),
                    'total_orders' => 1 + ($i % 10),
                ]
            );
        }

        for ($i = 0; $i < 20; $i++) {
            Client::updateOrCreate(
                ['email' => 'inactive-client-'.$i.'@example.com'],
                [
                    'client_code' => 'CLI-IN-'.str_pad($i + 1, 3, '0', STR_PAD_LEFT),
                    'company_name' => 'Inactive Client '.$i,
                    'contact_person' => 'Inactive Contact '.$i,
                    'email' => 'inactive-client-'.$i.'@example.com',
                    'phone' => '+123470000'.($i % 10),
                    'billing_address' => '789 Inactive Rd '.$i,
                    'shipping_address' => '789 Inactive Rd '.$i,
                    'status' => 'inactive',
                    'total_spent' => 50 + ($i * 5),
                    'total_orders' => 1 + ($i % 3),
                ]
            );
        }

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
            Client::updateOrCreate(
                ['email' => $client['email']],
                $client
            );
        }
    }
}

