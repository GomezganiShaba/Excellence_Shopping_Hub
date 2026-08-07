<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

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
        });

        // Insert default settings
        DB::table('system_settings')->insert([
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
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('system_settings');
    }
};