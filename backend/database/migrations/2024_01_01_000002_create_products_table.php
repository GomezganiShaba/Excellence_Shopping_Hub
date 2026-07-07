<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->uuid('category_id')->nullable()->index();
            $table->uuid('supplier_id')->nullable()->index();
            $table->string('sku')->unique()->index();
            $table->string('name')->index();
            $table->string('slug')->unique()->index();
            $table->text('description')->nullable();
            $table->text('specifications')->nullable();
            $table->decimal('cost_price', 15, 2)->default(0);
            $table->decimal('selling_price', 15, 2)->default(0);
            $table->decimal('weight', 10, 3)->nullable();
            $table->jsonb('dimensions')->nullable();
            $table->jsonb('images')->nullable();
            $table->jsonb('variants')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->integer('stock_quantity')->default(0);
            $table->integer('min_stock_level')->default(0);
            $table->enum('status', ['active', 'inactive', 'discontinued'])->default('active')->index();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['category_id', 'status']);
            $table->index(['supplier_id', 'status']);
            $table->index(['sku', 'name']);
            $table->index(['cost_price', 'selling_price']);

            // Full-text search
            $table->index(['name', 'description', 'sku'], 'products_search_idx')->algorithm('gin');

            // Partial index for active products
            $table->index(['category_id', 'selling_price'])->where('status', 'active');
        });

        DB::statement("COMMENT ON TABLE products IS 'Product catalog for sourcing and sales'");
        DB::statement("COMMENT ON COLUMN products.cost_price IS 'Cost price for calculating margins'");
        DB::statement("COMMENT ON COLUMN products.selling_price IS 'Selling price to clients'");
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
