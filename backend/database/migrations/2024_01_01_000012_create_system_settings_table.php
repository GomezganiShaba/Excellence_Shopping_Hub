<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('system_settings', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('group')->default('general')->index();
            $table->string('key')->unique()->index();
            $table->text('value')->nullable();
            $table->enum('type', ['string', 'integer', 'boolean', 'array', 'json'])->default('string');
            $table->text('description')->nullable();
            $table->boolean('is_public')->default(false)->index();
            $table->boolean('is_encrypted')->default(false);
            $table->jsonb('metadata')->nullable();
            $table->timestamps();

            $table->index(['group', 'key']);
            $table->index(['is_public', 'group']);

            // Insert default settings
            $settings = [
                [
                    'id' => DB::raw('gen_random_uuid()'),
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
                    'id' => DB::raw('gen_random_uuid()'),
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
                    'id' => DB::raw('gen_random_uuid()'),
                    'group' => 'general',
                    'key' => 'base_currency',
                    'value' => 'USD',
                    'type' => 'string',
                    'description' => 'Base currency for all transactions',
                    'is_public' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'id' => DB::raw('gen_random_uuid()'),
                    'group' => 'orders',
                    'key' => 'default_commission_rate',
                    'value' => '5.00',
                    'type' => 'string',
                    'description' => 'Default commission rate for orders',
                    'is_public' => false,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ];

            DB::table('system_settings')->insert($settings);
        });

        DB::statement("COMMENT ON TABLE system_settings IS 'System-wide configuration and settings'");
    }

    public function down(): void
    {
        Schema::dropIfExists('system_settings');
    }
};
