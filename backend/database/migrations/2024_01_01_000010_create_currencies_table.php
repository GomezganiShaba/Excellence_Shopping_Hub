<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('currencies', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('code', 3)->unique()->index();
            $table->string('name')->unique();
            $table->string('symbol')->nullable();
            $table->decimal('rate_to_usd', 15, 6)->default(1.000000);
            $table->decimal('rate_to_base', 15, 6)->default(1.000000);
            $table->boolean('is_base')->default(false)->index();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamp('rate_updated_at')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->timestamps();

            $table->index(['code', 'is_active']);
        });

        // Insert base currencies
        DB::table('currencies')->insert([
            [
                'id' => DB::raw('gen_random_uuid()'),
                'code' => 'USD',
                'name' => 'US Dollar',
                'symbol' => '$',
                'rate_to_usd' => 1.000000,
                'rate_to_base' => 1.000000,
                'is_base' => true,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => DB::raw('gen_random_uuid()'),
                'code' => 'EUR',
                'name' => 'Euro',
                'symbol' => '€',
                'rate_to_usd' => 1.180000,
                'rate_to_base' => 1.180000,
                'is_base' => false,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => DB::raw('gen_random_uuid()'),
                'code' => 'GBP',
                'name' => 'British Pound',
                'symbol' => '£',
                'rate_to_usd' => 1.380000,
                'rate_to_base' => 1.380000,
                'is_base' => false,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        DB::statement("COMMENT ON TABLE currencies IS 'Currency exchange rates and configuration'");
        DB::statement("COMMENT ON COLUMN currencies.rate_to_usd IS 'Exchange rate relative to USD'");
    }

    public function down(): void
    {
        Schema::dropIfExists('currencies');
    }
};
