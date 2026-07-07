<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('shipments', function (Blueprint $table) {
            $table->uuid('id')->primary()->default(DB::raw('gen_random_uuid()'));
            $table->foreignUuid('order_id')
                  ->references('id')
                  ->on('orders')
                  ->onDelete('cascade')
                  ->unique()
                  ->index();
            $table->string('tracking_number')->unique()->index();
            $table->string('carrier')->index();
            $table->string('service_type')->nullable();
            $table->decimal('shipping_cost', 15, 2)->default(0);
            $table->timestamp('shipped_date')->nullable()->index();
            $table->timestamp('estimated_delivery')->nullable()->index();
            $table->timestamp('actual_delivery')->nullable();
            $table->enum('status', ['pending', 'in_transit', 'delivered', 'delayed', 'exception'])
                  ->default('pending')
                  ->index();

            // Addresses
            $table->text('origin_address');
            $table->text('destination_address');
            $table->jsonb('tracking_history')->nullable();
            $table->jsonb('carrier_details')->nullable();

            // Package details
            $table->decimal('weight', 10, 3)->nullable();
            $table->jsonb('dimensions')->nullable();
            $table->jsonb('items')->nullable();

            $table->text('notes')->nullable();
            $table->jsonb('metadata')->nullable();

            $table->foreignUuid('created_by')->references('id')->on('users');
            $table->foreignUuid('updated_by')->nullable()->references('id')->on('users');

            $table->timestamps();

            $table->index(['carrier', 'status']);
            $table->index(['tracking_number', 'status']);
            $table->index(['status', 'estimated_delivery']);

            // Partial index for in-transit shipments
            $table->index(['carrier', 'tracking_number'])->where('status', 'in_transit');
        });

        DB::statement("COMMENT ON TABLE shipments IS 'Shipping and logistics tracking'");
        DB::statement("COMMENT ON COLUMN shipments.tracking_history IS 'Array of tracking updates'");
    }

    public function down(): void
    {
        Schema::dropIfExists('shipments');
    }
};
