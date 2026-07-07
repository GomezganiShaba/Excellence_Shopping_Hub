<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_items', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->foreignUuid('order_id')
                  ->references('id')
                  ->on('orders')
                  ->onDelete('cascade')
                  ->index();
            $table->foreignUuid('product_id')
                  ->nullable()
                  ->references('id')
                  ->on('products')
                  ->onDelete('set null')
                  ->index();
            $table->string('product_name')->index();
            $table->string('sku')->nullable()->index();
            $table->text('description')->nullable();
            $table->integer('quantity')->default(1);
            $table->decimal('unit_price', 15, 2);
            $table->decimal('total_price', 15, 2)->index();
            $table->decimal('weight', 10, 3)->nullable();
            $table->jsonb('specifications')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->timestamps();

            $table->index(['order_id', 'product_id']);
            $table->index(['sku', 'product_name']);

            // Partial index for high-value items
            $table->index(['product_id', 'total_price'])->where('total_price', '>', 1000);
        });

        DB::statement("COMMENT ON TABLE order_items IS 'Individual items within orders'");
        DB::statement("COMMENT ON COLUMN order_items.total_price IS 'Quantity × Unit Price'");
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
