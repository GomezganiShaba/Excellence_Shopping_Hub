<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SettingsSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('system_settings')->insert([
            [
                'group' => 'general',
                'key' => 'company_name',
                'value' => 'Excellence Shopping Hub',
                'type' => 'string',
                'description' => 'Company name displayed throughout the system',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'group' => 'general',
                'key' => 'company_email',
                'value' => 'info@excellencehub.com',
                'type' => 'string',
                'description' => 'Primary company email address',
                'is_public' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'group' => 'orders',
                'key' => 'default_commission_rate',
                'value' => '5.00',
                'type' => 'string',
                'description' => 'Default commission rate for orders',
                'is_public' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

