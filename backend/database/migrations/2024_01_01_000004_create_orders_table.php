<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->string('order_number')->unique()->index();
            $table->foreignUuid('client_id')
                  ->references('id')
                  ->on('clients')
                  ->onDelete('restrict')
                  ->index();
            $table->timestamp('order_date')->default(DB::raw('CURRENT_TIMESTAMP'))->index();
            $table->timestamp('estimated_delivery_date')->nullable();
            $table->timestamp('actual_delivery_date')->nullable();

            // Financial Details
            $table->decimal('subtotal', 15, 2)->default(0);
            $table->decimal('shipping_cost', 15, 2)->default(0);
            $table->decimal('customs_duty', 15, 2)->default(0);
            $table->decimal('service_fee', 15, 2)->default(0);
            $table->decimal('tax', 15, 2)->default(0);
            $table->decimal('discount', 15, 2)->default(0);
            $table->decimal('total_amount', 15, 2)->default(0)->index();

            // Currency & Exchange
            $table->string('currency_code', 3)->default('USD')->index();
            $table->decimal('exchange_rate', 10, 4)->default(1.0000);
            $table->decimal('amount_in_base_currency', 15, 2)->nullable()->index();

            // Order Status & Tracking
            $table->enum('status', [
                'pending',
                'sourcing',
                'purchasing',
                'quality_control',
                'shipping',
                'delivered',
                'cancelled'
            ])->default('pending')->index();

            $table->enum('payment_status', ['pending', 'partial', 'paid', 'refunded'])->default('pending')->index();

            // Shipping Details
            $table->string('shipping_method')->nullable();
            $table->string('tracking_number')->nullable()->index();
            $table->jsonb('shipping_details')->nullable();

            // Additional Information
            $table->text('notes')->nullable();
            $table->text('internal_notes')->nullable();
            $table->jsonb('metadata')->nullable();
            $table->jsonb('custom_fields')->nullable();

            // Audit
            $table->foreignUuid('created_by')->references('id')->on('users');
            $table->foreignUuid('updated_by')->nullable()->references('id')->on('users');
            $table->timestamp('status_changed_at')->nullable();

            $table->timestamps();
            $table->softDeletes();

            // PostgreSQL specific indexes
            $table->index(['status', 'order_date']);
            $table->index(['client_id', 'status']);
            $table->index(['order_number', 'client_id']);
            $table->index(['created_at', 'status']);
            $table->index(['total_amount', 'order_date']);

            // Partial index for active orders
            $table->index(['status', 'order_date'])
                  ->whereIn('status', ['pending', 'sourcing', 'purchasing', 'quality_control', 'shipping']);

            // Partial index for delivered orders (for reporting)
            $table->index(['order_date', 'total_amount'])
                  ->where('status', 'delivered');

            // Full-text search
            $table->index(['order_number', 'tracking_number'], 'orders_search_idx')->algorithm('gin');
        });

        DB::statement("COMMENT ON TABLE orders IS 'Main orders table with full lifecycle tracking'");
        DB::statement("COMMENT ON COLUMN orders.total_amount IS 'Total amount including all fees and taxes'");
        DB::statement("COMMENT ON COLUMN orders.amount_in_base_currency IS 'Total amount converted to base currency (USD)'");
        DB::statement("COMMENT ON COLUMN orders.status IS 'Order lifecycle status'");
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
